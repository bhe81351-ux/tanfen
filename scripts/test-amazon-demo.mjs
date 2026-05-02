import fs from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createMockApiServer } from "./mock-api-server.mjs";

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const demoPath = path.join(rootDir, "demo", "amazon-visual-analytics", "index.html");
const storageKey = "amazon-visual-analytics-demo:v1";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function loadPlaywright() {
  try {
    return require("playwright");
  } catch (error) {
    const fallbackNodeModules = path.join(
      process.env.USERPROFILE || "C:\\Users\\47761",
      ".cache",
      "codex-runtimes",
      "codex-primary-runtime",
      "dependencies",
      "node",
      "node_modules"
    );
    const fallbackRequire = createRequire(path.join(fallbackNodeModules, "playwright", "package.json"));
    return fallbackRequire("playwright");
  }
}

function findChromeExecutable() {
  const candidates = [
    path.join(process.env.PROGRAMFILES || "", "Google", "Chrome", "Application", "chrome.exe"),
    path.join(process.env["PROGRAMFILES(X86)"] || "", "Google", "Chrome", "Application", "chrome.exe"),
    path.join(process.env.LOCALAPPDATA || "", "Google", "Chrome", "Application", "chrome.exe"),
    path.join(process.env.PROGRAMFILES || "", "Microsoft", "Edge", "Application", "msedge.exe"),
    path.join(process.env["PROGRAMFILES(X86)"] || "", "Microsoft", "Edge", "Application", "msedge.exe"),
  ];
  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

async function listenMockApiServer(server) {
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

async function closeMockApiServer(server) {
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

async function run() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();
  assert(executablePath, "未找到 Chrome 或 Edge 可执行文件，无法运行浏览器验收测试。");
  assert(fs.existsSync(demoPath), `未找到 Demo 文件：${demoPath}`);

  const apiServer = createMockApiServer();
  const apiBaseUrl = await listenMockApiServer(apiServer);
  const browser = await chromium.launch({ headless: true, executablePath });
  const page = await browser.newPage({ acceptDownloads: true });
  const consoleErrors = [];
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  const fileUrl = `file:///${demoPath.replace(/\\/g, "/")}`;
  await page.goto(fileUrl);
  await page.evaluate((key) => localStorage.removeItem(key), storageKey);
  await page.reload();

  await testRolePermissions(page);
  await testCsvImport(page);
  await testAutoReportAndExport(page);
  await testReportHistoryLifecycle(page);
  await testApiMock(page, apiBaseUrl);
  await testAlertCenter(page);
  await testAlertRuleSettings(page);
  await testAutoUpdateSchedule(page);
  await testBillingUsage(page);
  await testMemberManagement(page);
  await testPersistence(page);

  assert(!consoleErrors.length, `浏览器控制台存在错误：${consoleErrors.join(" | ")}`);
  await browser.close();
  await closeMockApiServer(apiServer);
}

async function testRolePermissions(page) {
  await page.locator("#roleSwitcher").selectOption("viewer");
  await page.locator(".nav-item[data-view=\"sources\"]").click();
  await page.locator("#loadSampleCsvButton").click();
  const viewerCsvStatus = await page.locator("#csvImportStatus").innerText();
  assert(!/\d/.test(viewerCsvStatus), `只读成员不应能载入 CSV：${viewerCsvStatus}`);

  await page.locator(".nav-item[data-view=\"reports\"]").click();
  await page.locator("#generateReportButton").click();
  const viewerReportStatus = await page.locator("#reportStatus").innerText();
  assert(!/\d/.test(viewerReportStatus), `只读成员不应能生成报告：${viewerReportStatus}`);

  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator(".nav-item[data-view=\"settings\"]").click();
  await page.locator("#generateApiKeyButton").click();
  const analystApiKey = await page.locator("#apiKeyInput").inputValue();
  assert(!analystApiKey, "分析师不应能生成 API Key。");

  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator("#generateApiKeyButton").click();
  const adminApiKey = await page.locator("#apiKeyInput").inputValue();
  assert(adminApiKey.startsWith("ak_demo_"), "管理员应能生成 API Key。");
}

async function testCsvImport(page) {
  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator(".nav-item[data-view=\"sources\"]").click();

  const [templateDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadCsvTemplateButton").click(),
  ]);
  assert(templateDownload.suggestedFilename().endsWith(".csv"), "CSV 模板下载文件名应以 .csv 结尾。");

  await page.locator("#loadSampleCsvButton").click();
  const statusAfterLoad = await page.locator("#csvImportStatus").innerText();
  assert(statusAfterLoad.includes("4"), `载入示例 CSV 后应显示 4 行：${statusAfterLoad}`);

  await page.locator("#previewCsvButton").click();
  const previewCards = await page.locator("#csvImportResult .import-result-card strong").allTextContents();
  assert(previewCards.includes("4"), `CSV 质量预检应显示有效行：${previewCards.join(",")}`);

  await page.locator("#confirmImportButton").click();
  await page.locator(".nav-item[data-view=\"competitors\"]").click();
  const competitorRows = await page.locator("#competitorTable tr").count();
  assert(competitorRows >= 12, `导入后竞品表应新增样本，当前行数：${competitorRows}`);
}

async function testAutoReportAndExport(page) {
  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator(".nav-item[data-view=\"autoReport\"]").click();
  await page.locator("#generateAutoReportButton").click();

  const qualityScore = await page.locator("#autoReportQualityScore").innerText();
  const qualityItems = await page.locator("#autoReportQualityList .quality-item").count();
  const qualitySectionCount = await page.locator("#autoReportOutput .quality-report-section").count();
  assert(/\d+%/.test(qualityScore), `自动报告应显示覆盖度百分比：${qualityScore}`);
  assert(qualityItems >= 8, `自动报告质量检查应至少 8 项：${qualityItems}`);
  assert(qualitySectionCount === 1, "自动报告预览应包含质量检查章节。");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadAutoReportButton").click(),
  ]);
  const downloadPath = await download.path();
  const markdown = await readFile(downloadPath, "utf8");
  assert(markdown.includes("报告质量检查与待补数据"), "Markdown 导出应包含报告质量检查章节。");
}

