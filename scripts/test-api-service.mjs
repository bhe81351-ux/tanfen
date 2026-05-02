import { createMockApiServer } from "./mock-api-server.mjs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function readJson(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`响应不是合法 JSON：${text.slice(0, 160)}`);
  }
}

async function requestJson(baseUrl, path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });
  const json = await readJson(response);
  return { response, json };
}

async function run() {
  const server = createMockApiServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const health = await requestJson(baseUrl, "/healthz");
    assert(health.response.status === 200, "健康检查应返回 200。");
    assert(health.json.ok && health.json.endpoints >= 9, "健康检查应返回 endpoint 数量。");

    const openApi = await requestJson(baseUrl, "/api/openapi.json");
    assert(openApi.json.openapi === "3.1.0", "OpenAPI JSON 应返回 3.1.0。");
    assert(openApi.json.paths["/api/workspace/members"]?.get, "OpenAPI JSON 应包含成员接口。");

    const yamlResponse = await fetch(`${baseUrl}/api/openapi.yaml`);
    const yaml = await yamlResponse.text();
    assert(yamlResponse.status === 200, "OpenAPI YAML 应返回 200。");
    assert(yaml.includes('openapi: "3.1.0"'), "OpenAPI YAML 应包含版本号。");

    const postman = await requestJson(baseUrl, "/api/postman_collection.json");
    assert(postman.json.info?.schema?.includes("collection/v2.1.0"), "Postman Collection 应返回 v2.1 schema。");
    assert(postman.json.variable?.some((item) => item.key === "baseUrl" && item.value === baseUrl), "Postman Collection 应包含当前服务地址。");
    assert(postman.json.item?.length >= 9, "Postman Collection 应包含全部接口。");
    assert(postman.json.item?.some((item) => item.name.includes("404")), "Postman Collection 应包含 404 错误场景。");
    assert(postman.json.item?.some((item) => item.name.includes("405")), "Postman Collection 应包含 405 错误场景。");
    assert(
      postman.json.item?.every((item) => item.event?.some((event) => event.listen === "test")),
      "Postman Collection 每个接口都应包含测试脚本。"
    );
    assert(
      postman.json.item?.some((item) => item.event?.some((event) => event.script?.exec?.some((line) => line.includes("payload.error.code")))),
      "Postman Collection 错误场景应校验错误码。"
    );
    assert(
      postman.json.item?.some((item) => item.event?.some((event) => event.script?.exec?.some((line) => line.includes("payload.ok")))),
      "Postman Collection 测试脚本应校验 Demo 响应信封。"
    );

    const postmanEnvironment = await requestJson(baseUrl, "/api/postman_environment.json");
    assert(postmanEnvironment.json._postman_variable_scope === "environment", "Postman Environment 应返回 environment scope。");
    assert(
      postmanEnvironment.json.values?.some((item) => item.key === "baseUrl" && item.value === baseUrl && item.enabled),
      "Postman Environment 应包含已启用的当前服务地址。"
    );
    assert(postmanEnvironment.json.values?.some((item) => item.key === "apiKey"), "Postman Environment 应包含 API Key 变量。");

    const projects = await requestJson(baseUrl, "/api/projects?workspaceId=demo-workspace");
    assert(projects.json.response.data.length >= 3, "项目列表应返回默认项目。");
    assert(projects.json.response.meta.currentProjectId, "项目列表应返回当前项目 ID。");

    const dashboard = await requestJson(baseUrl, "/api/projects/cat-fountain-304/dashboard?period=90");
    assert(dashboard.json.response.metrics.totalRevenue > 0, "仪表盘应返回核心指标。");
    assert(Array.isArray(dashboard.json.response.trend.searchDemand), "仪表盘应返回趋势序列。");

    const competitors = await requestJson(baseUrl, "/api/projects/cat-fountain-304/competitors?brand=Veken");
    assert(competitors.json.response.data.length === 1, "竞品列表应支持品牌筛选。");

    const selectionReport = await requestJson(baseUrl, "/api/projects/cat-fountain-304/reports/selection-preview", {
      method: "POST",
      body: JSON.stringify({ filters: { period: "90" }, template: "selection-report-v1" }),
    });
    assert(selectionReport.json.response.score > 0, "选品报告应返回评分。");
    assert(selectionReport.json.response.qualityChecks.length >= 2, "选品报告应返回质量检查。");

    const alerts = await requestJson(baseUrl, "/api/projects/cat-fountain-304/alerts?status=open");
    assert(alerts.json.response.data.length >= 1, "提醒接口应返回提醒事件。");

    const jobs = await requestJson(baseUrl, "/api/admin/jobs?type=webhook");
    assert(jobs.json.response.data.some((job) => job.type === "webhook"), "任务接口应返回 Webhook 任务。");

    const subscription = await requestJson(baseUrl, "/api/workspace/subscription?workspaceId=demo-workspace");
    assert(subscription.json.response.plan.name === "Growth", "套餐接口应返回 Growth 套餐。");
    assert(subscription.json.response.usage.length >= 4, "套餐接口应返回用量列表。");

    const members = await requestJson(baseUrl, "/api/workspace/members?workspaceId=demo-workspace");
    assert(members.json.response.currentRole.canManageMembers, "成员接口应返回当前角色权限。");
    assert(members.json.response.data.length >= 3, "成员接口应返回成员列表。");

    const webhook = await requestJson(baseUrl, "/api/projects/cat-fountain-304/webhooks/test", {
      method: "POST",
      body: JSON.stringify({ endpoint: "https://example.com/hook", events: ["report.generated"] }),
    });
    assert(webhook.json.response.payload.event === "report.generated", "Webhook 测试应返回 payload。");

    const notFound = await requestJson(baseUrl, "/api/not-found");
    assert(notFound.response.status === 404, "未知路径应返回 404。");
    assert(notFound.json.error.code === "NOT_FOUND", "未知路径应返回 NOT_FOUND 错误码。");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run()
  .then(() => {
    console.log("Amazon Lens Mock API 验收测试通过。");
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
