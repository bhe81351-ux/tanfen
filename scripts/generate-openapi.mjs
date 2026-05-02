import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(rootDir, "docs", "amazon-analytics-tool");
const contract = require(path.join(rootDir, "demo", "amazon-visual-analytics", "api-contract.js"));

async function run() {
  const document = contract.buildOpenApiDocument();
  const postmanCollection = contract.buildPostmanCollection();
  const postmanEnvironment = contract.buildPostmanEnvironment();
  const jsonPath = path.join(docsDir, "openapi.json");
  const yamlPath = path.join(docsDir, "openapi.yaml");
  const postmanPath = path.join(docsDir, "postman_collection.json");
  const postmanEnvironmentPath = path.join(docsDir, "postman_environment.json");

  await fs.writeFile(jsonPath, `${JSON.stringify(document, null, 2)}\n`, "utf8");
  await fs.writeFile(yamlPath, `${contract.toYaml(document)}\n`, "utf8");
  await fs.writeFile(postmanPath, `${JSON.stringify(postmanCollection, null, 2)}\n`, "utf8");
  await fs.writeFile(postmanEnvironmentPath, `${JSON.stringify(postmanEnvironment, null, 2)}\n`, "utf8");

  console.log(`OpenAPI JSON 已生成：${jsonPath}`);
  console.log(`OpenAPI YAML 已生成：${yamlPath}`);
  console.log(`Postman Collection 已生成：${postmanPath}`);
  console.log(`Postman Environment 已生成：${postmanEnvironmentPath}`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