async function testReportHistoryLifecycle(page) {
  await page.locator(".nav-item[data-view=\"reports\"]").click();
  await page.locator("#generateReportButton").click();

  const historySummary = await page.locator("#reportHistorySummary").innerText();
  assert(historySummary.includes("份报告"), `历史报告应显示数量：${historySummary}`);

  const detailText = await page.locator("#reportHistoryDetail").innerText();
  assert(detailText.includes("导出文件"), `历史报告详情应显示导出文件：${detailText}`);
  assert(detailText.includes("筛选快照"), `历史报告详情应显示筛选快照：${detailText}`);

  await page.locator(".view-report-history-button").first().click();
  const previewText = await page.locator("#reportPreview").innerText();
  assert(previewText.includes("历史快照"), `查看历史报告后预览区应显示快照：${previewText}`);
  assert(previewText.includes("Markdown 正文快照"), "历史报告预览应包含 Markdown 正文快照。");

  const beforeRegenerateCount = await page.locator("#reportHistoryList .report-history-card").count();
  await page.locator(".regenerate-report-history-button").first().click();
  const afterRegenerateCount = await page.locator("#reportHistoryList .report-history-card").count();
  const regeneratedText = await page.locator("#reportHistoryList").innerText();
  assert(afterRegenerateCount >= beforeRegenerateCount, "基于历史报告重生成后，历史报告数量不应减少。");
  assert(regeneratedText.includes("重生成"), `历史报告列表应标记重生成记录：${regeneratedText}`);

  const [historyDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator(".download-report-history-button").first().click(),
  ]);
  assert(historyDownload.suggestedFilename().endsWith(".md"), "历史报告下载文件应为 Markdown。");
}

