import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const demoDir = path.join(rootDir, "demo", "amazon-visual-analytics");
const requiredFiles = ["index.html", "styles.css", "api-contract.js", "app.js"];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function readJson(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw);
}

async function pathExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  const vercelPath = path.join(rootDir, "vercel.json");
  const packagePath = path.join(rootDir, "package.json");
  const vercelConfig = await readJson(vercelPath);
  const packageJson = await readJson(packagePath);

  for (const fileName of requiredFiles) {
    const filePath = path.join(demoDir, fileName);
    assert(await pathExists(filePath), `缺少静态部署文件：${filePath}`);
  }

  const redirect = vercelConfig.redirects?.find((item) => item.source === "/");
  assert(redirect, "vercel.json 缺少根路径 redirect。");
  assert(
    redirect.destination === "/demo/amazon-visual-analytics/",
    `根路径 redirect 目标不正确：${redirect.destination}`
  );

  const html = await fs.readFile(path.join(demoDir, "index.html"), "utf8");
  assert(html.includes('href="./styles.css"'), "index.html 未引用 ./styles.css。");
  assert(html.includes('src="./api-contract.js"'), "index.html 未引用 ./api-contract.js。");
  assert(html.includes('src="./app.js"'), "index.html 未引用 ./app.js。");
  assert(!html.includes("file:///"), "index.html 不应包含本地 file:// 路径。");

  assert(packageJson.scripts?.["test:demo"], "package.json 缺少 test:demo 脚本。");
  assert(packageJson.scripts?.["check:deploy"], "package.json 缺少 check:deploy 脚本。");

  console.log("Vercel 静态部署检查通过。");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
