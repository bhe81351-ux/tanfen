import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contract = require(path.join(rootDir, "demo", "amazon-visual-analytics", "api-contract.js"));

const defaultProjectId = "cat-fountain-304";

const projects = [
  {
    id: defaultProjectId,
    name: "304 不锈钢猫饮水机",
    marketplace: "US",
    category: "Pet Supplies",
    status: "监控中",
    sampleSize: 59,
    updatedAt: "2026-04-27T09:30:00+08:00",
    connectedSources: 4,
    totalSources: 4,
  },
  {
    id: "dog-grooming-kit",
    name: "宠物电推剪套装",
    marketplace: "US",
    category: "Pet Supplies",
    status: "监控中",
    sampleSize: 74,
    updatedAt: "2026-04-27T10:00:00+08:00",
    connectedSources: 3,
    totalSources: 4,
  },
  {
    id: "camping-lantern",
    name: "USB 充电露营灯",
    marketplace: "DE",
    category: "Sports & Outdoors",
    status: "观察中",
    sampleSize: 66,
    updatedAt: "2026-04-26T16:10:00+08:00",
    connectedSources: 2,
    totalSources: 4,
  },
];

const competitors = [
  { asin: "B0C8VK108Z", brand: "Veken", keyword: "stainless", price: 23.99, rating: 4.5, reviews: 18642, sales: 68155, revenue: 1634698, trend: 12.8, fulfillment: "FBA", focus: true },
  { asin: "B0B8WQ9P7J", brand: "PETLIBRO", keyword: "stainless", price: 70.82, rating: 4.4, reviews: 9488, sales: 44315, revenue: 3138241, trend: 8.6, fulfillment: "FBA", focus: true },
  { asin: "B0D2QCAT77", brand: "KittySpout", keyword: "quiet", price: 69.95, rating: 4.6, reviews: 1242, sales: 4413, revenue: 308689, trend: 18.4, fulfillment: "FBA", focus: false },
  { asin: "B0B4PETWTR", brand: "Cheerble", keyword: "quiet", price: 69.99, rating: 4.3, reviews: 732, sales: 1256, revenue: 87907, trend: -2.1, fulfillment: "AMZ", focus: false },
];

const alertEvents = [
  {
    id: "alert-source-ads",
    type: "source",
    severity: "medium",
    status: "open",
    title: "Ads API 授权即将过期",
    metric: "授权剩余 7 天",
    rule: "数据源健康度低于 90%",
    recommendation: "重新授权 Ads API，保留上次成功快照。",
    handledAt: null,
  },
  {
    id: "alert-keyword-heat",
    type: "growth",
    severity: "low",
    status: "open",
    title: "关键词热度上升",
    metric: "stainless +18%",
    rule: "关键词热度变化超过 15%",
    recommendation: "复核内容素材和样品卖点，准备进入验证。",
    handledAt: null,
  },
];

const adminJobs = [
  { id: "job-sync-cat-01", projectId: defaultProjectId, projectName: "304 不锈钢猫饮水机", type: "sync", status: "success", startedAt: "04-27 09:30", duration: "1.2s", retryable: false, error: "" },
  { id: "job-report-cat-01", projectId: defaultProjectId, projectName: "304 不锈钢猫饮水机", type: "ai-report", status: "success", startedAt: "04-27 10:18", duration: "3.2s", retryable: false, error: "" },
  { id: "job-webhook-cat-01", projectId: defaultProjectId, projectName: "304 不锈钢猫饮水机", type: "webhook", status: "warning", startedAt: "04-27 10:20", duration: "0.5s", retryable: true, error: "目标地址未配置" },
];

const members = [
  { id: "mem-owner", name: "产品负责人", email: "owner@example.com", role: "admin", roleLabel: "管理员", status: "active", statusLabel: "已加入", joinedAt: "2026-04-01", lastActive: "刚刚" },
  { id: "mem-analyst", name: "选品分析师", email: "analyst@example.com", role: "analyst", roleLabel: "分析师", status: "active", statusLabel: "已加入", joinedAt: "2026-04-08", lastActive: "今天" },
  { id: "mem-viewer", name: "老板", email: "viewer@example.com", role: "viewer", roleLabel: "只读成员", status: "active", statusLabel: "已加入", joinedAt: "2026-04-10", lastActive: "昨天" },
];