async function testApiMock(page, apiBaseUrl) {
  await page.locator(".nav-item[data-view=\"sources\"]").click();
  await page.locator("#apiMockBaseUrlInput").fill(apiBaseUrl);
  await page.locator("#apiMockBaseUrlInput").dispatchEvent("change");
  await page.waitForFunction(() => document.querySelector("#apiMockSourceStatus")?.textContent.includes("本地 Mock API 已连接"));
  const sourceStatus = await page.locator("#apiMockSourceStatus").innerText();
  assert(sourceStatus.includes("本地 Mock API 已连接"), `API Mock should connect to the local service: ${sourceStatus}`);

  const endpointCount = await page.locator("#apiMockEndpointSelect option").count();
  assert(endpointCount >= 9, `API Mock 至少应有 9 个接口：${endpointCount}`);

  const projectsJson = JSON.parse(await page.locator("#apiMockResponse").textContent());
  assert(projectsJson.request?.query?.workspaceId === "demo-workspace", "API Mock should render the local service response.");
  assert(projectsJson.response?.data?.length >= 3, "API Mock local service should return the demo project list.");
  const projectsCurl = await page.locator("#apiMockCurlPreview").innerText();
  assert(projectsCurl.includes(apiBaseUrl), `API Mock cURL should include the local service base URL: ${projectsCurl}`);
  assert(projectsCurl.includes("/api/projects?workspaceId=demo-workspace"), `API Mock cURL should include the projects endpoint: ${projectsCurl}`);
  const firstHistoryCount = await page.locator("#apiMockHistoryList .api-history-item").count();
  assert(firstHistoryCount >= 1, "API Mock should record the local service request history.");

  const [openApiDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadOpenApiButton").click(),
  ]);
  assert(openApiDownload.suggestedFilename().endsWith(".json"), "OpenAPI 导出文件名应为 JSON。");
  const openApiPath = await openApiDownload.path();
  const openApiJson = JSON.parse(await readFile(openApiPath, "utf8"));
  assert(openApiJson.openapi === "3.1.0", `OpenAPI 文档版本应为 3.1.0：${openApiJson.openapi}`);
  assert(openApiJson.components?.securitySchemes?.DemoBearerAuth, "OpenAPI 文档应包含 DemoBearerAuth 安全定义。");
  assert(openApiJson.paths["/api/projects/{projectId}/reports/selection-preview"]?.post, "OpenAPI 文档应包含选品报告接口。");
  assert(openApiJson.paths["/api/workspace/members"]?.get, "OpenAPI 文档应包含成员管理接口。");

  const [openApiYamlDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadOpenApiYamlButton").click(),
  ]);
  assert(openApiYamlDownload.suggestedFilename().endsWith(".yaml"), "OpenAPI YAML 导出文件名应为 YAML。");
  const openApiYamlPath = await openApiYamlDownload.path();
  const openApiYaml = await readFile(openApiYamlPath, "utf8");
  assert(openApiYaml.includes('openapi: "3.1.0"'), "OpenAPI YAML 应包含版本号。");
  assert(openApiYaml.includes("DemoBearerAuth"), "OpenAPI YAML 应包含 DemoBearerAuth 安全定义。");
  assert(openApiYaml.includes('"/api/workspace/members"'), "OpenAPI YAML 应包含成员管理接口。");

  const [postmanDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadPostmanCollectionButton").click(),
  ]);
  assert(postmanDownload.suggestedFilename().endsWith(".json"), "Postman Collection 导出文件名应为 JSON。");
  const postmanPath = await postmanDownload.path();
  const postmanCollection = JSON.parse(await readFile(postmanPath, "utf8"));
  assert(postmanCollection.info?.schema?.includes("collection/v2.1.0"), "Postman Collection 应使用 v2.1 schema。");
  assert(postmanCollection.variable?.some((item) => item.key === "baseUrl" && item.value === apiBaseUrl), "Postman Collection 应包含当前本地服务地址。");
  assert(postmanCollection.item?.length >= 9, "Postman Collection 应包含全部 Mock endpoint。");
  assert(postmanCollection.item?.some((item) => item.name.includes("404")), "Postman Collection 应包含 404 错误场景。");
  assert(postmanCollection.item?.some((item) => item.name.includes("405")), "Postman Collection 应包含 405 错误场景。");
  assert(
    postmanCollection.item?.some((item) => item.request?.body?.raw?.includes("selection-report-v1")),
    "Postman Collection 应包含选品报告 POST body 示例。"
  );
  assert(
    postmanCollection.item?.every((item) => item.event?.some((event) => event.listen === "test")),
    "Postman Collection 每个接口都应包含测试脚本。"
  );
  assert(
    postmanCollection.item?.some((item) => item.event?.some((event) => event.script?.exec?.some((line) => line.includes("payload.ok")))),
    "Postman Collection 测试脚本应校验 Demo 响应信封。"
  );
  assert(
    postmanCollection.item?.some((item) => item.event?.some((event) => event.script?.exec?.some((line) => line.includes("payload.error.code")))),
    "Postman Collection 错误场景应校验错误码。"
  );

  const [postmanEnvironmentDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadPostmanEnvironmentButton").click(),
  ]);
  assert(postmanEnvironmentDownload.suggestedFilename().endsWith(".json"), "Postman Environment 导出文件名应为 JSON。");
  const postmanEnvironmentPath = await postmanEnvironmentDownload.path();
  const postmanEnvironment = JSON.parse(await readFile(postmanEnvironmentPath, "utf8"));
  assert(postmanEnvironment._postman_variable_scope === "environment", "Postman Environment 应使用 environment scope。");
  assert(
    postmanEnvironment.values?.some((item) => item.key === "baseUrl" && item.value === apiBaseUrl && item.enabled),
    "Postman Environment 应包含当前本地服务地址。"
  );
  assert(postmanEnvironment.values?.some((item) => item.key === "apiKey"), "Postman Environment 应包含 API Key 变量。");

  await page.locator("#apiMockEndpointSelect").selectOption("selection-report");
  const reportJson = JSON.parse(await page.locator("#apiMockResponse").textContent());
  assert(reportJson.request.method === "POST", "选品报告 Mock 应为 POST。");
  assert(reportJson.response.qualityScore > 0, "选品报告 Mock 应返回质量分。");
  const reportCurl = await page.locator("#apiMockCurlPreview").innerText();
  assert(reportCurl.includes("-X POST"), `Selection report cURL should use POST: ${reportCurl}`);
  assert(reportCurl.includes("--data-raw"), `Selection report cURL should include the request body: ${reportCurl}`);
  const contractSummary = await page.locator("#apiContractSummary").innerText();
  const requestRows = await page.locator("#apiContractRequest .api-contract-row").count();
  const responseRows = await page.locator("#apiContractResponse .api-contract-row").count();
  const errorRows = await page.locator("#apiContractErrors .api-contract-row").count();
  assert(contractSummary.includes("生成分析报告"), `接口契约应显示权限要求：${contractSummary}`);
  assert(contractSummary.includes("/api/projects/"), `接口契约应显示接口路径：${contractSummary}`);
  assert(requestRows >= 2, `接口契约应显示请求字段：${requestRows}`);
  assert(responseRows >= 3, `接口契约应显示响应字段：${responseRows}`);
  assert(errorRows >= 3, `接口契约应显示错误码：${errorRows}`);

  await page.locator("#apiMockEndpointSelect").selectOption("competitors");
  const competitorsJson = JSON.parse(await page.locator("#apiMockResponse").textContent());
  assert(Array.isArray(competitorsJson.response.data), "竞品 Mock 应返回数组。");
  assert(competitorsJson.response.data.length > 0, "竞品 Mock 应返回当前样本。");

  await page.locator("#apiMockEndpointSelect").selectOption("subscription");
  const subscriptionJson = JSON.parse(await page.locator("#apiMockResponse").textContent());
  assert(subscriptionJson.response.plan.name, "套餐用量 Mock 应返回套餐名称。");
  assert(Array.isArray(subscriptionJson.response.usage), "套餐用量 Mock 应返回用量数组。");

  await page.locator("#apiMockEndpointSelect").selectOption("members");
  const membersJson = JSON.parse(await page.locator("#apiMockResponse").textContent());
  const membersContract = await page.locator("#apiContractSummary").innerText();
  assert(membersJson.response.plan.seatLimit >= 3, "成员管理 Mock 应返回席位上限。");
  assert(Array.isArray(membersJson.response.data), "成员管理 Mock 应返回成员数组。");
  assert(membersJson.response.data.length >= 3, "成员管理 Mock 应返回默认团队成员。");
  assert(membersContract.includes("管理团队成员"), `成员管理接口契约应显示权限要求：${membersContract}`);
}

