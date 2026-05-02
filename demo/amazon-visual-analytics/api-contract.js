(function exposeApiContract(root) {
  const endpointDefinitions = [
    {
      value: "projects",
      label: "项目列表",
      method: "GET",
      pathTemplate: "/api/projects",
      description: "用于项目切换、项目管理列表和侧边栏项目数量展示。",
      models: ["Project", "DataSourceSummary"],
    },
    {
      value: "dashboard",
      label: "项目仪表盘",
      method: "GET",
      pathTemplate: "/api/projects/{projectId}/dashboard",
      description: "用于仪表盘指标卡、趋势图和当前筛选口径恢复。",
      models: ["Project", "DashboardMetric", "FilterSnapshot"],
    },
    {
      value: "competitors",
      label: "竞品列表",
      method: "GET",
      pathTemplate: "/api/projects/{projectId}/competitors",
      description: "用于竞品表、竞品详情和重点关注列表。",
      models: ["Competitor", "FilterSnapshot"],
    },
    {
      value: "selection-report",
      label: "选品报告预览",
      method: "POST",
      pathTemplate: "/api/projects/{projectId}/reports/selection-preview",
      description: "用于自动报告生成前的规则化分析，可替换为真实 AI 工作流。",
      models: ["SelectionReport", "ReportQualityCheck", "RiskItem"],
    },
    {
      value: "alerts",
      label: "异常提醒",
      method: "GET",
      pathTemplate: "/api/projects/{projectId}/alerts",
      description: "用于异常提醒中心查看市场、竞品、数据源和阈值规则触发结果。",
      models: ["AlertEvent", "AlertRule", "AlertAction"],
    },
    {
      value: "jobs",
      label: "后台任务",
      method: "GET",
      pathTemplate: "/api/admin/jobs",
      description: "用于任务中心查看同步、导入、报告、导出和 Webhook 推送状态。",
      models: ["AdminJob", "Project"],
    },
    {
      value: "subscription",
      label: "套餐用量",
      method: "GET",
      pathTemplate: "/api/workspace/subscription",
      description: "用于套餐用量页展示当前套餐、额度、用量、导出能力和支付状态。",
      models: ["Subscription", "UsageRecord", "Workspace"],
    },
    {
      value: "members",
      label: "成员管理",
      method: "GET",
      pathTemplate: "/api/workspace/members",
      description: "用于成员管理页展示成员列表、角色、邀请状态、席位占用和当前角色是否可管理。",
      models: ["Workspace", "Membership", "Subscription"],
    },
    {
      value: "webhook",
      label: "Webhook 测试",
      method: "POST",
      pathTemplate: "/api/projects/{projectId}/webhooks/test",
      description: "用于开放能力设置页测试报告推送 payload，当前仅做本地模拟。",
      models: ["WebhookEndpoint", "ReportEventPayload"],
    },
  ];

  const commonErrors = [
    ["401", "UNAUTHORIZED", "API Key 缺失、过期或签名无效。"],
    ["403", "FORBIDDEN", "当前成员角色无权访问该资源。"],
    ["429", "RATE_LIMITED", "超出当前套餐或接口限流。"],
  ];

  const endpointContracts = {
    projects: {
      auth: "Bearer Demo API Key",
      permission: "查看项目",
      rateLimit: "60 req/min",
      request: [
        ["workspaceId", "query", "required", "当前工作区 ID"],
        ["includeUsage", "query", "optional", "是否附带套餐用量摘要"],
      ],
      response: [
        ["data[]", "Project[]", "用户可访问的项目列表"],
        ["meta.total", "number", "项目总数"],
        ["meta.currentProjectId", "string", "当前项目 ID"],
      ],
      errors: commonErrors,
    },
    dashboard: {
      auth: "Bearer Demo API Key",
      permission: "查看项目",
      rateLimit: "120 req/min",
      request: [
        ["projectId", "path", "required", "项目 ID"],
        ["marketplace", "query", "optional", "站点筛选"],
        ["period", "query", "optional", "30 / 90 / 180 天"],
      ],
      response: [
        ["project", "Project", "当前项目摘要"],
        ["filters", "FilterSnapshot", "当前筛选条件"],
        ["metrics", "DashboardMetric", "核心指标"],
        ["trend", "MetricSeries", "趋势序列"],
      ],
      errors: [...commonErrors, ["404", "PROJECT_NOT_FOUND", "项目不存在或已删除。"]],
    },
    competitors: {
      auth: "Bearer Demo API Key",
      permission: "查看项目",
      rateLimit: "120 req/min",
      request: [
        ["projectId", "path", "required", "项目 ID"],
        ["keyword", "query", "optional", "关键词筛选"],
        ["brand", "query", "optional", "品牌筛选"],
        ["price", "query", "optional", "价格带筛选"],
      ],
      response: [
        ["filters", "FilterSnapshot", "当前筛选条件"],
        ["data[]", "Competitor[]", "竞品 ASIN 指标数组"],
      ],
      errors: [...commonErrors, ["422", "INVALID_FILTER", "筛选条件无法解析。"]],
    },
    "selection-report": {
      auth: "Bearer Demo API Key",
      permission: "生成分析报告",
      rateLimit: "10 req/min",
      request: [
        ["projectId", "path", "required", "项目 ID"],
        ["filters", "body", "required", "报告绑定的筛选快照"],
        ["template", "body", "optional", "选品报告模板版本"],
      ],
      response: [
        ["decision", "string", "进入 / 谨慎 / 暂缓结论"],
        ["score", "number", "选品机会分"],
        ["qualityScore", "number", "报告覆盖度"],
        ["risks[]", "RiskItem[]", "风险提示列表"],
        ["qualityChecks[]", "ReportQualityCheck[]", "待补数据检查"],
      ],
      errors: [
        ...commonErrors,
        ["402", "USAGE_LIMIT_EXCEEDED", "AI/自动报告额度不足。"],
        ["422", "INSUFFICIENT_DATA", "核心字段不足，不能生成确定性结论。"],
      ],
    },
    alerts: {
      auth: "Bearer Demo API Key",
      permission: "查看提醒",
      rateLimit: "60 req/min",
      request: [
        ["projectId", "path", "required", "项目 ID"],
        ["status", "query", "optional", "open / acknowledged / ignored"],
        ["type", "query", "optional", "提醒类型"],
      ],
      response: [
        ["filters", "object", "提醒筛选条件"],
        ["thresholds", "AlertRule", "触发阈值"],
        ["data[]", "AlertEvent[]", "提醒事件列表"],
      ],
      errors: commonErrors,
    },
    jobs: {
      auth: "Bearer Demo API Key",
      permission: "查看后台任务",
      rateLimit: "30 req/min",
      request: [
        ["status", "query", "optional", "running / success / warning / failed"],
        ["type", "query", "optional", "sync / import / export / ai-report"],
      ],
      response: [
        ["filters", "object", "任务筛选条件"],
        ["data[]", "AdminJob[]", "任务列表"],
      ],
      errors: commonErrors,
    },
    subscription: {
      auth: "Bearer Demo API Key",
      permission: "查看套餐用量",
      rateLimit: "30 req/min",
      request: [
        ["workspaceId", "query", "required", "工作区 ID"],
        ["billingPeriod", "query", "optional", "计费周期"],
      ],
      response: [
        ["plan", "Subscription", "当前套餐"],
        ["usage[]", "UsageRecord[]", "各项额度用量"],
        ["capabilities", "object", "导出和开放能力开关"],
      ],
      errors: [...commonErrors, ["402", "BILLING_PAST_DUE", "支付状态异常，部分高成本能力暂停。"]],
    },
    members: {
      auth: "Bearer Demo API Key",
      permission: "管理团队成员",
      rateLimit: "30 req/min",
      request: [
        ["workspaceId", "query", "required", "工作区 ID"],
        ["includeInvited", "query", "optional", "是否包含待接受邀请成员"],
      ],
      response: [
        ["plan", "Subscription", "席位上限和占用"],
        ["currentRole", "Membership", "当前成员权限"],
        ["data[]", "Membership[]", "成员列表"],
      ],
      errors: [
        ...commonErrors,
        ["409", "SEAT_LIMIT_REACHED", "成员席位已满，不能继续邀请。"],
        ["422", "LAST_ADMIN_REQUIRED", "不能移除或降级最后一位管理员。"],
      ],
    },
    webhook: {
      auth: "Bearer Demo API Key",
      permission: "管理 API/Webhook",
      rateLimit: "10 req/min",
      request: [
        ["projectId", "path", "required", "项目 ID"],
        ["endpoint", "body", "required", "Webhook 地址"],
        ["events[]", "body", "required", "订阅事件"],
      ],
      response: [
        ["endpoint", "WebhookEndpoint", "当前 Webhook 配置"],
        ["enabledEvents", "string[]", "启用事件"],
        ["payload", "ReportEventPayload", "测试推送内容"],
      ],
      errors: [
        ...commonErrors,
        ["422", "INVALID_WEBHOOK_URL", "Webhook 地址格式不正确。"],
        ["503", "WEBHOOK_UNREACHABLE", "目标地址无法连接。"],
      ],
    },
  };

  function createApiEndpointMetas(projectId = "cat-fountain-304") {
    return endpointDefinitions.map((endpoint) => ({
      ...endpoint,
      path: endpoint.pathTemplate.replaceAll("{projectId}", projectId),
    }));
  }

  function getApiEndpointContract(endpointOrValue) {
    const value = typeof endpointOrValue === "string" ? endpointOrValue : endpointOrValue?.value;
    return (
      endpointContracts[value] || {
        auth: "Bearer Demo API Key",
        permission: "查看项目",
        rateLimit: "60 req/min",
        request: [["workspaceId", "query", "required", "工作区 ID"]],
        response: [["data", "object", "接口响应数据"]],
        errors: commonErrors,
      }
    );
  }

  function getOpenApiSchema(type) {
    const value = String(type || "").toLowerCase();
    if (value.includes("[]")) {
      return { type: "array", items: { type: "object" } };
    }
    if (value.includes("number")) {
      return { type: "number" };
    }
    if (value.includes("boolean")) {
      return { type: "boolean" };
    }
    if (value.includes("string") || value.includes("id")) {
      return { type: "string" };
    }
    return { type: "object" };
  }

  function buildOpenApiOperation(endpoint) {
    const contract = getApiEndpointContract(endpoint.value);
    const parameters = contract.request
      .filter(([, location]) => location === "path" || location === "query")
      .map(([name, location, required, description]) => ({
        name,
        in: location,
        required: location === "path" || required === "required",
        description,
        schema: { type: "string" },
      }));
    const bodyFields = contract.request.filter(([, location]) => location === "body");
    const responseProperties = Object.fromEntries(
      contract.response.map(([name, type, description]) => [
        name,
        {
          ...getOpenApiSchema(type),
          description,
        },
      ])
    );
    const responses = {
      200: {
        description: `${endpoint.label} successful response`,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                ok: { type: "boolean" },
                request: { type: "object" },
                response: {
                  type: "object",
                  properties: responseProperties,
                },
              },
            },
          },
        },
      },
    };

    contract.errors.forEach(([statusCode, code, description]) => {
      responses[statusCode] = {
        description,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                ok: { type: "boolean", example: false },
                error: {
                  type: "object",
                  properties: {
                    code: { type: "string", example: code },
                    message: { type: "string", example: description },
                  },
                },
              },
            },
          },
        },
      };
    });

    return {
      tags: [endpoint.label],
      summary: endpoint.label,
      description: `${endpoint.description}\n\n认证：${contract.auth}\n权限：${contract.permission}\n限流：${contract.rateLimit}`,
      security: [{ DemoBearerAuth: [] }],
      parameters,
      ...(bodyFields.length
        ? {
            requestBody: {
              required: bodyFields.some(([, , required]) => required === "required"),
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: Object.fromEntries(
                      bodyFields.map(([name, , required, description]) => [
                        name,
                        {
                          type: "string",
                          description: `${required} · ${description}`,
                        },
                      ])
                    ),
                  },
                },
              },
            },
          }
        : {}),
      responses,
    };
  }

  function buildOpenApiDocument() {
    const paths = endpointDefinitions.reduce((acc, endpoint) => {
      if (!acc[endpoint.pathTemplate]) {
        acc[endpoint.pathTemplate] = {};
      }
      acc[endpoint.pathTemplate][endpoint.method.toLowerCase()] = buildOpenApiOperation(endpoint);
      return acc;
    }, {});
    const schemas = Object.fromEntries(
      [...new Set(endpointDefinitions.flatMap((endpoint) => endpoint.models))]
        .sort()
        .map((model) => [
          model,
          {
            type: "object",
            description: `${model} schema placeholder generated from Amazon Lens Demo contract.`,
          },
        ])
    );

    return {
      openapi: "3.1.0",
      info: {
        title: "Amazon Lens Demo API",
        version: "0.1.0-demo",
        description: "由静态 Demo 生成的接口契约草案，用于后端、OpenAPI 和第三方接入讨论。",
      },
      servers: [
        {
          url: "https://api.amazon-lens.example.com",
          description: "生产 API 占位地址",
        },
        {
          url: "http://localhost:3000",
          description: "本地开发占位地址",
        },
      ],
      paths,
      components: {
        securitySchemes: {
          DemoBearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "Demo API Key",
          },
        },
        schemas,
      },
    };
  }

  function getPostmanSampleValue(name) {
    const normalized = String(name || "").replace(/\[\]$/, "");
    const samples = {
      workspaceId: "{{workspaceId}}",
      projectId: "{{projectId}}",
      includeUsage: "true",
      includeInvited: "true",
      billingPeriod: "current",
      marketplace: "US",
      period: "90",
      keyword: "all",
      brand: "all",
      price: "all",
      status: "open",
      type: "all",
      template: "selection-report-v1",
      endpoint: "https://example.com/amazon-lens/webhook",
    };
    return samples[normalized] || "demo";
  }

  function getPostmanBodyValue(name) {
    const normalized = String(name || "").replace(/\[\]$/, "");
    if (normalized === "filters") {
      return {
        marketplace: "US",
        period: "90",
        keyword: "all",
        brand: "all",
        price: "all",
      };
    }
    if (normalized === "events") {
      return ["report.generated"];
    }
    return getPostmanSampleValue(normalized);
  }

  function getPostmanPathParts(pathTemplate) {
    return pathTemplate
      .replaceAll("{projectId}", "{{projectId}}")
      .split("/")
      .filter(Boolean);
  }

  function getPostmanQueryItems(endpoint) {
    const contract = getApiEndpointContract(endpoint.value);
    return contract.request
      .filter(([, location]) => location === "query")
      .map(([name, , required, description]) => ({
        key: name,
        value: getPostmanSampleValue(name),
        description,
        disabled: required !== "required",
      }));
  }

  function getPostmanBody(endpoint) {
    const contract = getApiEndpointContract(endpoint.value);
    const bodyFields = contract.request.filter(([, location]) => location === "body");
    if (!bodyFields.length) {
      return null;
    }

    return {
      mode: "raw",
      raw: JSON.stringify(
        Object.fromEntries(
          bodyFields.map(([name]) => [
            name.replace(/\[\]$/, ""),
            getPostmanBodyValue(name),
          ])
        ),
        null,
        2
      ),
      options: {
        raw: {
          language: "json",
        },
      },
    };
  }

  function getPostmanResponseKeys(endpoint) {
    const contract = getApiEndpointContract(endpoint.value);
    return [
      ...new Set(
        contract.response
          .map(([name]) => String(name).replace(/\[\]/g, "").split(".")[0])
          .filter(Boolean)
      ),
    ];
  }

  function buildPostmanTestEvent(endpoint) {
    const responseKeys = getPostmanResponseKeys(endpoint);
    return {
      listen: "test",
      script: {
        type: "text/javascript",
        exec: [
          `pm.test(${JSON.stringify(`${endpoint.label} returns HTTP 200`)}, function () {`,
          "  pm.response.to.have.status(200);",
          "});",
          "",
          "const payload = pm.response.json();",
          `pm.test(${JSON.stringify(`${endpoint.label} returns Demo envelope`)}, function () {`,
          "  pm.expect(payload.ok).to.eql(true);",
          "  pm.expect(payload.response).to.be.an(\"object\");",
          "});",
          ...responseKeys.flatMap((key) => [
            "",
            `pm.test(${JSON.stringify(`${endpoint.label} response includes ${key}`)}, function () {`,
            `  pm.expect(payload.response).to.have.property(${JSON.stringify(key)});`,
            "});",
          ]),
        ],
      },
    };
  }

  function buildPostmanErrorTestEvent(scenario) {
    return {
      listen: "test",
      script: {
        type: "text/javascript",
        exec: [
          `pm.test(${JSON.stringify(`${scenario.label} returns HTTP ${scenario.statusCode}`)}, function () {`,
          `  pm.response.to.have.status(${scenario.statusCode});`,
          "});",
          "",
          "const payload = pm.response.json();",
          `pm.test(${JSON.stringify(`${scenario.label} returns error envelope`)}, function () {`,
          "  pm.expect(payload.ok).to.eql(false);",
          "  pm.expect(payload.error).to.be.an(\"object\");",
          `  pm.expect(payload.error.code).to.eql(${JSON.stringify(scenario.errorCode)});`,
          "});",
        ],
      },
    };
  }

  function buildPostmanItem(endpoint) {
    const contract = getApiEndpointContract(endpoint.value);
    const query = getPostmanQueryItems(endpoint);
    const pathParts = getPostmanPathParts(endpoint.pathTemplate);
    const enabledQuery = query.filter((item) => !item.disabled);
    const queryString = enabledQuery.length
      ? `?${enabledQuery.map((item) => `${item.key}=${item.value}`).join("&")}`
      : "";
    const urlPath = `/${pathParts.join("/")}`;
    const request = {
      method: endpoint.method,
      header: [
        {
          key: "Accept",
          value: "application/json",
        },
        ...(endpoint.method === "POST"
          ? [
              {
                key: "Content-Type",
                value: "application/json",
              },
            ]
          : []),
      ],
      description: `${endpoint.description}\n\n认证：${contract.auth}\n权限：${contract.permission}\n限流：${contract.rateLimit}`,
      url: {
        raw: `{{baseUrl}}${urlPath}${queryString}`,
        host: ["{{baseUrl}}"],
        path: pathParts,
        ...(query.length ? { query } : {}),
      },
    };
    const body = getPostmanBody(endpoint);
    if (body) {
      request.body = body;
    }

    return {
      name: `${endpoint.method} ${endpoint.label}`,
      request,
      event: [buildPostmanTestEvent(endpoint)],
      response: [],
    };
  }

  function buildPostmanErrorScenarioItem(scenario) {
    return {
      name: `${scenario.method} ${scenario.label}`,
      request: {
        method: scenario.method,
        header: [
          {
            key: "Accept",
            value: "application/json",
          },
        ],
        description: scenario.description,
        url: {
          raw: `{{baseUrl}}${scenario.path}`,
          host: ["{{baseUrl}}"],
          path: scenario.path.split("/").filter(Boolean),
        },
      },
      event: [buildPostmanErrorTestEvent(scenario)],
      response: [],
    };
  }

  function getPostmanErrorScenarios() {
    return [
      {
        label: "未知路径 404",
        method: "GET",
        path: "/api/not-found",
        statusCode: 404,
        errorCode: "NOT_FOUND",
        description: "验证未知 Mock API 路径会返回标准错误信封。",
      },
      {
        label: "方法不允许 405",
        method: "POST",
        path: "/api/projects",
        statusCode: 405,
        errorCode: "METHOD_NOT_ALLOWED",
        description: "验证已知路径使用错误 HTTP 方法时会返回标准错误信封。",
      },
    ];
  }

  function getPostmanVariables(options = {}) {
    const baseUrl = String(options.baseUrl || "http://127.0.0.1:4177").replace(/\/+$/, "");
    const projectId = options.projectId || "cat-fountain-304";
    const workspaceId = options.workspaceId || "demo-workspace";

    return [
      {
        key: "baseUrl",
        value: baseUrl,
        type: "string",
      },
      {
        key: "projectId",
        value: projectId,
        type: "string",
      },
      {
        key: "workspaceId",
        value: workspaceId,
        type: "string",
      },
      {
        key: "apiKey",
        value: options.apiKey || "ak_demo_replace_me",
        type: "string",
      },
    ];
  }

  function buildPostmanCollection(options = {}) {
    return {
      info: {
        name: "Amazon Lens Demo API",
        description: "由 Amazon Lens Demo 共享契约生成的 Postman Collection，可用于本地 Mock API、后端联调和第三方接入评审。",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
      },
      auth: {
        type: "bearer",
        bearer: [
          {
            key: "token",
            value: "{{apiKey}}",
            type: "string",
          },
        ],
      },
      variable: getPostmanVariables(options),
      item: [
        ...endpointDefinitions.map(buildPostmanItem),
        ...getPostmanErrorScenarios().map(buildPostmanErrorScenarioItem),
      ],
    };
  }

  function buildPostmanEnvironment(options = {}) {
    return {
      name: options.name || "Amazon Lens Demo Local",
      values: getPostmanVariables(options).map((variable) => ({
        key: variable.key,
        value: variable.value,
        type: "text",
        enabled: true,
      })),
      _postman_variable_scope: "environment",
      _postman_exported_at: new Date().toISOString(),
      _postman_exported_using: "Amazon Lens Demo",
    };
  }

  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isInlineYamlValue(value) {
    if (value === null || typeof value !== "object") {
      return true;
    }

    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return Object.keys(value).length === 0;
  }

  function formatYamlKey(key) {
    return /^[A-Za-z0-9_-]+$/.test(key) ? key : JSON.stringify(key);
  }

  function formatYamlScalar(value) {
    if (value === null) {
      return "null";
    }

    if (Array.isArray(value)) {
      return "[]";
    }

    if (isPlainObject(value)) {
      return "{}";
    }

    if (typeof value === "string") {
      return JSON.stringify(value);
    }

    return String(value);
  }

  function toYaml(value, indent = 0) {
    const pad = " ".repeat(indent);

    if (isInlineYamlValue(value)) {
      return `${pad}${formatYamlScalar(value)}`;
    }

    if (Array.isArray(value)) {
      return value
        .map((item) => {
          if (isInlineYamlValue(item)) {
            return `${pad}- ${formatYamlScalar(item)}`;
          }

          return `${pad}-\n${toYaml(item, indent + 2)}`;
        })
        .join("\n");
    }

    return Object.entries(value)
      .map(([key, item]) => {
        if (isInlineYamlValue(item)) {
          return `${pad}${formatYamlKey(key)}: ${formatYamlScalar(item)}`;
        }

        return `${pad}${formatYamlKey(key)}:\n${toYaml(item, indent + 2)}`;
      })
      .join("\n");
  }

  const api = {
    endpointDefinitions,
    createApiEndpointMetas,
    getApiEndpointContract,
    buildOpenApiDocument,
    buildPostmanCollection,
    buildPostmanEnvironment,
    toYaml,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  root.AmazonLensApiContract = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