function jsonResponse(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(`${JSON.stringify(payload, null, 2)}\n`);
}

function textResponse(res, statusCode, text, contentType = "text/plain; charset=utf-8") {
  res.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Content-Type": contentType,
  });
  res.end(text);
}

function compilePathTemplate(pathTemplate) {
  const names = [];
  const escaped = pathTemplate
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\\\{([^}]+)\\\}/g, (_, name) => {
      names.push(name);
      return "([^/]+)";
    });
  return {
    regex: new RegExp(`^${escaped}$`),
    names,
  };
}

const routes = contract.endpointDefinitions.map((endpoint) => ({
  ...endpoint,
  ...compilePathTemplate(endpoint.pathTemplate),
}));

function matchRoute(method, pathname) {
  const pathMatches = routes.filter((route) => route.regex.test(pathname));
  const route = pathMatches.find((item) => item.method === method);

  if (!route) {
    return {
      allowedMethods: pathMatches.map((item) => item.method),
    };
  }

  const [, ...values] = pathname.match(route.regex);
  return {
    route,
    params: Object.fromEntries(route.names.map((name, index) => [name, values[index]])),
    allowedMethods: pathMatches.map((item) => item.method),
  };
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) {
    return {};
  }
  return JSON.parse(raw);
}

function makeRequestSnapshot(req, url, params, body) {
  return {
    method: req.method,
    path: url.pathname,
    params,
    query: Object.fromEntries(url.searchParams.entries()),
    body,
  };
}

function getProject(projectId) {
  return projects.find((project) => project.id === projectId) || projects[0];
}

function getFilters(url) {
  return {
    marketplace: url.searchParams.get("marketplace") || "US",
    period: url.searchParams.get("period") || "90",
    keyword: url.searchParams.get("keyword") || "all",
    brand: url.searchParams.get("brand") || "all",
    price: url.searchParams.get("price") || "all",
  };
}

function buildEndpointPayload(endpointValue, { params, url, body }) {
  const project = getProject(params.projectId);
  const filters = getFilters(url);

  switch (endpointValue) {
    case "projects":
      return {
        data: projects,
        meta: {
          total: projects.length,
          currentProjectId: defaultProjectId,
        },
      };
    case "dashboard":
      return {
        project: {
          id: project.id,
          name: project.name,
          marketplace: filters.marketplace,
          category: project.category,
        },
        filters,
        metrics: {
          sampleSize: project.sampleSize,
          totalRevenue: 5165335,
          totalSales: 126119,
          avgPrice: 47.72,
          avgRating: 4.4,
          topShare: 62.4,
          videoShare: 71.5,
        },
        trend: {
          searchDemand: [82, 88, 91, 102, 118, 131, 149, 155, 166, 171, 182, 194],
          categoryRevenue: [118, 124, 135, 142, 151, 163, 176, 183, 198, 207, 221, 237],
        },
      };
    case "competitors":
      return {
        filters,
        data: competitors.filter((item) => filters.brand === "all" || item.brand === filters.brand),
      };
    case "selection-report":
      return {
        projectId: project.id,
        decision: "谨慎进入",
        score: 76,
        sourceConfidence: 86,
        qualityScore: 88,
        template: body.template || "selection-report-v1",
        risks: [
          { tone: "warning", title: "头部集中度较高", body: "Top 2 品牌贡献了主要销售额，需要差异化内容和价格带验证。" },
          { tone: "safe", title: "数据覆盖较完整", body: "核心竞品、趋势和数据源口径均可用于 Demo 级判断。" },
        ],
        qualityChecks: [
          { tone: "safe", title: "竞品样本", body: "当前样本覆盖核心价格带和头部品牌。" },
          { tone: "warning", title: "广告数据", body: "Ads API 仍需重新授权后复核 CPC 和 ACOS。" },
        ],
      };
    case "alerts":
      return {
        filters: {
          status: url.searchParams.get("status") || "all",
          type: url.searchParams.get("type") || "all",
        },
        thresholds: {
          priceChange: 10,
          ratingDrop: 0.2,
          reviewGrowth: 20,
          keywordHeat: 15,
          logic: "or",
        },
        data: alertEvents,
      };
    case "jobs":
      return {
        filters: {
          status: url.searchParams.get("status") || "all",
          type: url.searchParams.get("type") || "all",
        },
        data: adminJobs,
      };
    case "subscription":
      return {
        plan: {
          id: "growth",
          name: "Growth",
          price: "$49/月",
          billingStatus: "正常",
          renewalDate: "2026-05-29",
        },
        usage: [
          { id: "projects", label: "项目数", used: 3, limit: 5, percent: 60, tone: "healthy" },
          { id: "aiReports", label: "AI/自动报告", used: 18, limit: 30, percent: 60, tone: "healthy" },
          { id: "apiCalls", label: "API 调用", used: 420, limit: 1000, percent: 42, tone: "healthy" },
          { id: "members", label: "成员席位", used: 3, limit: 3, percent: 100, tone: "danger" },
        ],
        capabilities: {
          markdown: true,
          pptDemo: true,
          pdf: false,
          excel: true,
          webhook: true,
          apiMock: true,
          autoRefresh: true,
        },
      };
    case "members":
      return {
        plan: {
          id: "growth",
          name: "Growth",
          seatLimit: 3,
          seatsUsed: members.length,
        },
        currentRole: {
          id: "admin",
          label: "管理员",
          canManageMembers: true,
        },
        data: members,
      };
    case "webhook":
      return {
        endpoint: body.endpoint || "https://example.com/amazon-lens/webhook",
        enabledEvents: body.events || ["report.generated", "alert.created"],
        status: "ready",
        lastPush: new Date().toISOString(),
        payload: {
          event: "report.generated",
          projectId: project.id,
          reportId: "report-demo-001",
          generatedAt: new Date().toISOString(),
          summary: "Demo 报告推送 payload，可用于后端签名与重试设计。",
        },
      };
    default:
      return {};
  }
}