async function testAlertCenter(page) {
  await page.locator("#roleSwitcher").selectOption("viewer");
  await page.locator(".nav-item[data-view=\"alerts\"]").click();
  const openAlertCount = await page.locator("#alertEventList .alert-event-card").count();
  assert(openAlertCount > 0, "异常提醒中心应显示待处理提醒。");

  const beforeViewerAction = await page.locator("#alertDetailStatus").innerText();
  await page.locator("#ackAlertButton").click();
  const afterViewerAction = await page.locator("#alertDetailStatus").innerText();
  assert(afterViewerAction === beforeViewerAction, "只读成员不应能确认异常提醒。");

  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator("#alertStatusFilter").selectOption("all");
  await page.locator("#ackAlertButton").click();
  const acknowledgedStatus = await page.locator("#alertDetailStatus").innerText();
  assert(acknowledgedStatus.includes("已确认"), `分析师确认后应显示已确认：${acknowledgedStatus}`);

  await page.locator("#alertStatusFilter").selectOption("open");
  const remainingOpenCount = await page.locator("#alertEventList .alert-event-card").count();
  assert(remainingOpenCount > 0, "确认一条提醒后仍应有其他待处理提醒用于继续排查。");

  await page.locator("#ignoreAlertButton").click();
  await page.locator("#alertStatusFilter").selectOption("ignored");
  const ignoredAlertCount = await page.locator("#alertEventList .alert-event-card").count();
  assert(ignoredAlertCount > 0, "忽略提醒后应能在已忽略筛选中看到记录。");

  await page.locator("#alertStatusFilter").selectOption("all");
  await page.locator("#alertTypeFilter").selectOption("source");
  const sourceAlertCount = await page.locator("#alertEventList .alert-event-card").count();
  assert(sourceAlertCount > 0, "按数据源类型筛选应能看到数据源提醒。");

  await page.reload();
  await page.locator(".nav-item[data-view=\"alerts\"]").click();
  await page.locator("#alertTypeFilter").selectOption("all");
  await page.locator("#alertStatusFilter").selectOption("acknowledged");
  const persistedAcknowledgedCount = await page.locator("#alertEventList .alert-event-card").count();
  await page.locator("#alertStatusFilter").selectOption("ignored");
  const persistedIgnoredCount = await page.locator("#alertEventList .alert-event-card").count();
  assert(persistedAcknowledgedCount > 0, "刷新后应保留已确认提醒状态。");
  assert(persistedIgnoredCount > 0, "刷新后应保留已忽略提醒状态。");
}

