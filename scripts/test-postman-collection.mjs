import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createMockApiServer } from "./mock-api-server.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(rootDir, "docs", "amazon-analytics-tool");
const collectionPath = path.join(docsDir, "postman_collection.json");
const environmentPath = path.join(docsDir, "postman_environment.json");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function readJsonFile(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });

  const address = server.address();
  assert(typeof address === "object" && address, "Mock API server did not expose a port.");
  return `http://127.0.0.1:${address.port}`;
}

async function close(server) {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
}

function collectVariables(collection, environment, baseUrl) {
  const variables = new Map();
  for (const item of collection.variable || []) {
    variables.set(item.key, item.value);
  }
  for (const item of environment.values || []) {
    if (item.enabled !== false) {
      variables.set(item.key, item.value);
    }
  }
  variables.set("baseUrl", baseUrl);
  return variables;
}

function substituteVariables(value, variables) {
  return String(value || "").replace(/\{\{([^}]+)\}\}/g, (_, key) => {
    assert(variables.has(key), `Missing Postman variable: ${key}`);
    return variables.get(key);
  });
}

function flattenItems(items) {
  return items.flatMap((item) => (item.item ? flattenItems(item.item) : [item]));
}

function getHeaders(request, variables) {
  return Object.fromEntries(
    (request.header || [])
      .filter((header) => !header.disabled)
      .map((header) => [header.key, substituteVariables(header.value, variables)])
  );
}

function getBody(request, variables) {
  if (!request.body?.raw) {
    return undefined;
  }
  return substituteVariables(request.body.raw, variables);
}

function getExpectedResponseKeys(item) {
  return [
    ...new Set(
      (item.event || [])
        .flatMap((event) => event.script?.exec || [])
        .map((line) => /have\.property\("([^"]+)"\)/.exec(line)?.[1])
        .filter(Boolean)
    ),
  ];
}

function getExpectedStatusCode(item) {
  const statusLine = (item.event || [])
    .flatMap((event) => event.script?.exec || [])
    .find((line) => /to\.have\.status\(\d+\)/.test(line));
  const match = /to\.have\.status\((\d+)\)/.exec(statusLine || "");
  return match ? Number(match[1]) : 200;
}

function getExpectedErrorCode(item) {
  const errorCodeLine = (item.event || [])
    .flatMap((event) => event.script?.exec || [])
    .find((line) => /payload\.error\.code\)\.to\.eql/.test(line));
  return /to\.eql\("([^"]+)"\)/.exec(errorCodeLine || "")?.[1] || "";
}

async function readResponseJson(response, itemName) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${itemName} returned non-JSON response: ${text.slice(0, 160)}`);
  }
}

async function runCollectionItem(item, variables) {
  const request = item.request;
  assert(request?.url?.raw, `${item.name} is missing request.url.raw.`);
  assert(item.event?.some((event) => event.listen === "test"), `${item.name} is missing a Postman test event.`);

  const url = substituteVariables(request.url.raw, variables);
  const response = await fetch(url, {
    method: request.method,
    headers: getHeaders(request, variables),
    body: getBody(request, variables),
  });
  const payload = await readResponseJson(response, item.name);
  const expectedStatus = getExpectedStatusCode(item);

  assert(response.status === expectedStatus, `${item.name} should return HTTP ${expectedStatus}, got ${response.status}.`);
  if (expectedStatus >= 400) {
    const expectedErrorCode = getExpectedErrorCode(item);
    assert(payload.ok === false, `${item.name} should return ok=false.`);
    assert(payload.error && typeof payload.error === "object", `${item.name} should return an error object.`);
    assert(payload.error.code === expectedErrorCode, `${item.name} should return ${expectedErrorCode}, got ${payload.error.code}.`);
    return;
  }

  assert(payload.ok === true, `${item.name} should return ok=true.`);
  assert(payload.response && typeof payload.response === "object", `${item.name} should return a response object.`);

  for (const key of getExpectedResponseKeys(item)) {
    assert(Object.hasOwn(payload.response, key), `${item.name} response is missing ${key}.`);
  }
}

async function run() {
  const collection = await readJsonFile(collectionPath);
  const environment = await readJsonFile(environmentPath);
  const server = createMockApiServer();
  const baseUrl = await listen(server);

  try {
    const variables = collectVariables(collection, environment, baseUrl);
    const items = flattenItems(collection.item || []);
    assert(items.length >= 9, "Postman Collection should contain at least 9 request items.");

    for (const item of items) {
      await runCollectionItem(item, variables);
    }

    console.log(`Postman Collection runner passed: ${items.length} requests against ${baseUrl}`);
  } finally {
    await close(server);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