export function createMockApiServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

      if (req.method === "OPTIONS") {
        textResponse(res, 204, "");
        return;
      }

      if (req.method === "GET" && url.pathname === "/healthz") {
        jsonResponse(res, 200, {
          ok: true,
          service: "amazon-lens-mock-api",
          endpoints: contract.endpointDefinitions.length,
        });
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/openapi.json") {
        jsonResponse(res, 200, contract.buildOpenApiDocument());
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/openapi.yaml") {
        textResponse(res, 200, `${contract.toYaml(contract.buildOpenApiDocument())}\n`, "application/yaml; charset=utf-8");
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/postman_collection.json") {
        jsonResponse(res, 200, contract.buildPostmanCollection({
          baseUrl: `${url.protocol}//${req.headers.host || "127.0.0.1"}`,
        }));
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/postman_environment.json") {
        jsonResponse(res, 200, contract.buildPostmanEnvironment({
          baseUrl: `${url.protocol}//${req.headers.host || "127.0.0.1"}`,
        }));
        return;
      }

      const match = matchRoute(req.method, url.pathname);
      if (!match.route) {
        if (match.allowedMethods.length) {
          jsonResponse(res, 405, {
            ok: false,
            error: {
              code: "METHOD_NOT_ALLOWED",
              message: `该路径仅支持 ${match.allowedMethods.join(", ")}。`,
            },
          });
          return;
        }

        jsonResponse(res, 404, {
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: "未找到匹配的 Mock API 路由。",
          },
        });
        return;
      }

      const body = req.method === "POST" ? await readJsonBody(req) : {};
      const response = buildEndpointPayload(match.route.value, {
        params: match.params,
        url,
        body,
      });

      jsonResponse(res, 200, {
        ok: true,
        request: makeRequestSnapshot(req, url, match.params, body),
        response,
      });
    } catch (error) {
      jsonResponse(res, 400, {
        ok: false,
        error: {
          code: "BAD_REQUEST",
          message: error instanceof Error ? error.message : "请求解析失败。",
        },
      });
    }
  });
}

export function parsePort(argv = process.argv) {
  const portFlagIndex = argv.findIndex((item) => item === "--port");
  if (portFlagIndex >= 0 && argv[portFlagIndex + 1]) {
    return Number(argv[portFlagIndex + 1]);
  }
  return Number(process.env.PORT || 4177);
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const port = parsePort();
  const host = process.env.HOST || "127.0.0.1";
  const server = createMockApiServer();
  server.listen(port, host, () => {
    const address = server.address();
    const actualPort = typeof address === "object" && address ? address.port : port;
    console.log(`Amazon Lens Mock API listening on http://${host}:${actualPort}`);
  });
}