async function testAlertRuleSettings(page) {
  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator(".nav-item[data-view=\"settings\"]").click();

  await page.locator("#priceThresholdInput").fill("0");
  await page.locator("#saveSettingsButton").click();
  const invalidMessage = await page.locator("#settingsError").innerText();
  assert(invalidMessage.includes("1-80"), `无效价格阈值应提示范围错误：${invalidMessage}`);

  await page.locator("#priceThresholdInput").fill("12");
  await page.locator("#ratingThresholdInput").fill("0.3");
  await page.locator("#reviewThresholdInput").fill("25");
  await page.locator("#keywordHeatThresholdInput").fill("5");
  await page.locator("#alertRuleLogicInput").selectOption("or");

  const previewText = await page.locator("#alertRulePreview").innerText();
  assert(previewText.includes("关键词热度规则"), `阈值预览应包含关键词热度规则：${previewText}`);
  assert(previewText.includes("5%"), `阈值预览应使用输入中的关键词阈值：${previewText}`);

  await page.locator("#saveSettingsButton").click();
  const saveStatus = await page.locator("#settingsSaveStatus").innerText();
  assert(saveStatus.includes("设置已保存"), `保存阈值后应显示成功状态：${saveStatus}`);

  await page.locator(".nav-item[data-view=\"alerts\"]").click();
  await page.locator("#alertStatusFilter").selectOption("all");
  await page.locator("#alertTypeFilter").selectOption("growth");
  const growthAlerts = await page.locator("#alertEventList .alert-event-card").count();
  const growthText = await page.locator("#alertEventList").innerText();
  assert(growthAlerts > 0, "降低关键词热度阈值后应能看到增长类提醒。");
  assert(growthText.includes("关键词热度上升"), `增长提醒应包含关键词热度上升：${growthText}`);

  await page.reload();
  await page.locator(".nav-item[data-view=\"settings\"]").click();
  const persistedKeywordThreshold = await page.locator("#keywordHeatThresholdInput").inputValue();
  assert(persistedKeywordThreshold === "5", `刷新后应保留关键词热度阈值：${persistedKeywordThreshold}`);
}

async function testAutoUpdateSchedule(page) {
  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator(".nav-item[data-view=\"settings\"]").click();
  await page.locator("#settingsRefreshInput").selectOption("每日 10:00");
  await page.locator("#saveSettingsButton").click();

  const nextSyncText = await page.locator("#settingNextSync").innerText();
  const scheduleStatus = await page.locator("#settingScheduleStatus").innerText();
  assert(nextSyncText.includes("下次同步"), `保存自动更新后应显示下次同步：${nextSyncText}`);
  assert(scheduleStatus.includes("每日 10:00"), `计划状态应包含更新频率：${scheduleStatus}`);

  await page.locator("#runScheduledSyncButton").click();
  const runStatus = await page.locator("#settingsSaveStatus").innerText();
  assert(runStatus.includes("计划同步已模拟完成"), `运行计划同步后应显示成功状态：${runStatus}`);

  await page.locator(".nav-item[data-view=\"sources\"]").click();
  const sourceScheduleText = await page.locator("#sourceCards").innerText();
  assert(sourceScheduleText.includes("项目自动更新"), `数据接口页应展示自动更新卡片：${sourceScheduleText}`);
  assert(sourceScheduleText.includes("每日 10:00"), `自动更新卡片应展示频率：${sourceScheduleText}`);

  await page.locator(".nav-item[data-view=\"jobs\"]").click();
  await page.locator("#jobTypeFilter").selectOption("sync");
  const jobText = await page.locator("#adminJobTable").innerText();
  assert(jobText.includes("计划同步项目数据"), `任务中心应记录计划同步任务：${jobText}`);

  await page.reload();
  await page.locator(".nav-item[data-view=\"settings\"]").click();
  const persistedRefreshRate = await page.locator("#settingsRefreshInput").inputValue();
  const persistedNextSync = await page.locator("#settingNextSync").innerText();
  assert(persistedRefreshRate === "每日 10:00", `刷新后应保留自动更新频率：${persistedRefreshRate}`);
  assert(persistedNextSync.includes("下次同步"), `刷新后应保留下次同步展示：${persistedNextSync}`);
}

async function testBillingUsage(page) {
  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator(".nav-item[data-view=\"billing\"]").click();

  const planBefore = await page.locator("#billingPlanName").innerText();
  const usageCards = await page.locator("#usageSummaryGrid .usage-summary-card").count();
  const usageMeters = await page.locator("#usageMeterList .usage-meter").count();
  const capabilityRows = await page.locator("#exportCapabilityList .capability-row").count();
  assert(planBefore.includes("Growth"), `默认套餐应为 Growth：${planBefore}`);
  assert(usageCards >= 4, `套餐页应显示至少 4 张摘要卡：${usageCards}`);
  assert(usageMeters >= 6, `套餐页应显示至少 6 条用量：${usageMeters}`);
  assert(capabilityRows >= 6, `套餐页应显示至少 6 项导出能力：${capabilityRows}`);

  await page.locator("#upgradePlanButton").click();
  const analystPlanAfterClick = await page.locator("#billingPlanName").innerText();
  assert(analystPlanAfterClick === planBefore, "分析师不应能模拟升级套餐。");

  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator("#upgradePlanButton").click();
  const proPlan = await page.locator("#billingPlanName").innerText();
  assert(proPlan.includes("Pro"), `管理员升级后应显示 Pro：${proPlan}`);

  await page.reload();
  await page.locator(".nav-item[data-view=\"billing\"]").click();
  const persistedPlan = await page.locator("#billingPlanName").innerText();
  assert(persistedPlan.includes("Pro"), "刷新后应保留套餐升级状态。");

  await page.locator("#restorePlanButton").click();
  const restoredPlan = await page.locator("#billingPlanName").innerText();
  assert(restoredPlan.includes("Growth"), `管理员恢复后应显示 Growth：${restoredPlan}`);
}

async function testMemberManagement(page) {
  const qaEmail = "qa.member@example.com";
  await page.locator("#roleSwitcher").selectOption("analyst");
  await page.locator(".nav-item[data-view=\"members\"]").click();

  const initialMembers = await page.locator("#memberList .member-card").count();
  await page.locator("#memberNameInput").fill("QA Member");
  await page.locator("#memberEmailInput").fill(qaEmail);
  await page.locator("#inviteMemberForm button[type=\"submit\"]").click();
  const analystError = (await page.locator("#memberInviteError").innerText()).trim();
  const afterAnalystAttempt = await page.locator("#memberList .member-card").count();
  assert(analystError.length > 0, "分析师邀请成员时应提示权限错误。");
  assert(afterAnalystAttempt === initialMembers, "分析师不应新增团队成员。");

  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator("#memberNameInput").fill("QA Member");
  await page.locator("#memberEmailInput").fill(qaEmail);
  await page.locator("#inviteMemberForm button[type=\"submit\"]").click();
  const seatError = await page.locator("#memberInviteError").innerText();
  assert(seatError.includes("席位"), `Growth 席位满时应提示席位限制：${seatError}`);

  await page.locator(".nav-item[data-view=\"billing\"]").click();
  await page.locator("#upgradePlanButton").click();
  await page.locator(".nav-item[data-view=\"members\"]").click();
  await page.locator("#memberNameInput").fill("QA Member");
  await page.locator("#memberEmailInput").fill(qaEmail);
  await page.locator("#memberRoleInput").selectOption("analyst");
  await page.locator("#inviteMemberForm button[type=\"submit\"]").click();

  const invitedMember = page.locator(`#memberList .member-card[data-member-email="${qaEmail}"]`);
  await invitedMember.waitFor();
  const afterInviteCount = await page.locator("#memberList .member-card").count();
  assert(afterInviteCount === initialMembers + 1, "升级 Pro 后管理员应能邀请新成员。");

  await invitedMember.locator(".member-role-select").selectOption("viewer");
  const updatedRole = await page
    .locator(`#memberList .member-card[data-member-email="${qaEmail}"] .member-role-select`)
    .inputValue();
  assert(updatedRole === "viewer", `管理员应能调整成员角色：${updatedRole}`);

  await page.reload();
  await page.locator(".nav-item[data-view=\"members\"]").click();
  const persistedMemberCount = await page.locator(`#memberList .member-card[data-member-email="${qaEmail}"]`).count();
  assert(persistedMemberCount === 1, "刷新后应保留已邀请成员。");

  await page.locator(`#memberList .member-card[data-member-email="${qaEmail}"] .remove-member-button`).click();
  const removedMemberCount = await page.locator(`#memberList .member-card[data-member-email="${qaEmail}"]`).count();
  assert(removedMemberCount === 0, "管理员应能移除成员。");

  await page.locator(".nav-item[data-view=\"billing\"]").click();
  await page.locator("#restorePlanButton").click();
}

async function testPersistence(page) {
  await page.locator("#roleSwitcher").selectOption("admin");
  await page.locator(".nav-item[data-view=\"projects\"]").click();
  await page.locator("#projectNameInput").fill("Persist QA Project");
  await page.locator("#projectCategoryInput").fill("Pet Supplies");
  await page.locator("#projectKeywordsInput").fill("qa cat fountain");
  await page.locator("#createProjectForm button[type=\"submit\"]").click();

  await page.locator(".nav-item[data-view=\"settings\"]").click();
  await page.locator("#webhookUrlInput").fill("https://example.com/qa-webhook");
  await page.locator("#saveIntegrationButton").click();
  const beforeReloadProject = await page.locator("#sideProjectName").innerText();

  await page.reload();
  const afterReloadProject = await page.locator("#sideProjectName").innerText();
  const afterReloadWebhook = await page.locator("#webhookUrlInput").inputValue();
  assert(afterReloadProject === beforeReloadProject, "刷新后应恢复当前项目。");
  assert(afterReloadWebhook === "https://example.com/qa-webhook", "刷新后应恢复 Webhook 地址。");

  page.once("dialog", async (dialog) => dialog.accept());
  await page.locator("#resetDemoDataButton").click();
  const resetProjectId = await page.locator("#projectSwitcher").inputValue();
  assert(resetProjectId === "cat-fountain-304", "重置 Demo 后应回到默认项目。");
}

run()
  .then(() => {
    console.log("Amazon Lens Demo 验收测试通过。");
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
