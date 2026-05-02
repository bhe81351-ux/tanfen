let projects = [
  {
    id: "cat-fountain-304",
    name: "304 不锈钢猫饮水机",
    shortName: "猫饮水机",
    category: "Pet Supplies",
    marketplace: "US",
    status: "监控中",
    sampleSize: 59,
    refreshRate: "每日 09:00",
    retention: "180 天",
    failurePolicy: "保留上次成功快照并标记异常",
    defaultPeriod: "90",
    defaultKeyword: "all",
    subtitle: "监控 304 不锈钢猫饮水机的需求、价格带、评论门槛和头部品牌份额。",
    lastUpdated: "2026-04-27T09:30:00+08:00",
    keywords: [
      { value: "stainless", label: "stainless steel cat water fountain", searchVolume: 131007, listings: 2040, avgMonthlySales: 6315 },
      { value: "quiet", label: "quiet cat water fountain", searchVolume: 48660, listings: 1854, avgMonthlySales: 3180 },
      { value: "wireless", label: "wireless cat water fountain", searchVolume: 28704, listings: 2063, avgMonthlySales: 4857 },
    ],
    painPoints: [
      ["清洗复杂", "主打全拆洗水箱、圆角结构和可视化水位线，降低差评中的清洁阻力。"],
      ["水泵噪音", "突出低噪水泵、夜间运行场景，并在视频里展示分贝对比。"],
      ["滤芯复购成本", "设计滤芯套装与订阅包，Listing 中明确单月耗材成本。"],
      ["宠物安全", "强调 304 不锈钢材质、防干烧、线材保护和食品接触安全。"],
    ],
    profitAssumption: {
      targetPrice: 39.99,
      productCost: 9.8,
      fbaFee: 6.2,
      referralRate: 0.15,
    },
    searchDemand: [82, 88, 91, 102, 118, 131, 149, 155, 166, 171, 182, 194],
    categoryRevenue: [118, 124, 135, 142, 151, 163, 176, 183, 198, 207, 221, 237],
    sources: [
      {
        id: "sp-api",
        name: "Amazon SP-API",
        type: "官方接口",
        status: "connected",
        lastSync: "04-27 09:30",
        coverage: "订单、价格、Fees、库存快照",
        records: "59 ASIN",
        latency: "1.2s",
      },
      {
        id: "brand-analytics",
        name: "Brand Analytics",
        type: "关键词接口",
        status: "connected",
        lastSync: "04-27 09:22",
        coverage: "搜索词、点击份额、转化份额",
        records: "42 关键词",
        latency: "2.4s",
      },
      {
        id: "ads-api",
        name: "Amazon Ads API",
        type: "广告接口",
        status: "warning",
        lastSync: "04-26 18:10",
        coverage: "CPC、CTR、花费、ACOS",
        records: "18 Campaign",
        latency: "重试中",
      },
      {
        id: "csv-upload",
        name: "手动 CSV 上传",
        type: "文件导入",
        status: "connected",
        lastSync: "04-27 08:50",
        coverage: "竞品 ASIN、评分、评论数",
        records: "1 文件",
        latency: "本地",
      },
    ],
    mappings: [
      ["ASIN", "spApi.catalog.asin / csv.asin"],
      ["预估销量", "spApi.orders.units + marketEstimator.sales"],
      ["搜索热度", "brandAnalytics.searchFrequencyRank"],
      ["广告 CPC", "adsApi.sponsoredProducts.avgCpc"],
      ["评论门槛", "reviewSnapshot.reviewCount"],
    ],
    syncLog: [
      ["09:30", "SP-API 同步完成，更新 59 个 ASIN 的价格与销售估算。"],
      ["09:22", "Brand Analytics 更新 42 个关键词，stainless 相关词热度上升。"],
      ["08:50", "CSV 竞品清单导入成功，新增 KittySpout 与 DownyPaws。"],
    ],
    competitors: [
      makeCompetitor("Veken", "B0C8VK108Z", "stainless", 23.99, 4.5, 18642, 68155, 1634697.68, 12.8, "2025", true, "FBA", true),
      makeCompetitor("PETLIBRO", "B0B8WQ9P7J", "stainless", 70.82, 4.4, 9488, 44315, 3138240.58, 8.6, "1年", true, "FBA", true),
      makeCompetitor("KittySpout", "B0D2QCAT77", "quiet", 69.95, 4.6, 1242, 4413, 308689.35, 18.4, "2026", true, "FBA", false),
      makeCompetitor("Cheerble", "B0B4PETWTR", "quiet", 69.99, 4.3, 732, 1256, 87907.44, -2.1, "3年以上", false, "AMZ", false),
      makeCompetitor("DownyPaws", "B0D9STEEL1", "wireless", 39.99, 4.4, 368, 2780, 111172.2, 21.6, "2026", true, "FBA", false),
      makeCompetitor("AONBOY", "B08CAT304S", "stainless", 29.99, 4.3, 5126, 8920, 267510.8, 5.4, "3年以上", false, "AMZ", false),
      makeCompetitor("Tomxcute", "B09PETPUMP", "stainless", 31.99, 4.4, 3964, 7360, 235446.4, 7.2, "1年半", true, "FBA", false),
      makeCompetitor("Rellaty", "B0C2FOUN01", "wireless", 45.99, 4.2, 882, 1810, 83241.9, -4.7, "1年", true, "FBA", false),
    ],
  },
  {
    id: "dog-grooming-kit",
    name: "宠物电推剪套装",
    shortName: "电推剪",
    category: "Pet Supplies",
    marketplace: "US",
    status: "监控中",
    sampleSize: 74,
    refreshRate: "每日 10:00",
    retention: "180 天",
    failurePolicy: "保留上次数据，并提示补传广告 CSV",
    defaultPeriod: "90",
    defaultKeyword: "all",
    subtitle: "对比宠物电推剪的品牌集中度、低噪音卖点、套装价格带和广告竞争强度。",
    lastUpdated: "2026-04-27T10:00:00+08:00",
    keywords: [
      { value: "grooming", label: "dog grooming clippers", searchVolume: 108460, listings: 3180, avgMonthlySales: 4870 },
      { value: "quiet", label: "quiet pet clippers", searchVolume: 42880, listings: 1430, avgMonthlySales: 2910 },
      { value: "vacuum", label: "pet grooming vacuum kit", searchVolume: 33120, listings: 910, avgMonthlySales: 3520 },
    ],
    painPoints: [
      ["噪音吓宠物", "用低噪音电机、分贝对比视频和猫狗实拍降低用户顾虑。"],
      ["刀头发热", "突出陶瓷刀头、散热结构和连续使用时长测试。"],
      ["续航焦虑", "展示 USB-C 快充、剩余电量显示和一次充电可完成几次修剪。"],
      ["新手不会用", "增加分区梳、教程卡片和短视频教学，降低退货率。"],
    ],
    profitAssumption: {
      targetPrice: 42.99,
      productCost: 12.6,
      fbaFee: 7.1,
      referralRate: 0.15,
    },
    searchDemand: [95, 101, 109, 112, 126, 138, 144, 153, 160, 168, 172, 181],
    categoryRevenue: [132, 141, 150, 158, 169, 176, 181, 190, 202, 211, 219, 230],
    sources: [
      {
        id: "sp-api",
        name: "Amazon SP-API",
        type: "官方接口",
        status: "connected",
        lastSync: "04-27 10:00",
        coverage: "订单、价格、Fees",
        records: "74 ASIN",
        latency: "1.6s",
      },
      {
        id: "brand-analytics",
        name: "Brand Analytics",
        type: "关键词接口",
        status: "connected",
        lastSync: "04-27 09:51",
        coverage: "搜索词、点击份额、转化份额",
        records: "56 关键词",
        latency: "2.1s",
      },
      {
        id: "ads-api",
        name: "Amazon Ads API",
        type: "广告接口",
        status: "connected",
        lastSync: "04-27 09:42",
        coverage: "CPC、CTR、花费、ACOS",
        records: "31 Campaign",
        latency: "1.9s",
      },
      {
        id: "csv-upload",
        name: "手动 CSV 上传",
        type: "文件导入",
        status: "warning",
        lastSync: "04-25 17:20",
        coverage: "竞品 ASIN、价格、评论快照",
        records: "待补传",
        latency: "缺文件",
      },
    ],
    mappings: [
      ["ASIN", "spApi.catalog.asin / csv.asin"],
      ["套装价格", "spApi.pricing.buyBoxPrice"],
      ["广告 CPC", "adsApi.keyword.avgCpc"],
      ["搜索份额", "brandAnalytics.clickShare"],
      ["评分变化", "reviewSnapshot.ratingDelta"],
    ],
    syncLog: [
      ["10:00", "SP-API 更新完成，Oneisall 价格较昨日下降 6%。"],
      ["09:51", "quiet pet clippers 搜索热度提升，点击份额集中在头部 2 个品牌。"],
      ["09:42", "广告接口同步完成，核心词 CPC 均值为 $1.68。"],
    ],
    competitors: [
      makeCompetitor("oneisall", "B07R7VQ7FQ", "grooming", 29.99, 4.5, 69124, 58420, 1752015.8, 9.4, "3年以上", true, "FBA", true),
      makeCompetitor("Wahl", "B002RJMBBI", "grooming", 34.99, 4.4, 42115, 31840, 1114081.6, 4.8, "3年以上", true, "FBA", true),
      makeCompetitor("Neakasa", "B0BHYZV87L", "vacuum", 129.99, 4.6, 12192, 8820, 1146511.8, 16.9, "1年半", true, "FBA", false),
      makeCompetitor("Andis", "B0018KVHBM", "grooming", 59.95, 4.3, 18334, 11520, 690624, 3.1, "3年以上", false, "AMZ", false),
      makeCompetitor("Petsaunter", "B0D1PETCLP", "quiet", 42.99, 4.4, 542, 3610, 155193.9, 22.2, "2026", true, "FBA", false),
      makeCompetitor("Sminiker", "B08GROOM77", "quiet", 25.99, 4.2, 8840, 9670, 251323.3, -3.2, "3年以上", false, "FBA", false),
    ],
  },
  {
    id: "camping-lantern",
    name: "USB 充电露营灯",
    shortName: "露营灯",
    category: "Sports & Outdoors",
    marketplace: "DE",
    status: "观察中",
    sampleSize: 66,
    refreshRate: "每周一 09:00",
    retention: "365 天",
    failurePolicy: "保留上次数据，并暂停自动结论",
    defaultPeriod: "180",
    defaultKeyword: "all",
    subtitle: "跟踪充电露营灯在欧洲站的季节性需求、价格分层和新品牌进入机会。",
    lastUpdated: "2026-04-26T16:10:00+08:00",
    keywords: [
      { value: "rechargeable", label: "rechargeable camping lantern", searchVolume: 62540, listings: 1740, avgMonthlySales: 3180 },
      { value: "solar", label: "solar camping lantern", searchVolume: 28420, listings: 960, avgMonthlySales: 2260 },
      { value: "waterproof", label: "waterproof camping light", searchVolume: 35580, listings: 1180, avgMonthlySales: 2410 },
    ],
    painPoints: [
      ["户外续航不足", "明确标注不同亮度档位续航，并加入 USB-C 与应急充电宝功能。"],
      ["防水不可信", "展示 IPX 等级、雨天场景和接口防水塞细节。"],
      ["亮度虚标", "用流明、照射范围和帐篷内实拍图降低信息不透明。"],
      ["携带不便", "增加折叠挂钩、磁吸底座和轻量化尺寸对比。"],
    ],
    profitAssumption: {
      targetPrice: 31.99,
      productCost: 8.4,
      fbaFee: 5.6,
      referralRate: 0.15,
    },
    searchDemand: [54, 58, 62, 74, 92, 119, 148, 171, 153, 112, 76, 61],
    categoryRevenue: [72, 75, 82, 99, 127, 162, 198, 214, 185, 143, 101, 78],
    sources: [
      {
        id: "sp-api",
        name: "Amazon SP-API",
        type: "官方接口",
        status: "connected",
        lastSync: "04-26 16:10",
        coverage: "价格、销售估算、Fees",
        records: "66 ASIN",
        latency: "1.8s",
      },
      {
        id: "brand-analytics",
        name: "Brand Analytics",
        type: "关键词接口",
        status: "paused",
        lastSync: "04-20 09:00",
        coverage: "搜索词、点击份额",
        records: "权限待授权",
        latency: "暂停",
      },
      {
        id: "ads-api",
        name: "Amazon Ads API",
        type: "广告接口",
        status: "warning",
        lastSync: "04-24 11:34",
        coverage: "CPC、CTR、花费",
        records: "12 Campaign",
        latency: "令牌即将过期",
      },
      {
        id: "csv-upload",
        name: "手动 CSV 上传",
        type: "文件导入",
        status: "connected",
        lastSync: "04-26 15:48",
        coverage: "竞品 ASIN 与图片内容标签",
        records: "2 文件",
        latency: "本地",
      },
    ],
    mappings: [
      ["ASIN", "spApi.catalog.asin / csv.asin"],
      ["季节需求", "brandAnalytics.searchRank + estimator.seasonIndex"],
      ["价格带", "spApi.pricing.buyBoxPrice"],
      ["广告 CPC", "adsApi.keyword.avgCpc"],
      ["内容标签", "csv.mediaTags"],
    ],
    syncLog: [
      ["16:10", "SP-API 更新完成，德国站样本价位集中在 €20-35。"],
      ["15:48", "CSV 图片标签导入成功，新增 waterproof 与 USB-C 标签。"],
      ["11:34", "Ads API 返回令牌提醒，需在 7 天内重新授权。"],
    ],
    competitors: [
      makeCompetitor("Lepro", "B08CAMPLED", "rechargeable", 24.99, 4.5, 15220, 23410, 585015.9, 11.5, "3年以上", true, "FBA", true),
      makeCompetitor("Lighting EVER", "B07TENT999", "rechargeable", 31.99, 4.4, 9881, 18420, 589255.8, 7.6, "3年以上", true, "FBA", true),
      makeCompetitor("BioLite", "B0BLTLANTN", "solar", 69.95, 4.6, 1528, 3510, 245524.5, 13.2, "1年半", true, "FBA", false),
      makeCompetitor("Consciot", "B09WATER22", "waterproof", 19.99, 4.3, 4312, 9730, 194502.7, 5.8, "1年", false, "FBA", false),
      makeCompetitor("Etekcity", "B01HIKELMP", "waterproof", 18.99, 4.6, 27412, 14780, 280672.2, -1.4, "3年以上", false, "AMZ", false),
      makeCompetitor("Mesqool", "B0D2SOLAR8", "solar", 36.99, 4.2, 478, 2280, 84337.2, 24.1, "2026", true, "FBA", false),
    ],
  },
];

const marketplaceMultiplier = {
  US: 1,
  UK: 0.32,
  DE: 0.28,
};

const marketplaceCurrency = {
  US: "USD",
  UK: "GBP",
  DE: "EUR",
};

const periodMultiplier = {
  30: 1,
  90: 2.84,
  180: 5.42,
};

const months = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const csvTargetFields = [
  { value: "ignore", label: "不导入" },
  { value: "asin", label: "ASIN" },
  { value: "brand", label: "品牌" },
  { value: "keyword", label: "关键词" },
  { value: "price", label: "价格" },
  { value: "rating", label: "评分" },
  { value: "reviews", label: "评论数" },
  { value: "sales", label: "预估销量" },
  { value: "revenue", label: "预估销售额" },
];
const csvRequiredFields = ["asin", "brand", "keyword"];
const csvFieldAliases = {
  asin: ["asin", "asins", "商品编码", "竞品asin"],
  brand: ["brand", "品牌", "seller brand"],
  keyword: ["keyword", "keywords", "关键词", "主关键词", "search term"],
  price: ["price", "价格", "售价", "buy box price"],
  rating: ["rating", "评分", "星级", "review rating"],
  reviews: ["reviews", "review_count", "review count", "评论", "评论数", "评价数"],
  sales: ["sales", "estimated sales", "estimated_sales", "预估销量", "月销量", "月销"],
  revenue: ["revenue", "estimated revenue", "estimated_revenue", "预估销售额", "销售额"],
};

const defaultAlertThresholds = {
  priceChange: 10,
  ratingDrop: 0.2,
  reviewGrowth: 20,
  keywordHeat: 15,
};

const alertTypeLabels = {
  source: "数据源",
  market: "市场格局",
  price: "价格",
  review: "评论",
  rating: "评分",
  growth: "增长机会",
};

const alertStatusLabels = {
  open: "待处理",
  acknowledged: "已确认",
  ignored: "已忽略",
};

const alertSeverityLabels = {
  high: "高风险",
  medium: "中风险",
  low: "低风险",
  normal: "信息",
};

const alertSeverityRank = {
  high: 4,
  medium: 3,
  low: 2,
  normal: 1,
};

const subscriptionPlans = {
  growth: {
    label: "Growth",
    price: "$49/月",
    description: "适合小团队持续监控多个选品方向，覆盖 CSV 导入、自动报告和基础开放能力。",
    limits: {
      projects: 5,
      aiReports: 30,
      dataRefreshes: 80,
      exports: 40,
      apiCalls: 1000,
      members: 3,
      retentionDays: 180,
    },
    capabilities: {
      markdown: true,
      pptDemo: true,
      pdf: false,
      excel: true,
      webhook: true,
      apiMock: true,
      autoRefresh: true,
    },
  },
  pro: {
    label: "Pro",
    price: "$129/月",
    description: "适合多项目团队和高频分析场景，提升报告、刷新、导出和开放接口额度。",
    limits: {
      projects: 20,
      aiReports: 120,
      dataRefreshes: 360,
      exports: 180,
      apiCalls: 10000,
      members: 10,
      retentionDays: 365,
    },
    capabilities: {
      markdown: true,
      pptDemo: true,
      pdf: true,
      excel: true,
      webhook: true,
      apiMock: true,
      autoRefresh: true,
    },
  },
};

const defaultDashboardMetrics = [
  "revenue",
  "sales",
  "sourceHealth",
  "avgPrice",
  "avgRating",
  "topShare",
  "videoShare",
  "sampleSize",
];

const roleDefinitions = {
  admin: {
    label: "管理员",
    note: "可管理项目、数据、设置、任务、套餐和开放能力。",
    permissions: ["manageProjects", "deleteProjects", "importData", "runReports", "refreshData", "manageSettings", "manageAlerts", "manageBilling", "manageMembers", "manageIntegrations", "retryJobs", "resetDemo"],
  },
  analyst: {
    label: "分析师",
    note: "可创建项目、导入数据、刷新数据、生成报告和处理提醒，但不能删除项目或管理开放能力。",
    permissions: ["manageProjects", "importData", "runReports", "refreshData", "manageAlerts"],
  },
  viewer: {
    label: "只读成员",
    note: "只能查看仪表盘、竞品、报告和导出已有资料，不能修改项目数据。",
    permissions: [],
  },
};

const permissionLabels = {
  manageProjects: "创建/编辑项目",
  deleteProjects: "删除项目",
  importData: "导入 CSV 数据",
  runReports: "生成分析报告",
  refreshData: "刷新项目数据",
  manageSettings: "保存项目设置",
  manageAlerts: "处理异常提醒",
  manageBilling: "管理套餐用量",
  manageMembers: "管理团队成员",
  manageIntegrations: "管理 API/Webhook",
  retryJobs: "重试后台任务",
  resetDemo: "重置 Demo 数据",
};

const numberFormatter = new Intl.NumberFormat("en-US");

let adminJobs = [
  {
    id: "job-sync-cat-01",
    projectId: "cat-fountain-304",
    type: "sync",
    name: "SP-API 价格与费用同步",
    status: "success",
    startedAt: "04-27 09:30",
    duration: "1.2s",
    owner: "system-sync",
    detail: "更新价格、Fees 和库存快照元信息。",
    error: "",
    retryable: false,
  },
  {
    id: "job-ads-cat-01",
    projectId: "cat-fountain-304",
    type: "sync",
    name: "Ads API 广告指标同步",
    status: "warning",
    startedAt: "04-26 18:10",
    duration: "重试中",
    owner: "ads-worker",
    detail: "广告令牌需要刷新，当前仅保留上一次成功快照。",
    error: "OAuth token will expire soon",
    retryable: true,
  },
  {
    id: "job-import-dog-01",
    projectId: "dog-grooming-kit",
    type: "import",
    name: "竞品 CSV 导入",
    status: "failed",
    startedAt: "04-25 17:20",
    duration: "0.6s",
    owner: "csv-parser",
    detail: "导入任务只记录行数和错误原因，不展示原始 CSV 内容。",
    error: "缺少价格/评论快照文件",
    retryable: true,
  },
  {
    id: "job-ai-cat-01",
    projectId: "cat-fountain-304",
    type: "ai-report",
    name: "自动选品报告生成",
    status: "success",
    startedAt: "04-27 10:08",
    duration: "3.4s",
    owner: "report-worker",
    detail: "已生成市场需求、竞争门槛、风险提示和利润估算。",
    error: "",
    retryable: false,
  },
  {
    id: "job-export-camp-01",
    projectId: "camping-lantern",
    type: "export",
    name: "Markdown 报告导出",
    status: "success",
    startedAt: "04-26 16:18",
    duration: "0.4s",
    owner: "export-worker",
    detail: "导出文件仅包含报告摘要和指标口径。",
    error: "",
    retryable: false,
  },
  {
    id: "job-brand-camp-01",
    projectId: "camping-lantern",
    type: "sync",
    name: "Brand Analytics 授权检查",
    status: "failed",
    startedAt: "04-20 09:00",
    duration: "2.1s",
    owner: "auth-checker",
    detail: "授权失败时暂停自动结论，避免低置信度结果被误用。",
    error: "权限待授权",
    retryable: true,
  },
];

const memberRoleLabels = {
  admin: "管理员",
  analyst: "分析师",
  viewer: "只读成员",
  billing: "财务",
};

const memberStatusLabels = {
  active: "已加入",
  invited: "已邀请",
};

let workspaceMembers = [
  {
    id: "member-admin",
    name: "许秋芬",
    email: "owner@example.com",
    role: "admin",
    status: "active",
    joinedAt: "2026-04-21",
    lastActive: "今日 10:20",
  },
  {
    id: "member-analyst",
    name: "产品分析师",
    email: "analyst@example.com",
    role: "analyst",
    status: "active",
    joinedAt: "2026-04-22",
    lastActive: "今日 09:41",
  },
  {
    id: "member-viewer",
    name: "老板只读",
    email: "viewer@example.com",
    role: "viewer",
    status: "active",
    joinedAt: "2026-04-23",
    lastActive: "昨天 18:10",
  },
];

const STORAGE_KEY = "amazon-visual-analytics-demo:v1";
const defaultProjectsSnapshot = cloneJson(projects);
const defaultAdminJobsSnapshot = cloneJson(adminJobs);
const defaultWorkspaceMembersSnapshot = cloneJson(workspaceMembers);
const persistedSnapshot = readPersistedSnapshot();

if (persistedSnapshot) {
  restorePersistedCollections(persistedSnapshot);
}

normalizeProjectCollections();

function createEmptyCsvImportState() {
  return {
    fileName: "",
    headers: [],
    rows: [],
    mapping: {},
    result: null,
  };
}

const persistedUiState = persistedSnapshot?.state || {};
const initialProject = projects.find((project) => project.id === persistedUiState.currentProjectId) || projects[0];
const initialJob = adminJobs.find((job) => job.id === persistedUiState.selectedJobId) || adminJobs.find((job) => job.status === "failed") || adminJobs[0];
const DEFAULT_API_MOCK_BASE_URL = window.AMAZON_LENS_API_BASE_URL || "http://127.0.0.1:4177";
const MAX_API_MOCK_HISTORY = 6;

const state = {
  currentProjectId: initialProject.id,
  marketplace: persistedUiState.marketplace || initialProject.marketplace,
  period: persistedUiState.period || initialProject.defaultPeriod,
  keyword: persistedUiState.keyword || "all",
  brand: persistedUiState.brand || "all",
  price: persistedUiState.price || "all",
  currentView: persistedUiState.currentView || "dashboard",
  lastUpdated: parsePersistedDate(persistedUiState.lastUpdated, initialProject.lastUpdated),
  autoReportGenerated: Boolean(persistedUiState.autoReportGenerated),
  normalReportGenerated: Boolean(persistedUiState.normalReportGenerated),
  normalReportGeneratedAt: persistedUiState.normalReportGeneratedAt ? parsePersistedDate(persistedUiState.normalReportGeneratedAt, null) : null,
  selectedReportId: persistedUiState.selectedReportId || "",
  selectedCompetitorAsin: "",
  selectedJobId: initialJob?.id || "",
  jobStatusFilter: persistedUiState.jobStatusFilter || "all",
  jobTypeFilter: persistedUiState.jobTypeFilter || "all",
  selectedAlertId: persistedUiState.selectedAlertId || "",
  alertStatusFilter: persistedUiState.alertStatusFilter || "open",
  alertTypeFilter: persistedUiState.alertTypeFilter || "all",
  subscriptionPlan: subscriptionPlans[persistedUiState.subscriptionPlan] ? persistedUiState.subscriptionPlan : "growth",
  billingStatus: persistedUiState.billingStatus || "正常",
  currentRole: roleDefinitions[persistedUiState.currentRole] ? persistedUiState.currentRole : "admin",
  apiMockEndpoint: persistedUiState.apiMockEndpoint || "projects",
  apiMockBaseUrl: persistedUiState.apiMockBaseUrl || DEFAULT_API_MOCK_BASE_URL,
  apiMockHistory: [],
  stateDemo: persistedUiState.stateDemo || "empty",
  compareProjectIds: normalizePersistedCompareIds(persistedUiState.compareProjectIds),
  csvImport: createEmptyCsvImportState(),
  persistenceSavedAt: persistedSnapshot?.savedAt || "",
};

normalizeStateForProject();

const elements = {
  roleSwitcher: document.querySelector("#roleSwitcher"),
  projectSwitcher: document.querySelector("#projectSwitcher"),
  projectCountSummary: document.querySelector("#projectCountSummary"),
  projectList: document.querySelector("#projectList"),
  createProjectForm: document.querySelector("#createProjectForm"),
  projectNameInput: document.querySelector("#projectNameInput"),
  projectMarketplaceInput: document.querySelector("#projectMarketplaceInput"),
  projectCategoryInput: document.querySelector("#projectCategoryInput"),
  projectKeywordsInput: document.querySelector("#projectKeywordsInput"),
  projectAsinsInput: document.querySelector("#projectAsinsInput"),
  createProjectError: document.querySelector("#createProjectError"),
  editProjectForm: document.querySelector("#editProjectForm"),
  editProjectNameInput: document.querySelector("#editProjectNameInput"),
  editProjectCategoryInput: document.querySelector("#editProjectCategoryInput"),
  editProjectSubtitleInput: document.querySelector("#editProjectSubtitleInput"),
  editProjectStatusInput: document.querySelector("#editProjectStatusInput"),
  editProjectError: document.querySelector("#editProjectError"),
  csvFileInput: document.querySelector("#csvFileInput"),
  downloadCsvTemplateButton: document.querySelector("#downloadCsvTemplateButton"),
  loadSampleCsvButton: document.querySelector("#loadSampleCsvButton"),
  previewCsvButton: document.querySelector("#previewCsvButton"),
  confirmImportButton: document.querySelector("#confirmImportButton"),
  csvMappingTable: document.querySelector("#csvMappingTable"),
  csvImportStatus: document.querySelector("#csvImportStatus"),
  csvImportResult: document.querySelector("#csvImportResult"),
  metricGlossary: document.querySelector("#metricGlossary"),
  pageTitle: document.querySelector("#pageTitle"),
  pageSubtitle: document.querySelector("#pageSubtitle"),
  sideProjectName: document.querySelector("#sideProjectName"),
  sideProjectMeta: document.querySelector("#sideProjectMeta"),
  sideProjectStatus: document.querySelector("#sideProjectStatus"),
  sideSourceCount: document.querySelector("#sideSourceCount"),
  sideRefreshRate: document.querySelector("#sideRefreshRate"),
  noticeText: document.querySelector("#noticeText"),
  marketplaceFilter: document.querySelector("#marketplaceFilter"),
  periodFilter: document.querySelector("#periodFilter"),
  keywordFilter: document.querySelector("#keywordFilter"),
  brandFilter: document.querySelector("#brandFilter"),
  priceFilter: document.querySelector("#priceFilter"),
  activeFilterSummary: document.querySelector("#activeFilterSummary"),
  resetFiltersButton: document.querySelector("#resetFiltersButton"),
  savedViewSummary: document.querySelector("#savedViewSummary"),
  savedViewList: document.querySelector("#savedViewList"),
  metricGrid: document.querySelector("#metricGrid"),
  metricToggleList: document.querySelector("#metricToggleList"),
  saveDashboardLayoutButton: document.querySelector("#saveDashboardLayoutButton"),
  resetDashboardLayoutButton: document.querySelector("#resetDashboardLayoutButton"),
  sourceStrip: document.querySelector("#sourceStrip"),
  sourceCards: document.querySelector("#sourceCards"),
  mappingList: document.querySelector("#mappingList"),
  syncLog: document.querySelector("#syncLog"),
  apiMockStatus: document.querySelector("#apiMockStatus"),
  apiMockEndpointSelect: document.querySelector("#apiMockEndpointSelect"),
  apiMockBaseUrlInput: document.querySelector("#apiMockBaseUrlInput"),
  apiMockSourceStatus: document.querySelector("#apiMockSourceStatus"),
  apiMockDescription: document.querySelector("#apiMockDescription"),
  refreshApiMockButton: document.querySelector("#refreshApiMockButton"),
  copyApiCurlButton: document.querySelector("#copyApiCurlButton"),
  downloadOpenApiButton: document.querySelector("#downloadOpenApiButton"),
  downloadOpenApiYamlButton: document.querySelector("#downloadOpenApiYamlButton"),
  downloadPostmanCollectionButton: document.querySelector("#downloadPostmanCollectionButton"),
  downloadPostmanEnvironmentButton: document.querySelector("#downloadPostmanEnvironmentButton"),
  clearApiMockHistoryButton: document.querySelector("#clearApiMockHistoryButton"),
  apiMockModelList: document.querySelector("#apiMockModelList"),
  apiMockCurlPreview: document.querySelector("#apiMockCurlPreview"),
  apiMockResponse: document.querySelector("#apiMockResponse"),
  apiMockHistorySummary: document.querySelector("#apiMockHistorySummary"),
  apiMockHistoryList: document.querySelector("#apiMockHistoryList"),
  apiContractSummary: document.querySelector("#apiContractSummary"),
  apiContractRequest: document.querySelector("#apiContractRequest"),
  apiContractResponse: document.querySelector("#apiContractResponse"),
  apiContractErrors: document.querySelector("#apiContractErrors"),
  jobSummaryGrid: document.querySelector("#jobSummaryGrid"),
  jobStatusFilter: document.querySelector("#jobStatusFilter"),
  jobTypeFilter: document.querySelector("#jobTypeFilter"),
  adminJobTable: document.querySelector("#adminJobTable"),
  jobDetailStatus: document.querySelector("#jobDetailStatus"),
  jobDetailPanel: document.querySelector("#jobDetailPanel"),
  retrySelectedJobButton: document.querySelector("#retrySelectedJobButton"),
  alertCenterSummary: document.querySelector("#alertCenterSummary"),
  alertStatusFilter: document.querySelector("#alertStatusFilter"),
  alertTypeFilter: document.querySelector("#alertTypeFilter"),
  alertEventList: document.querySelector("#alertEventList"),
  alertDetailStatus: document.querySelector("#alertDetailStatus"),
  alertDetailPanel: document.querySelector("#alertDetailPanel"),
  ackAlertButton: document.querySelector("#ackAlertButton"),
  ignoreAlertButton: document.querySelector("#ignoreAlertButton"),
  resetAlertButton: document.querySelector("#resetAlertButton"),
  memberSummaryGrid: document.querySelector("#memberSummaryGrid"),
  memberListSummary: document.querySelector("#memberListSummary"),
  memberList: document.querySelector("#memberList"),
  inviteMemberForm: document.querySelector("#inviteMemberForm"),
  memberNameInput: document.querySelector("#memberNameInput"),
  memberEmailInput: document.querySelector("#memberEmailInput"),
  memberRoleInput: document.querySelector("#memberRoleInput"),
  memberInviteError: document.querySelector("#memberInviteError"),
  memberSeatStatus: document.querySelector("#memberSeatStatus"),
  memberSeatHint: document.querySelector("#memberSeatHint"),
  billingPlanName: document.querySelector("#billingPlanName"),
  billingPlanDescription: document.querySelector("#billingPlanDescription"),
  billingStatus: document.querySelector("#billingStatus"),
  billingRenewal: document.querySelector("#billingRenewal"),
  upgradePlanButton: document.querySelector("#upgradePlanButton"),
  restorePlanButton: document.querySelector("#restorePlanButton"),
  usageSummaryGrid: document.querySelector("#usageSummaryGrid"),
  usageCycleLabel: document.querySelector("#usageCycleLabel"),
  usageMeterList: document.querySelector("#usageMeterList"),
  exportCapabilitySummary: document.querySelector("#exportCapabilitySummary"),
  exportCapabilityList: document.querySelector("#exportCapabilityList"),
  billingRiskSummary: document.querySelector("#billingRiskSummary"),
  billingRiskList: document.querySelector("#billingRiskList"),
  trendChart: document.querySelector("#trendChart"),
  deepTrendChart: document.querySelector("#deepTrendChart"),
  priceBars: document.querySelector("#priceBars"),
  reviewBars: document.querySelector("#reviewBars"),
  alertList: document.querySelector("#alertList"),
  trendInsights: document.querySelector("#trendInsights"),
  competitorTable: document.querySelector("#competitorTable"),
  competitorDetailStatus: document.querySelector("#competitorDetailStatus"),
  competitorDetailPanel: document.querySelector("#competitorDetailPanel"),
  focusSelectedCompetitorButton: document.querySelector("#focusSelectedCompetitorButton"),
  reportPreview: document.querySelector("#reportPreview"),
  reportStatus: document.querySelector("#reportStatus"),
  reportHistorySummary: document.querySelector("#reportHistorySummary"),
  reportHistoryDetail: document.querySelector("#reportHistoryDetail"),
  reportHistoryList: document.querySelector("#reportHistoryList"),
  commentSummary: document.querySelector("#commentSummary"),
  commentForm: document.querySelector("#commentForm"),
  commentAuthorInput: document.querySelector("#commentAuthorInput"),
  commentTargetSelect: document.querySelector("#commentTargetSelect"),
  commentTextInput: document.querySelector("#commentTextInput"),
  commentError: document.querySelector("#commentError"),
  commentList: document.querySelector("#commentList"),
  reportTemplateSelect: document.querySelector("#reportTemplateSelect"),
  reportDepthSelect: document.querySelector("#reportDepthSelect"),
  includeProfitCheck: document.querySelector("#includeProfitCheck"),
  generateAutoReportButton: document.querySelector("#generateAutoReportButton"),
  downloadAutoReportButton: document.querySelector("#downloadAutoReportButton"),
  reportStepper: document.querySelector("#reportStepper"),
  autoReportRiskList: document.querySelector("#autoReportRiskList"),
  autoReportQualityScore: document.querySelector("#autoReportQualityScore"),
  autoReportQualityList: document.querySelector("#autoReportQualityList"),
  autoReportOutput: document.querySelector("#autoReportOutput"),
  autoReportStatus: document.querySelector("#autoReportStatus"),
  autoReportConfidence: document.querySelector("#autoReportConfidence"),
  compareProjectList: document.querySelector("#compareProjectList"),
  runCompareButton: document.querySelector("#runCompareButton"),
  compareSummary: document.querySelector("#compareSummary"),
  compareTable: document.querySelector("#compareTable"),
  compareInsights: document.querySelector("#compareInsights"),
  lastUpdated: document.querySelector("#lastUpdated"),
  snapshotSummary: document.querySelector("#snapshotSummary"),
  settingRefreshRate: document.querySelector("#settingRefreshRate"),
  settingNextSync: document.querySelector("#settingNextSync"),
  settingRetention: document.querySelector("#settingRetention"),
  settingFailurePolicy: document.querySelector("#settingFailurePolicy"),
  settingScheduleStatus: document.querySelector("#settingScheduleStatus"),
  settingsRefreshInput: document.querySelector("#settingsRefreshInput"),
  settingsRetentionInput: document.querySelector("#settingsRetentionInput"),
  settingsFailurePolicyInput: document.querySelector("#settingsFailurePolicyInput"),
  priceThresholdInput: document.querySelector("#priceThresholdInput"),
  ratingThresholdInput: document.querySelector("#ratingThresholdInput"),
  reviewThresholdInput: document.querySelector("#reviewThresholdInput"),
  keywordHeatThresholdInput: document.querySelector("#keywordHeatThresholdInput"),
  alertRuleLogicInput: document.querySelector("#alertRuleLogicInput"),
  alertRulePreview: document.querySelector("#alertRulePreview"),
  settingsError: document.querySelector("#settingsError"),
  saveSettingsButton: document.querySelector("#saveSettingsButton"),
  settingsSaveStatus: document.querySelector("#settingsSaveStatus"),
  stateDemoPanel: document.querySelector("#stateDemoPanel"),
  showEmptyStateButton: document.querySelector("#showEmptyStateButton"),
  showErrorStateButton: document.querySelector("#showErrorStateButton"),
  showPermissionStateButton: document.querySelector("#showPermissionStateButton"),
  persistenceStatus: document.querySelector("#persistenceStatus"),
  persistenceSummary: document.querySelector("#persistenceSummary"),
  resetDemoDataButton: document.querySelector("#resetDemoDataButton"),
  runScheduledSyncButton: document.querySelector("#runScheduledSyncButton"),
  currentRoleBadge: document.querySelector("#currentRoleBadge"),
  permissionScopeNote: document.querySelector("#permissionScopeNote"),
  permissionMatrix: document.querySelector("#permissionMatrix"),
  refreshButton: document.querySelector("#refreshButton"),
  saveViewButton: document.querySelector("#saveViewButton"),
  exportButton: document.querySelector("#exportButton"),
  generateReportButton: document.querySelector("#generateReportButton"),
  downloadReportButton: document.querySelector("#downloadReportButton"),
  downloadPptButton: document.querySelector("#downloadPptButton"),
  apiKeyInput: document.querySelector("#apiKeyInput"),
  webhookUrlInput: document.querySelector("#webhookUrlInput"),
  webhookReportEventInput: document.querySelector("#webhookReportEventInput"),
  webhookAlertEventInput: document.querySelector("#webhookAlertEventInput"),
  integrationError: document.querySelector("#integrationError"),
  integrationStatus: document.querySelector("#integrationStatus"),
  integrationLastPush: document.querySelector("#integrationLastPush"),
  generateApiKeyButton: document.querySelector("#generateApiKeyButton"),
  saveIntegrationButton: document.querySelector("#saveIntegrationButton"),
  pushLatestReportButton: document.querySelector("#pushLatestReportButton"),
  integrationPayloadPreview: document.querySelector("#integrationPayloadPreview"),
  markTopButton: document.querySelector("#markTopButton"),
  testConnectionButton: document.querySelector("#testConnectionButton"),
  uploadCsvButton: document.querySelector("#uploadCsvButton"),
  toast: document.querySelector("#toast"),
};

function makeCompetitor(brand, asin, keyword, price, rating, reviews, sales, revenue, trend, launchAge, video, fulfillment, focus) {
  return {
    brand,
    asin,
    keyword,
    price,
    rating,
    reviews,
    sales,
    revenue,
    trend,
    launchAge,
    video,
    fulfillment,
    focus,
  };
}

function makePendingSource(id, name, type, coverage) {
  return {
    id,
    name,
    type,
    status: "warning",
    lastSync: "待接入",
    coverage,
    records: "0",
    latency: "未同步",
  };
}

function makeEmptyProject({ name, marketplace, category, keywordLabels, asinLabels }) {
  const now = new Date();
  const primaryKeyword = keywordLabels[0] || name;
  const keywords = keywordLabels.map((label, index) => {
    const searchVolume = Math.max(1200, 18000 - index * 3200);
    const listings = Math.max(120, 900 + index * 180);
    return {
      value: normalizeKeywordValue(label, index),
      label,
      searchVolume,
      listings,
      avgMonthlySales: Math.max(120, 900 - index * 120),
    };
  });

  return {
    id: `project-${Date.now()}`,
    name,
    shortName: name.length > 6 ? name.slice(0, 6) : name,
    category,
    marketplace,
    status: "待接入数据",
    sampleSize: asinLabels.length,
    refreshRate: "手动更新",
    nextSyncAt: "",
    lastScheduledSyncAt: "",
    scheduleStatus: "手动模式",
    scheduleFrequency: "手动更新",
    retention: "30 天",
    failurePolicy: "无有效数据时不生成确定性结论",
    alertThresholds: { ...defaultAlertThresholds },
    alertRuleLogic: "and",
    dashboardLayout: { visibleMetrics: [...defaultDashboardMetrics] },
    savedViews: [],
    reportHistory: [],
    integration: {
      apiKey: "",
      webhookUrl: "",
      events: ["report.generated", "alert.triggered"],
      status: "未配置",
      lastPush: "尚未推送",
    },
    defaultPeriod: "90",
    defaultKeyword: "all",
    subtitle: `新建项目：围绕 ${primaryKeyword} 接入关键词、ASIN 和竞品数据后生成分析。`,
    lastUpdated: now.toISOString(),
    keywords,
    painPoints: [
      ["用户痛点待识别", "接入评论、差评或竞品数据后，系统再生成具体痛点与解决方案。"],
      ["产品差异化待验证", "先补充 ASIN、价格、评分、评论和销量数据，再判断是否有进入机会。"],
    ],
    profitAssumption: {
      targetPrice: 29.99,
      productCost: 8,
      fbaFee: 5,
      referralRate: 0.15,
    },
    searchDemand: [36, 38, 42, 45, 48, 51, 53, 56, 58, 60, 63, 66],
    categoryRevenue: [28, 30, 32, 34, 37, 39, 42, 45, 47, 49, 51, 54],
    sources: [
      makePendingSource("sp-api", "Amazon SP-API", "官方接口", "订单、价格、Fees、库存快照"),
      makePendingSource("brand-analytics", "Brand Analytics", "关键词接口", "搜索词、点击份额、转化份额"),
      makePendingSource("ads-api", "Amazon Ads API", "广告接口", "CPC、CTR、花费、ACOS"),
      makePendingSource("csv-upload", "手动 CSV 上传", "文件导入", "竞品 ASIN、评分、评论数"),
    ],
    mappings: [
      ["ASIN", "待上传 CSV 或连接 SP-API"],
      ["关键词", "来自新建项目表单"],
      ["价格/评分/评论", "待导入竞品快照"],
    ],
    syncLog: [["待接入", "项目已创建，请上传 CSV 或连接数据源后开始分析。"]],
    competitors: asinLabels.map((asin, index) =>
      makeCompetitor("待识别品牌", asin, keywords[0].value, 0, 0, 0, 0, 0, 0, "待接入", false, "待确认", index === 0)
    ),
  };
}

function normalizeKeywordValue(label, index) {
  const value = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return value || `keyword-${index + 1}`;
}

function parseListInput(value) {
  return value
    .split(/[,，\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getProject() {
  return projects.find((project) => project.id === state.currentProjectId) || projects[0];
}

function getCurrentRole() {
  return roleDefinitions[state.currentRole] || roleDefinitions.admin;
}

function hasPermission(permission) {
  return getCurrentRole().permissions.includes(permission);
}

function requirePermission(permission, actionName) {
  if (hasPermission(permission)) {
    return true;
  }

  showToast(`${getCurrentRole().label}无权限执行：${actionName}`);
  renderPermissionState();
  return false;
}

function renderPermissionState() {
  if (!elements.currentRoleBadge || !elements.permissionMatrix) {
    return;
  }

  const role = getCurrentRole();
  elements.roleSwitcher.value = state.currentRole;
  elements.currentRoleBadge.textContent = role.label;
  elements.permissionScopeNote.textContent = role.note;
  elements.permissionMatrix.innerHTML = Object.entries(permissionLabels)
    .map(([permission, label]) => {
      const allowed = hasPermission(permission);
      return `
        <div class="permission-row ${allowed ? "allowed" : "denied"}">
          <span>${label}</span>
          <strong>${allowed ? "允许" : "禁止"}</strong>
        </div>
      `;
    })
    .join("");
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

function readPersistedSnapshot() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const snapshot = JSON.parse(raw);
    return snapshot?.version === 1 ? snapshot : null;
  } catch (error) {
    console.warn("Unable to read local demo snapshot", error);
    return null;
  }
}

function restorePersistedCollections(snapshot) {
  if (Array.isArray(snapshot.projects) && snapshot.projects.length) {
    projects = snapshot.projects;
  }

  if (Array.isArray(snapshot.adminJobs) && snapshot.adminJobs.length) {
    adminJobs = snapshot.adminJobs;
  }

  if (Array.isArray(snapshot.workspaceMembers) && snapshot.workspaceMembers.length) {
    workspaceMembers = snapshot.workspaceMembers;
  }
}

function normalizeProjectCollections() {
  if (!Array.isArray(projects) || !projects.length) {
    projects = cloneJson(defaultProjectsSnapshot);
  }

  projects.forEach((project) => {
    getProjectSettings(project);
    if (!Array.isArray(project.sources)) {
      project.sources = [];
    }
    if (!Array.isArray(project.mappings)) {
      project.mappings = [];
    }
    if (!Array.isArray(project.syncLog)) {
      project.syncLog = [];
    }
    if (!Array.isArray(project.competitors)) {
      project.competitors = [];
    }
    if (!Array.isArray(project.keywords)) {
      project.keywords = [];
    }
  });

  if (!Array.isArray(adminJobs) || !adminJobs.length) {
    adminJobs = cloneJson(defaultAdminJobsSnapshot);
  }

  if (!Array.isArray(workspaceMembers) || !workspaceMembers.length) {
    workspaceMembers = cloneJson(defaultWorkspaceMembersSnapshot);
  }

  workspaceMembers = workspaceMembers.filter((member) => member && member.email);
  workspaceMembers.forEach((member) => {
    if (!member.id) {
      member.id = `member-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }
    if (!memberRoleLabels[member.role]) {
      member.role = "viewer";
    }
    if (!memberStatusLabels[member.status]) {
      member.status = "active";
    }
  });
}

function parsePersistedDate(value, fallback) {
  const date = value ? new Date(value) : fallback ? new Date(fallback) : null;
  if (!date || Number.isNaN(date.getTime())) {
    return new Date();
  }
  return date;
}

function normalizePersistedCompareIds(ids) {
  const existingIds = new Set(projects.map((project) => project.id));
  const restored = Array.isArray(ids) ? ids.filter((id) => existingIds.has(id)) : [];
  return restored.length ? restored : projects.slice(0, 3).map((project) => project.id);
}

function normalizeStateForProject() {
  const project = getProject();
  getProjectSettings(project);
  const validKeywords = new Set(["all", ...project.keywords.map((keyword) => keyword.value)]);
  const validBrands = new Set(["all", ...project.competitors.map((item) => item.brand)]);
  const validPeriods = new Set(["30", "90", "180"]);
  const validPrices = new Set(["all", "low", "mid", "high"]);
  const validViews = new Set(["projects", "dashboard", "sources", "jobs", "alerts", "trends", "competitors", "compare", "autoReport", "reports", "billing", "members", "settings"]);
  const validAlertStatuses = new Set(["all", "open", "acknowledged", "ignored"]);
  const validAlertTypes = new Set(["all", ...Object.keys(alertTypeLabels)]);

  if (!validKeywords.has(state.keyword)) {
    state.keyword = "all";
  }
  if (!validBrands.has(state.brand)) {
    state.brand = "all";
  }
  if (!validPeriods.has(state.period)) {
    state.period = project.defaultPeriod;
  }
  if (!validPrices.has(state.price)) {
    state.price = "all";
  }
  if (!validViews.has(state.currentView)) {
    state.currentView = "dashboard";
  }
  if (!roleDefinitions[state.currentRole]) {
    state.currentRole = "admin";
  }
  if (!projects.some((item) => item.id === state.currentProjectId)) {
    state.currentProjectId = projects[0].id;
  }
  if (!adminJobs.some((job) => job.id === state.selectedJobId)) {
    state.selectedJobId = adminJobs.find((job) => job.status === "failed")?.id || adminJobs[0]?.id || "";
  }
  if (!project.reportHistory.some((report) => report.id === state.selectedReportId)) {
    state.selectedReportId = project.reportHistory[0]?.id || "";
  }
  if (!validAlertStatuses.has(state.alertStatusFilter)) {
    state.alertStatusFilter = "open";
  }
  if (!validAlertTypes.has(state.alertTypeFilter)) {
    state.alertTypeFilter = "all";
  }
  if (!subscriptionPlans[state.subscriptionPlan]) {
    state.subscriptionPlan = "growth";
  }
  state.compareProjectIds = normalizePersistedCompareIds(state.compareProjectIds);
}

function buildPersistentSnapshot() {
  return {
    version: 1,
    savedAt: new Date().toISOString(),
    projects,
    adminJobs,
    workspaceMembers,
    state: {
      currentProjectId: state.currentProjectId,
      marketplace: state.marketplace,
      period: state.period,
      keyword: state.keyword,
      brand: state.brand,
      price: state.price,
      currentView: state.currentView,
      lastUpdated: state.lastUpdated?.toISOString?.() || new Date().toISOString(),
      autoReportGenerated: state.autoReportGenerated,
      normalReportGenerated: state.normalReportGenerated,
      normalReportGeneratedAt: state.normalReportGeneratedAt?.toISOString?.() || null,
      selectedReportId: state.selectedReportId,
      selectedJobId: state.selectedJobId,
      jobStatusFilter: state.jobStatusFilter,
      jobTypeFilter: state.jobTypeFilter,
      selectedAlertId: state.selectedAlertId,
      alertStatusFilter: state.alertStatusFilter,
      alertTypeFilter: state.alertTypeFilter,
      subscriptionPlan: state.subscriptionPlan,
      billingStatus: state.billingStatus,
      currentRole: state.currentRole,
      apiMockEndpoint: state.apiMockEndpoint,
      apiMockBaseUrl: state.apiMockBaseUrl,
      stateDemo: state.stateDemo,
      compareProjectIds: state.compareProjectIds,
    },
  };
}

function persistDemoState() {
  try {
    const snapshot = buildPersistentSnapshot();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    state.persistenceSavedAt = snapshot.savedAt;
    renderPersistenceStatus();
  } catch (error) {
    if (elements.persistenceStatus) {
      elements.persistenceStatus.textContent = "保存失败";
    }
    if (elements.persistenceSummary) {
      elements.persistenceSummary.textContent = "浏览器本地存储不可用或容量不足。";
    }
  }
}

function clearPersistedDemoState() {
  if (!requirePermission("resetDemo", "重置 Demo 数据")) {
    return;
  }

  if (!window.confirm("确定重置 Demo 数据吗？项目、报告历史、Webhook 配置和任务记录都会恢复到默认样例。")) {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear local demo snapshot", error);
  }

  projects = cloneJson(defaultProjectsSnapshot);
  adminJobs = cloneJson(defaultAdminJobsSnapshot);
  workspaceMembers = cloneJson(defaultWorkspaceMembersSnapshot);
  normalizeProjectCollections();

  const project = projects[0];
  state.currentProjectId = project.id;
  state.marketplace = project.marketplace;
  state.period = project.defaultPeriod;
  state.keyword = "all";
  state.brand = "all";
  state.price = "all";
  state.currentView = "dashboard";
  state.lastUpdated = new Date(project.lastUpdated);
  state.autoReportGenerated = false;
  state.normalReportGenerated = false;
  state.normalReportGeneratedAt = null;
  state.selectedReportId = "";
  state.selectedCompetitorAsin = "";
  state.selectedJobId = adminJobs.find((job) => job.status === "failed")?.id || adminJobs[0]?.id || "";
  state.jobStatusFilter = "all";
  state.jobTypeFilter = "all";
  state.selectedAlertId = "";
  state.alertStatusFilter = "open";
  state.alertTypeFilter = "all";
  state.subscriptionPlan = "growth";
  state.billingStatus = "正常";
  state.currentRole = "admin";
  state.stateDemo = "empty";
  state.compareProjectIds = projects.slice(0, 3).map((item) => item.id);
  state.csvImport = createEmptyCsvImportState();

  renderProjectOptions();
  renderFilterOptions();
  syncControlValues();
  renderCsvImportWorkspace();
  setView("dashboard", { silent: true });
  renderAll();
  showToast("Demo 数据已恢复默认样例");
}

function renderPersistenceStatus() {
  if (!elements.persistenceStatus || !elements.persistenceSummary) {
    return;
  }

  const reportCount = projects.reduce((sum, project) => sum + (project.reportHistory?.length || 0), 0);
  const webhookCount = projects.filter((project) => project.integration?.webhookUrl).length;
  const savedAt = state.persistenceSavedAt ? formatShortTime(new Date(state.persistenceSavedAt)) : "尚未保存";
  elements.persistenceStatus.textContent = `已保存 · ${savedAt}`;
  elements.persistenceSummary.textContent = `${projects.length} 个项目 · ${reportCount} 份历史报告 · ${webhookCount} 个 Webhook · ${adminJobs.length} 条任务`;
}

function getReportTypeLabel(type) {
  return type === "auto" ? "自动选品报告" : "普通分析报告";
}

function getReportStatusLabel(status) {
  const labels = {
    ready: "可查看",
    exported: "已导出",
    failed: "生成失败",
    expired: "文件过期",
  };
  return labels[status] || "可查看";
}

function getReportStatusClass(status) {
  if (status === "failed" || status === "expired") {
    return "risk";
  }
  if (status === "exported") {
    return "good";
  }
  return "medium";
}

function makeReportExportFiles(type, projectShortName, createdAt = formatShortTime(new Date())) {
  const baseName = `${projectShortName}-${type === "auto" ? "selection" : "analysis"}-report`;
  const files = [
    {
      format: "Markdown",
      name: `${baseName}.md`,
      status: "可下载",
      expiresAt: "长期保留",
    },
  ];

  if (type === "normal") {
    files.push({
      format: "PPT Demo",
      name: `${baseName}.html`,
      status: "可重新导出",
      expiresAt: "Demo 会话内",
    });
  }

  return files.map((file) => ({
    ...file,
    createdAt,
  }));
}

function normalizeReportRecord(project, record) {
  if (!record || typeof record !== "object") {
    return null;
  }

  const type = record.type === "auto" ? "auto" : "normal";
  const createdAt = record.createdAt || formatShortTime(new Date());

  return {
    id: record.id || `report-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type,
    title: record.title || `${project.shortName} ${getReportTypeLabel(type)}`,
    summary: record.summary || "历史报告摘要待补充。",
    content: record.content || "",
    filters: {
      marketplace: record.filters?.marketplace || project.marketplace || "US",
      period: record.filters?.period || project.defaultPeriod || "90",
      keyword: record.filters?.keyword || "all",
      brand: record.filters?.brand || "all",
      price: record.filters?.price || "all",
    },
    createdAt,
    status: record.status || "ready",
    generatedBy: record.generatedBy || "Demo 用户",
    sourceReportId: record.sourceReportId || "",
    exportFiles: Array.isArray(record.exportFiles) && record.exportFiles.length
      ? record.exportFiles
      : makeReportExportFiles(type, project.shortName, createdAt),
  };
}

function makeDefaultReportComments(project) {
  return [
    {
      id: `comment-${project.id}-1`,
      author: "运营负责人",
      target: "风险提示",
      body: "自动报告结论可以作为评审输入，但广告预算和样品成本还需要人工复核。",
      createdAt: "04-27 10:30",
    },
  ];
}

function getProjectSettings(project = getProject()) {
  if (!project.alertThresholds) {
    project.alertThresholds = { ...defaultAlertThresholds };
  }
  project.alertThresholds = {
    ...defaultAlertThresholds,
    ...project.alertThresholds,
  };

  if (!Array.isArray(project.savedViews)) {
    project.savedViews = [];
  }

  if (!Array.isArray(project.reportHistory)) {
    project.reportHistory = [];
  }

  project.reportHistory = project.reportHistory.map((record) => normalizeReportRecord(project, record)).filter(Boolean);

  if (!Array.isArray(project.reportComments)) {
    project.reportComments = makeDefaultReportComments(project);
  }

  if (!project.dashboardLayout || !Array.isArray(project.dashboardLayout.visibleMetrics)) {
    project.dashboardLayout = { visibleMetrics: [...defaultDashboardMetrics] };
  }

  if (!project.alertRuleLogic) {
    project.alertRuleLogic = "and";
  }

  if (!project.integration) {
    project.integration = {
      apiKey: "",
      webhookUrl: "",
      events: ["report.generated", "alert.triggered"],
      status: "未配置",
      lastPush: "尚未推送",
    };
  }

  if (!Array.isArray(project.integration.events)) {
    project.integration.events = ["report.generated", "alert.triggered"];
  }

  if (!project.alertActions || typeof project.alertActions !== "object" || Array.isArray(project.alertActions)) {
    project.alertActions = {};
  }

  ensureProjectSchedule(project);

  return project.alertThresholds;
}

function calculateNextSyncAt(refreshRate, from = new Date()) {
  if (!refreshRate || refreshRate === "手动更新") {
    return null;
  }

  const timeMatch = refreshRate.match(/(\d{2}):(\d{2})/);
  if (!timeMatch) {
    return null;
  }

  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  const base = new Date(from);
  const next = new Date(base);
  next.setHours(hour, minute, 0, 0);

  if (refreshRate.startsWith("每日")) {
    if (next <= base) {
      next.setDate(next.getDate() + 1);
    }
    return next;
  }

  if (refreshRate.startsWith("每周一")) {
    const currentDay = base.getDay();
    let daysUntilMonday = (1 - currentDay + 7) % 7;
    if (daysUntilMonday === 0 && next <= base) {
      daysUntilMonday = 7;
    }
    next.setDate(base.getDate() + daysUntilMonday);
    return next;
  }

  return null;
}

function parseValidDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function ensureProjectSchedule(project) {
  if (!project.refreshRate) {
    project.refreshRate = "手动更新";
  }

  const calculatedNext = calculateNextSyncAt(project.refreshRate);
  const storedNext = parseValidDate(project.nextSyncAt);

  if (!calculatedNext) {
    project.nextSyncAt = "";
    project.scheduleStatus = "手动模式";
    project.scheduleFrequency = project.refreshRate;
    return;
  }

  if (project.scheduleFrequency !== project.refreshRate || !storedNext || storedNext <= new Date()) {
    project.nextSyncAt = calculatedNext.toISOString();
  }
  project.scheduleFrequency = project.refreshRate;

  if (!project.scheduleStatus || project.scheduleStatus === "手动模式") {
    project.scheduleStatus = "已计划";
  }
}

function getProjectScheduleMeta(project) {
  ensureProjectSchedule(project);
  const connected = getConnectedSources(project);
  const nextDate = parseValidDate(project.nextSyncAt);
  const lastScheduledDate = parseValidDate(project.lastScheduledSyncAt);

  if (!nextDate) {
    return {
      nextLabel: "未计划自动同步",
      statusLabel: lastScheduledDate
        ? `手动模式 · 上次模拟同步 ${formatShortTime(lastScheduledDate)}`
        : "手动模式：点击顶部刷新或手动导入数据。",
      actionLabel: "立即刷新数据",
    };
  }

  return {
    nextLabel: `下次同步：${formatShortTime(nextDate)}`,
    statusLabel:
      connected > 0
        ? `${project.refreshRate} 自动同步 · 数据源 ${connected}/${project.sources.length} · ${
            lastScheduledDate ? `上次模拟 ${formatShortTime(lastScheduledDate)}` : "等待首次执行"
          }`
        : `${project.refreshRate} 已计划，但暂无已连接数据源。`,
    actionLabel: "模拟计划同步",
  };
}

function formatNumber(value) {
  return numberFormatter.format(Math.round(value || 0));
}

function formatCurrency(value) {
  const currency = marketplaceCurrency[state.marketplace] || "USD";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function formatProjectCurrency(project, value) {
  const currency = marketplaceCurrency[project.marketplace] || "USD";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function getMultiplier() {
  return (marketplaceMultiplier[state.marketplace] || 1) * (periodMultiplier[state.period] || 1);
}

function getStatusLabel(status) {
  const labels = {
    connected: "已连接",
    warning: "需处理",
    paused: "已暂停",
  };
  return labels[status] || "未知";
}

function getConnectedSources(project) {
  return project.sources.filter((source) => source.status === "connected").length;
}

function getFilteredCompetitors() {
  const project = getProject();
  return project.competitors.filter((item) => {
    const matchKeyword = state.keyword === "all" || item.keyword === state.keyword;
    const matchBrand = state.brand === "all" || item.brand === state.brand;
    const matchPrice =
      state.price === "all" ||
      (state.price === "low" && item.price < 30) ||
      (state.price === "mid" && item.price >= 30 && item.price <= 50) ||
      (state.price === "high" && item.price > 50);

    return matchKeyword && matchBrand && matchPrice;
  });
}

function getMarketStats(items) {
  const multiplier = getMultiplier();
  const totalSales = items.reduce((sum, item) => sum + item.sales * multiplier, 0);
  const totalRevenue = items.reduce((sum, item) => sum + item.revenue * multiplier, 0);
  const avgPrice = items.length ? items.reduce((sum, item) => sum + item.price, 0) / items.length : 0;
  const avgRating = items.length ? items.reduce((sum, item) => sum + item.rating, 0) / items.length : 0;
  const avgReviews = items.length ? items.reduce((sum, item) => sum + item.reviews, 0) / items.length : 0;
  const topBrand = [...items].sort((a, b) => b.revenue - a.revenue)[0];
  const topShare = topBrand && totalRevenue ? ((topBrand.revenue * multiplier) / totalRevenue) * 100 : 0;
  const videoShare = items.length ? (items.filter((item) => item.video).length / items.length) * 100 : 0;

  return {
    totalSales,
    totalRevenue,
    avgPrice,
    avgRating,
    avgReviews,
    topBrand,
    topShare,
    videoShare,
  };
}

function clampScore(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function getProjectCompareModel(project) {
  getProjectSettings(project);
  const items = project.competitors;
  const totalRevenue = items.reduce((sum, item) => sum + item.revenue, 0);
  const totalSales = items.reduce((sum, item) => sum + item.sales, 0);
  const avgPrice = items.length ? items.reduce((sum, item) => sum + item.price, 0) / items.length : 0;
  const avgRating = items.length ? items.reduce((sum, item) => sum + item.rating, 0) / items.length : 0;
  const avgReviews = items.length ? items.reduce((sum, item) => sum + item.reviews, 0) / items.length : 0;
  const topItem = [...items].sort((a, b) => b.revenue - a.revenue)[0];
  const topShare = topItem && totalRevenue ? (topItem.revenue / totalRevenue) * 100 : 0;
  const keywordSearch = project.keywords.reduce((sum, keyword) => sum + keyword.searchVolume, 0);
  const competition = project.keywords.length
    ? project.keywords.reduce((sum, keyword) => sum + (keyword.listings ? keyword.searchVolume / keyword.listings / 30 : 0), 0) / project.keywords.length
    : 0;
  const profit = getProfitSummary(project);
  const connected = getConnectedSources(project);
  const sourceConfidence = project.sources.length ? (connected / project.sources.length) * 100 : 0;
  const demandScore = clampScore((keywordSearch / 180000) * 100);
  const competitionScore = clampScore(100 - Math.max(0, topShare - 25) * 1.4 - Math.min(avgReviews / 250, 34));
  const profitScore = clampScore(profit.margin * 260);
  const confidenceScore = clampScore(sourceConfidence);
  const riskScore = clampScore(100 - (competitionScore * 0.5 + confidenceScore * 0.3 + profitScore * 0.2));
  const overall = clampScore(demandScore * 0.28 + competitionScore * 0.24 + profitScore * 0.22 + confidenceScore * 0.16 + (100 - riskScore) * 0.1);
  const decision = overall >= 76 ? "优先推进" : overall >= 62 ? "进入验证" : "暂缓观察";

  return {
    project,
    items,
    totalRevenue,
    totalSales,
    avgPrice,
    avgRating,
    avgReviews,
    topShare,
    keywordSearch,
    competition,
    profit,
    sourceConfidence,
    demandScore,
    competitionScore,
    profitScore,
    confidenceScore,
    riskScore,
    overall,
    decision,
  };
}

function getKeywordSummary(project) {
  const rows = project.keywords.map((keyword) => ({
    ...keyword,
    competition: keyword.listings ? keyword.searchVolume / keyword.listings / 30 : 0,
  }));
  const totalSearch = rows.reduce((sum, keyword) => sum + keyword.searchVolume, 0);
  const avgCompetition = rows.length ? rows.reduce((sum, keyword) => sum + keyword.competition, 0) / rows.length : 0;
  const topKeyword = [...rows].sort((a, b) => b.searchVolume - a.searchVolume)[0];
  const demandLevel = totalSearch >= 180000 ? "高需求" : totalSearch >= 90000 ? "中高需求" : "小众需求";
  const competitionLevel = avgCompetition >= 1.2 ? "需求强于供给" : avgCompetition >= 0.5 ? "竞争适中" : "竞争偏激烈";

  return {
    rows,
    totalSearch,
    avgCompetition,
    topKeyword,
    demandLevel,
    competitionLevel,
  };
}

function getSeasonalitySummary(project) {
  const values = project.searchDemand;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
  const peakIndex = values.indexOf(max);
  const lowIndex = values.indexOf(min);
  const seasonality = avg ? (max - min) / avg : 0;

  return {
    peakMonth: months[peakIndex],
    lowMonth: months[lowIndex],
    seasonality,
    label: seasonality >= 0.55 ? "季节性明显" : seasonality >= 0.28 ? "有一定季节性" : "季节性不明显",
  };
}

function getSellerSummary(items) {
  const totalSales = items.reduce((sum, item) => sum + item.sales, 0);
  const groups = {};
  items.forEach((item) => {
    if (!groups[item.fulfillment]) {
      groups[item.fulfillment] = { count: 0, sales: 0 };
    }
    groups[item.fulfillment].count += 1;
    groups[item.fulfillment].sales += item.sales;
  });

  return Object.entries(groups)
    .map(([name, value]) => ({
      name,
      count: value.count,
      countShare: items.length ? (value.count / items.length) * 100 : 0,
      salesShare: totalSales ? (value.sales / totalSales) * 100 : 0,
    }))
    .sort((a, b) => b.salesShare - a.salesShare);
}

function getPriceSummary(items) {
  const distribution = getDistribution(items, "price");
  const dominantBand = [...distribution].sort((a, b) => b.count - a.count)[0];
  const avgPrice = items.length ? items.reduce((sum, item) => sum + item.price, 0) / items.length : 0;
  const minPrice = items.length ? Math.min(...items.map((item) => item.price)) : 0;
  const maxPrice = items.length ? Math.max(...items.map((item) => item.price)) : 0;

  return {
    distribution,
    dominantBand,
    avgPrice,
    minPrice,
    maxPrice,
  };
}

function getProfitSummary(project) {
  const assumption = project.profitAssumption;
  const referralFee = assumption.targetPrice * assumption.referralRate;
  const grossProfit = assumption.targetPrice - assumption.productCost - assumption.fbaFee - referralFee;
  const margin = assumption.targetPrice ? grossProfit / assumption.targetPrice : 0;

  return {
    ...assumption,
    referralFee,
    grossProfit,
    margin,
  };
}

function getAutoReportModel() {
  const project = getProject();
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const keyword = getKeywordSummary(project);
  const seasonality = getSeasonalitySummary(project);
  const sellers = getSellerSummary(items);
  const price = getPriceSummary(items);
  const profit = getProfitSummary(project);
  const newItems = items.filter((item) => item.launchAge.includes("2026") || item.reviews < 100);
  const newRatio = items.length ? (newItems.length / items.length) * 100 : 0;
  const maxSalesItem = [...items].sort((a, b) => b.sales - a.sales)[0];
  const minSalesItem = [...items].sort((a, b) => a.sales - b.sales)[0];
  const connectedSources = getConnectedSources(project);
  const sourceConfidence = project.sources.length ? (connectedSources / project.sources.length) * 100 : 0;
  const demandScore = keyword.totalSearch >= 180000 ? 25 : keyword.totalSearch >= 90000 ? 18 : 11;
  const entryScore = newRatio >= 25 ? 16 : newRatio >= 12 ? 10 : 5;
  const concentrationScore = stats.topShare <= 45 ? 18 : stats.topShare <= 60 ? 11 : 5;
  const profitScore = profit.margin >= 0.25 ? 24 : profit.margin >= 0.15 ? 15 : 8;
  const sourceScore = sourceConfidence >= 90 ? 12 : sourceConfidence >= 70 ? 8 : 4;
  const score = Math.max(0, Math.min(100, Math.round(demandScore + entryScore + concentrationScore + profitScore + sourceScore)));
  const decision = score >= 78 ? "建议进入" : score >= 62 ? "谨慎进入" : "暂缓进入";
  const decisionClass = score >= 78 ? "" : score >= 62 ? "warning" : "risk";

  return {
    project,
    items,
    stats,
    keyword,
    seasonality,
    sellers,
    price,
    profit,
    newItems,
    newRatio,
    maxSalesItem,
    minSalesItem,
    sourceConfidence,
    score,
    decision,
    decisionClass,
  };
}

function getCompetitorInsight(item, stats) {
  const priceDelta = stats.avgPrice ? ((item.price - stats.avgPrice) / stats.avgPrice) * 100 : 0;
  const risk = item.reviews > 2000 ? "评论壁垒较高" : item.rating >= 4.6 ? "口碑门槛较高" : "仍有切入空间";
  const opportunity = item.trend >= 10 ? "增长快，适合拆解内容和广告节奏" : item.rating < 4.3 ? "评分偏低，可从质量痛点切入" : "可作为价格和卖点对标样本";
  const action =
    priceDelta > 15
      ? "优先研究其高价支撑点，判断是否来自材质、套装、视频或品牌背书。"
      : priceDelta < -15
        ? "关注其低价策略是否压缩利润，避免直接陷入价格战。"
        : "以其价格带作为基准，重点寻找功能组合和视觉内容差异。";

  return {
    risk,
    opportunity,
    action,
  };
}

function getAutoReportRisks(model) {
  if (!model.items.length) {
    return [
      {
        tone: "risk",
        title: "筛选无有效样本",
        body: "当前筛选条件没有命中竞品，报告只能作为结构示例，不能用于进入决策。",
      },
    ];
  }

  const risks = [];

  if (model.sourceConfidence < 100) {
    risks.push({
      tone: "warning",
      title: "数据源未完全连接",
      body: `当前数据置信度为 ${model.sourceConfidence.toFixed(0)}%，建议先补齐接口或上传文件后再做最终决策。`,
    });
  }

  if (model.stats.topShare >= 55) {
    risks.push({
      tone: "risk",
      title: "头部品牌集中",
      body: `头部销售额份额约 ${model.stats.topShare.toFixed(1)}%，新品不宜直接正面打头部词。`,
    });
  }

  if (model.stats.avgReviews >= 1500) {
    risks.push({
      tone: "warning",
      title: "评论门槛偏高",
      body: `样本平均评论数约 ${formatNumber(model.stats.avgReviews)}，需要准备评论增长和内容转化方案。`,
    });
  }

  if (model.profit.margin < 0.2) {
    risks.push({
      tone: "risk",
      title: "利润缓冲不足",
      body: `基础毛利率约 ${(model.profit.margin * 100).toFixed(1)}%，未计入广告和货损，商业化前要重新核价。`,
    });
  }

  if (model.seasonality.seasonality > 0.45) {
    risks.push({
      tone: "warning",
      title: "季节波动明显",
      body: "需求峰谷差较大，备货、广告和内容测试需要提前 1-2 个月启动。",
    });
  }

  if (model.newRatio < 10) {
    risks.push({
      tone: "warning",
      title: "新品进入窗口偏窄",
      body: `新品样本占比约 ${model.newRatio.toFixed(1)}%，需要更强差异化卖点或更充足启动预算。`,
    });
  }

  if (!risks.length) {
    risks.push({
      tone: "safe",
      title: "暂未发现高风险项",
      body: "当前筛选下需求、竞争和利润口径相对均衡，可进入下一轮供应商与广告验证。",
    });
  }

  return risks;
}

function renderAutoReportRisks(model, generated = false) {
  const risks = generated
    ? getAutoReportRisks(model)
    : [
        {
          tone: "warning",
          title: "等待生成报告",
          body: "生成后会自动检查数据源、头部集中度、评论门槛、利润和季节性风险。",
        },
      ];

  elements.autoReportRiskList.innerHTML = risks
    .map(
      (risk) => `
        <li class="risk-item ${risk.tone}">
          <strong>${risk.title}</strong>
          <span>${risk.body}</span>
        </li>
      `
    )
    .join("");
}

function getAutoReportQualityChecks(model) {
  if (!model) {
    return {
      score: 0,
      checks: [
        {
          tone: "warning",
          title: "等待质量检查",
          body: "生成报告后会检查需求、竞品、价格评论、利润、痛点方案和数据源完整度。",
        },
      ],
    };
  }

  const checks = [
    {
      tone: model.keyword.totalSearch > 0 ? "safe" : "risk",
      title: "市场需求",
      body: `已覆盖 ${model.keyword.rows.length} 个关键词，合计搜索量 ${formatNumber(model.keyword.totalSearch)}。${model.keyword.totalSearch > 0 ? "可支撑需求判断。" : "需要补充关键词搜索量。"}`,
    },
    {
      tone: model.items.length >= 6 ? "safe" : model.items.length >= 3 ? "warning" : "risk",
      title: "竞品样本",
      body: `当前命中 ${model.items.length} 个竞品样本。${model.items.length >= 6 ? "样本足够做基础分布判断。" : "建议补充更多 ASIN，避免样本偏差。"}`,
    },
    {
      tone: model.price.dominantBand ? "safe" : "warning",
      title: "价格门槛",
      body: model.price.dominantBand
        ? `已识别主要价格带 ${model.price.dominantBand.label}，均价 $${model.price.avgPrice.toFixed(2)}。`
        : "缺少价格样本，暂时不能判断价格带和利润空间。",
    },
    {
      tone: model.stats.avgReviews > 0 ? "safe" : "warning",
      title: "评论门槛",
      body: model.stats.avgReviews > 0
        ? `平均评论数 ${formatNumber(model.stats.avgReviews)}，平均评分 ${model.stats.avgRating.toFixed(1)}。`
        : "缺少评论和评分数据，暂时不能判断口碑壁垒。",
    },
    {
      tone: model.profit.productCost > 0 && model.profit.fbaFee > 0 ? "safe" : "risk",
      title: "利润假设",
      body:
        model.profit.productCost > 0 && model.profit.fbaFee > 0
          ? `已计入产品成本、FBA 费用和推荐费，基础毛利率 ${(model.profit.margin * 100).toFixed(1)}%。`
          : "缺少产品成本或 FBA 费用，利润结论不可用于立项。",
    },
    {
      tone: model.sourceConfidence >= 90 ? "safe" : model.sourceConfidence >= 70 ? "warning" : "risk",
      title: "数据源完整度",
      body: `当前数据置信度 ${model.sourceConfidence.toFixed(0)}%。${model.sourceConfidence >= 90 ? "可进入评审。" : "建议补齐未连接接口或重新导入文件。"}`,
    },
    {
      tone: model.project.painPoints.length >= 3 ? "safe" : "warning",
      title: "痛点方案",
      body: `已沉淀 ${model.project.painPoints.length} 条用户痛点/解决方案。${model.project.painPoints.length >= 3 ? "可支持 Listing 卖点规划。" : "建议补充差评挖掘和竞品评论证据。"}`,
    },
    {
      tone: model.sellers.length ? "safe" : "warning",
      title: "卖家格局",
      body: model.sellers.length
        ? `${model.sellers.map((seller) => `${seller.name} ${seller.salesShare.toFixed(1)}%`).join("，")}。`
        : "缺少履约方式或卖家性质数据，暂时不能判断 FBA/AMZ 门槛。",
    },
  ];
  const weightedScore = checks.reduce((sum, check) => {
    if (check.tone === "safe") {
      return sum + 1;
    }
    if (check.tone === "warning") {
      return sum + 0.65;
    }
    return sum + 0.25;
  }, 0);

  return {
    score: Math.round((weightedScore / checks.length) * 100),
    checks,
  };
}

function renderAutoReportQuality(model, generated = false) {
  const quality = getAutoReportQualityChecks(generated ? model : null);
  elements.autoReportQualityScore.textContent = generated ? `覆盖度：${quality.score}%` : "覆盖度：待生成";
  elements.autoReportQualityList.innerHTML = quality.checks
    .map(
      (check) => `
        <li class="quality-item ${check.tone}">
          <strong>${check.title}</strong>
          <span>${check.body}</span>
        </li>
      `
    )
    .join("");
}

function renderAutoReportStepper(generated = false) {
  const steps = [
    ["读取数据源", "检查 SP-API、Brand Analytics、Ads API、CSV 上传是否可用。"],
    ["计算市场需求", "汇总主关键词搜索量、Listing 数和竞争度。"],
    ["识别生命周期", "根据趋势波动判断是否有明显季节性和提前布局月份。"],
    ["评估进入门槛", "分析销量体量、新品占比、评论压力、价格带和品牌集中度。"],
    ["生成经营建议", "输出痛点解决方案、基础利润估算和最终进入结论。"],
  ];

  elements.reportStepper.innerHTML = steps
    .map(
      ([title, body], index) => `
        <li>
          <b>${generated ? "✓" : index + 1}</b>
          <div>
            <strong>${title}</strong>
            <span>${body}</span>
          </div>
        </li>
      `
    )
    .join("");
}

function renderAutoReportPlaceholder() {
  renderAutoReportStepper(false);
  renderAutoReportRisks(null, false);
  renderAutoReportQuality(null, false);
  elements.autoReportStatus.textContent = "未生成";
  elements.autoReportConfidence.textContent = "置信度：待生成";
  elements.autoReportOutput.innerHTML = `
    <div class="report-cover">
      <span class="decision-badge warning">等待生成</span>
      <h4>自动选品分析报告</h4>
      <p>点击左侧“一键生成选品报告”，系统会按模板逻辑自动输出市场需求、生命周期、竞争门槛、卖家格局、产品痛点和利润估算。</p>
    </div>
    <section class="report-section">
      <h4>模板结构</h4>
      <p>当前模板参考 PDF 的选品调研逻辑，先判断需求和竞争，再判断进入难度，最后落到产品改进方向与利润空间。</p>
    </section>
  `;
}

function renderAutoReport() {
  const model = getAutoReportModel();
  const depth = elements.reportDepthSelect.value;
  const includeProfit = elements.includeProfitCheck.checked;
  const risks = getAutoReportRisks(model);
  const quality = getAutoReportQualityChecks(model);
  const sourceWarning = model.sourceConfidence < 100 ? "部分数据源未完全连接，结论需要标记置信度。" : "核心数据源可用，报告可用于内部评审。";
  const profitSection = includeProfit
    ? `
      <section class="report-section">
        <h4>九、产品利润估算</h4>
        <p>按模板口径仅估算基础费用，并明确计入产品成本：目标售价 $${model.profit.targetPrice.toFixed(2)}，产品成本 $${model.profit.productCost.toFixed(2)}，FBA 费用 $${model.profit.fbaFee.toFixed(2)}，推荐费 $${model.profit.referralFee.toFixed(2)}，预估毛利 $${model.profit.grossProfit.toFixed(2)}，毛利率 ${(model.profit.margin * 100).toFixed(1)}%。未计入货损、推广、人工和其他运营费用。</p>
      </section>
    `
    : "";
  const fullSections =
    depth === "full"
      ? `
        <section class="report-section">
          <h4>六、卖家性质与品牌格局</h4>
          <p>履约方式上，${model.sellers.map((seller) => `${seller.name} 销量占比 ${seller.salesShare.toFixed(1)}%`).join("，")}。头部品牌 ${model.stats.topBrand ? model.stats.topBrand.brand : "暂无"} 的销售额份额约 ${model.stats.topShare.toFixed(1)}%，${model.stats.topShare > 60 ? "存在较强头部压力" : "暂未形成绝对品牌垄断"}。</p>
        </section>
        <section class="report-section">
          <h4>七、产品特性及痛点解决方案</h4>
          <ul>
            ${model.project.painPoints.map(([pain, solution]) => `<li><strong>${pain}：</strong>${solution}</li>`).join("")}
          </ul>
        </section>
      `
      : "";

  renderAutoReportStepper(true);
  renderAutoReportRisks(model, true);
  renderAutoReportQuality(model, true);
  elements.autoReportStatus.textContent = "已生成";
  elements.autoReportConfidence.textContent = `置信度：${model.sourceConfidence.toFixed(0)}%`;
  elements.autoReportOutput.innerHTML = `
    <div class="report-cover">
      <span class="decision-badge ${model.decisionClass}">${model.decision} · ${model.score}分</span>
      <h4>${model.project.name}选品分析报告</h4>
      <p>${model.project.subtitle} ${sourceWarning}</p>
    </div>
    <section class="report-section">
      <h4>一、市场需求</h4>
      <p>核心关键词合计月搜索量约 ${formatNumber(model.keyword.totalSearch)}，平均竞争度 ${model.keyword.avgCompetition.toFixed(2)}。主关键词 ${model.keyword.topKeyword.label} 月搜索量 ${formatNumber(model.keyword.topKeyword.searchVolume)}，Listing 数 ${formatNumber(model.keyword.topKeyword.listings)}，结论为${model.keyword.demandLevel}、${model.keyword.competitionLevel}。</p>
      <table class="report-table">
        <thead>
          <tr><th>关键词</th><th>搜索量</th><th>Listing</th><th>竞争度</th></tr>
        </thead>
        <tbody>
          ${model.keyword.rows
            .map((row) => `<tr><td>${row.label}</td><td>${formatNumber(row.searchVolume)}</td><td>${formatNumber(row.listings)}</td><td>${row.competition.toFixed(2)}</td></tr>`)
            .join("")}
        </tbody>
      </table>
    </section>
    <section class="report-section">
      <h4>二、生命周期与季节性</h4>
      <p>近 12 个月趋势峰值出现在 ${model.seasonality.peakMonth}，低点出现在 ${model.seasonality.lowMonth}，季节波动系数 ${(model.seasonality.seasonality * 100).toFixed(0)}%，判断为${model.seasonality.label}。如果要进入，应在峰值前 1-2 个月完成上架、内容和广告测试。</p>
    </section>
    <section class="report-section">
      <h4>风险提示</h4>
      <ul>
        ${risks.map((risk) => `<li><strong>${risk.title}：</strong>${risk.body}</li>`).join("")}
      </ul>
    </section>
    <section class="report-section quality-report-section">
      <h4>报告质量检查与待补数据</h4>
      <p>当前报告覆盖度 ${quality.score}%。覆盖度用于提示“能否进入评审”，不直接替代选品结论。</p>
      <ul>
        ${quality.checks.map((check) => `<li><strong>${check.title}：</strong>${check.body}</li>`).join("")}
      </ul>
    </section>
    <section class="report-section">
      <h4>三、整体市场体量</h4>
      <p>当前筛选样本 ${model.items.length} 个，预估周期销售额 ${formatCurrency(model.stats.totalRevenue)}，预估销量 ${formatNumber(model.stats.totalSales)}。最高月销竞品为 ${model.maxSalesItem ? model.maxSalesItem.brand : "暂无"}，最低月销竞品为 ${model.minSalesItem ? model.minSalesItem.brand : "暂无"}，说明首页内部仍存在销量分层。</p>
    </section>
    <section class="report-section">
      <h4>四、新品占比与进入机会</h4>
      <p>按“上架时间较新或评论数较低”估算，新品样本 ${model.newItems.length} 个，占比 ${model.newRatio.toFixed(1)}%。${model.newRatio >= 20 ? "新品仍有机会进入核心结果页。" : "新品占比偏低，需要更强差异化或广告启动预算。"}</p>
    </section>
    <section class="report-section">
      <h4>五、评价质量与价格分析</h4>
      <p>平均评论数 ${formatNumber(model.stats.avgReviews)}，平均评分 ${model.stats.avgRating.toFixed(1)}。价格集中区间为 ${model.price.dominantBand ? model.price.dominantBand.label : "暂无"}，均价 $${model.price.avgPrice.toFixed(2)}，价格跨度 $${model.price.minPrice.toFixed(2)}-$${model.price.maxPrice.toFixed(2)}。${model.stats.avgRating < 4.3 ? "评分存在改进空间，适合从质量痛点切入。" : "评分门槛不低，需要在内容和功能上做清晰差异。"}</p>
    </section>
    ${fullSections}
    <section class="report-section">
      <h4>八、进入策略建议</h4>
      <p>建议优先选择 ${model.keyword.topKeyword.label} 作为核心词，同时用 ${model.project.keywords.slice(1).map((keyword) => keyword.label).join("、")} 做长尾词覆盖。新品打法应避开头部品牌正面竞争，先验证中价带、内容视频、Coupon 和评论增长节奏。</p>
    </section>
    ${profitSection}
  `;
}

function renderProjectOptions() {
  elements.projectSwitcher.innerHTML = projects
    .map((project) => `<option value="${project.id}">${project.name}</option>`)
    .join("");
}

function renderProjectList() {
  elements.projectCountSummary.textContent = `当前共有 ${projects.length} 个项目`;
  elements.projectList.innerHTML = projects
    .map((project) => {
      const connected = getConnectedSources(project);
      const totalRevenue = project.competitors.reduce((sum, item) => sum + item.revenue, 0);
      const totalSales = project.competitors.reduce((sum, item) => sum + item.sales, 0);
      const isActive = project.id === state.currentProjectId;
      const sourceTone = connected === project.sources.length ? "connected" : "warning";
      const scheduleMeta = getProjectScheduleMeta(project);

      return `
        <article class="project-card ${isActive ? "is-active" : ""}">
          <div>
            <h4>${project.name}</h4>
            <p>${project.subtitle}</p>
            <div class="project-card-meta">
              <span class="source-status ${sourceTone}">${project.status}</span>
              <span class="watch-pill muted">Amazon ${project.marketplace}</span>
              <span class="watch-pill muted">${project.category}</span>
              <span class="watch-pill muted">数据源 ${connected}/${project.sources.length}</span>
              <span class="watch-pill muted">${project.competitors.length || project.sampleSize} ASIN</span>
              <span class="watch-pill muted">${formatProjectCurrency(project, totalRevenue)} / ${formatNumber(totalSales)}件</span>
              <span class="watch-pill muted">${scheduleMeta.nextLabel}</span>
            </div>
          </div>
          <div class="project-card-actions">
            <button class="${isActive ? "primary-button" : "ghost-button"} compact open-project-button" data-project-id="${project.id}" type="button">
              ${isActive ? "当前项目" : "进入项目"}
            </button>
            <button class="ghost-button compact edit-project-button" data-project-id="${project.id}" type="button">编辑</button>
            <button class="ghost-button compact delete-project-button" data-project-id="${project.id}" type="button">删除</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".open-project-button").forEach((button) => {
    button.addEventListener("click", () => {
      applyProject(button.dataset.projectId);
      setView("dashboard");
    });
  });

  document.querySelectorAll(".edit-project-button").forEach((button) => {
    button.addEventListener("click", () => {
      applyProject(button.dataset.projectId, { silent: true });
      setView("projects");
      elements.editProjectNameInput.focus();
      showToast("已载入项目编辑表单");
    });
  });

  document.querySelectorAll(".delete-project-button").forEach((button) => {
    button.addEventListener("click", () => {
      deleteProject(button.dataset.projectId);
    });
  });
}

function renderFilterOptions() {
  const project = getProject();
  const brands = [...new Set(project.competitors.map((item) => item.brand))].sort();

  elements.keywordFilter.innerHTML = [
    `<option value="all">全部关键词</option>`,
    ...project.keywords.map((keyword) => `<option value="${keyword.value}">${keyword.label}</option>`),
  ].join("");

  elements.brandFilter.innerHTML = [
    `<option value="all">全部品牌</option>`,
    ...brands.map((brand) => `<option value="${brand}">${brand}</option>`),
  ].join("");
}

function syncControlValues() {
  elements.roleSwitcher.value = state.currentRole;
  elements.projectSwitcher.value = state.currentProjectId;
  elements.marketplaceFilter.value = state.marketplace;
  elements.periodFilter.value = state.period;
  elements.keywordFilter.value = state.keyword;
  elements.brandFilter.value = state.brand;
  elements.priceFilter.value = state.price;
  elements.jobStatusFilter.value = state.jobStatusFilter;
  elements.jobTypeFilter.value = state.jobTypeFilter;
  elements.alertStatusFilter.value = state.alertStatusFilter;
  elements.alertTypeFilter.value = state.alertTypeFilter;
}

function applyProject(projectId, options = {}) {
  const project = projects.find((item) => item.id === projectId) || projects[0];
  state.currentProjectId = project.id;
  state.marketplace = project.marketplace;
  state.period = project.defaultPeriod;
  state.keyword = project.defaultKeyword;
  state.brand = "all";
  state.price = "all";
  state.lastUpdated = new Date(project.lastUpdated);
  state.autoReportGenerated = false;
  state.normalReportGenerated = false;
  state.normalReportGeneratedAt = null;
  state.selectedReportId = project.reportHistory?.[0]?.id || "";
  state.selectedCompetitorAsin = "";
  state.stateDemo = "empty";
  state.csvImport = createEmptyCsvImportState();
  renderFilterOptions();
  syncControlValues();
  renderCsvImportWorkspace();
  renderAll();

  if (!options.silent) {
    showToast(`已切换到项目：${project.name}`);
  }
}

function renderProjectChrome() {
  const project = getProject();
  const connected = getConnectedSources(project);
  const thresholds = getProjectSettings(project);
  const scheduleMeta = getProjectScheduleMeta(project);
  elements.pageTitle.textContent = `${project.name}市场表现与竞品动态`;
  elements.pageSubtitle.textContent = project.subtitle;
  elements.sideProjectName.textContent = project.name;
  elements.sideProjectMeta.textContent = `Amazon ${state.marketplace} · ${project.category}`;
  elements.sideProjectStatus.textContent = project.status;
  elements.sideSourceCount.textContent = `${connected}/${project.sources.length}`;
  elements.sideRefreshRate.textContent = project.refreshRate.replace(/\s\d{2}:\d{2}/, "");
  elements.noticeText.textContent = `当前项目接入 ${connected}/${project.sources.length} 个数据源；所有销量、搜索量和广告指标均为 Demo 模拟口径，用于展示产品逻辑。`;
  elements.editProjectNameInput.value = project.name;
  elements.editProjectCategoryInput.value = project.category;
  elements.editProjectSubtitleInput.value = project.subtitle;
  elements.editProjectStatusInput.value = project.status;
  elements.settingRefreshRate.textContent = project.refreshRate;
  elements.settingNextSync.textContent = scheduleMeta.nextLabel;
  elements.settingRetention.textContent = project.retention;
  elements.settingFailurePolicy.textContent = project.failurePolicy;
  elements.settingScheduleStatus.textContent = scheduleMeta.statusLabel;
  elements.runScheduledSyncButton.textContent = scheduleMeta.actionLabel;
  elements.settingsRefreshInput.value = project.refreshRate;
  elements.settingsRetentionInput.value = project.retention;
  elements.settingsFailurePolicyInput.value = project.failurePolicy;
  elements.priceThresholdInput.value = thresholds.priceChange;
  elements.ratingThresholdInput.value = thresholds.ratingDrop;
  elements.reviewThresholdInput.value = thresholds.reviewGrowth;
  elements.keywordHeatThresholdInput.value = thresholds.keywordHeat;
  elements.alertRuleLogicInput.value = project.alertRuleLogic;
}

function getSelectedOptionText(select) {
  return select.options[select.selectedIndex]?.textContent || "";
}

function renderFilterSummary() {
  const filters = [
    ["站点", getSelectedOptionText(elements.marketplaceFilter)],
    ["周期", getSelectedOptionText(elements.periodFilter)],
    ["关键词", getSelectedOptionText(elements.keywordFilter)],
    ["品牌", getSelectedOptionText(elements.brandFilter)],
    ["价格带", getSelectedOptionText(elements.priceFilter)],
  ];

  elements.activeFilterSummary.innerHTML = filters
    .map(([label, value]) => `<span class="filter-chip">${label}<strong>${value}</strong></span>`)
    .join("");
}

function getFilterSnapshot() {
  return {
    marketplace: state.marketplace,
    period: state.period,
    keyword: state.keyword,
    brand: state.brand,
    price: state.price,
  };
}

function buildSavedViewName(filters) {
  const keywordLabel =
    filters.keyword === "all"
      ? "全部关键词"
      : getProject().keywords.find((keyword) => keyword.value === filters.keyword)?.label || filters.keyword;
  const brandLabel = filters.brand === "all" ? "全部品牌" : filters.brand;
  const priceLabel = filters.price === "all" ? "全部价格" : getSelectedOptionText(elements.priceFilter);
  return `${keywordLabel} · ${brandLabel} · ${priceLabel}`;
}

function renderSavedViews() {
  const project = getProject();
  getProjectSettings(project);
  const views = project.savedViews;

  elements.savedViewSummary.textContent = views.length ? `${views.length} 个视图` : "暂无保存";

  if (!views.length) {
    elements.savedViewList.innerHTML = `<div class="saved-view-empty">保存常用筛选组合后，可以一键回到固定分析口径。</div>`;
    return;
  }

  elements.savedViewList.innerHTML = views
    .map(
      (view) => `
        <article class="saved-view-card">
          <div>
            <strong>${view.name}</strong>
            <span>近 ${view.filters.period} 天 · Amazon ${view.filters.marketplace} · ${view.createdAt}</span>
          </div>
          <div class="saved-view-actions">
            <button class="ghost-button compact apply-saved-view-button" data-view-id="${view.id}" type="button">应用</button>
            <button class="ghost-button compact delete-saved-view-button" data-view-id="${view.id}" type="button">删除</button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".apply-saved-view-button").forEach((button) => {
    button.addEventListener("click", () => {
      const view = project.savedViews.find((item) => item.id === button.dataset.viewId);
      if (!view) {
        showToast("该视图已不存在");
        return;
      }

      state.marketplace = view.filters.marketplace;
      state.period = view.filters.period;
      state.keyword = view.filters.keyword;
      state.brand = view.filters.brand;
      state.price = view.filters.price;
      state.normalReportGenerated = false;
      state.normalReportGeneratedAt = null;
      state.selectedCompetitorAsin = "";
      syncControlValues();
      renderAll();
      showToast(`已应用视图：${view.name}`);
    });
  });

  document.querySelectorAll(".delete-saved-view-button").forEach((button) => {
    button.addEventListener("click", () => {
      const view = project.savedViews.find((item) => item.id === button.dataset.viewId);
      project.savedViews = project.savedViews.filter((item) => item.id !== button.dataset.viewId);
      renderSavedViews();
      showToast(view ? `已删除视图：${view.name}` : "视图已删除");
    });
  });
}

function resetFilters() {
  const project = getProject();
  state.marketplace = project.marketplace;
  state.period = project.defaultPeriod;
  state.keyword = project.defaultKeyword;
  state.brand = "all";
  state.price = "all";
  state.normalReportGenerated = false;
  state.normalReportGeneratedAt = null;
  state.selectedCompetitorAsin = "";
  renderFilterOptions();
  syncControlValues();
  renderAll();
  showToast("筛选条件已恢复为项目默认视图");
}

function renderMetricGlossary(items) {
  const project = getProject();
  const stats = getMarketStats(items);
  const keywordSummary = getKeywordSummary(project);
  const connected = getConnectedSources(project);
  const definitions = [
    {
      name: "预估销售额",
      source: "估算 / CSV / API",
      body: `按当前筛选样本的预估销售额汇总。当前值为 ${formatCurrency(stats.totalRevenue)}，不能直接等同于亚马逊官方结算金额。`,
    },
    {
      name: "预估销量",
      source: "估算 / CSV / API",
      body: `按当前周期和站点系数折算的销量指标。当前值为 ${formatNumber(stats.totalSales)}，用于比较趋势和竞品强弱。`,
    },
    {
      name: "关键词竞争度",
      source: "公式",
      body: `竞争度 = 月搜索量 / 在线 Listing 数 / 30。当前项目平均竞争度为 ${keywordSummary.avgCompetition.toFixed(2)}。`,
    },
    {
      name: "头部品牌份额",
      source: "竞品快照",
      body: `当前样本中销售额最高品牌的占比为 ${stats.topShare.toFixed(1)}%，用于判断是否存在品牌垄断。`,
    },
    {
      name: "数据源健康度",
      source: "连接状态",
      body: `当前 ${connected}/${project.sources.length} 个数据源处于已连接状态；未连接时报告会降低置信度。`,
    },
    {
      name: "基础毛利率",
      source: "项目假设",
      body: "基础毛利率 = (售价 - 产品成本 - FBA费用 - 推荐费) / 售价，不包含广告、货损、退货和人工。",
    },
  ];

  elements.metricGlossary.innerHTML = definitions
    .map(
      (definition) => `
        <article class="metric-glossary-card">
          <span class="metric-source">${definition.source}</span>
          <strong>${definition.name}</strong>
          <p>${definition.body}</p>
        </article>
      `
    )
    .join("");
}

function buildMetricModels(items) {
  const stats = getMarketStats(items);
  const project = getProject();
  const connected = getConnectedSources(project);
  return [
    {
      id: "revenue",
      label: "预估销售额",
      value: formatCurrency(stats.totalRevenue),
      change: "+14.2%",
      tone: "up",
      note: "按当前筛选与周期折算",
    },
    {
      id: "sales",
      label: "预估销量",
      value: formatNumber(stats.totalSales),
      change: "+9.8%",
      tone: "up",
      note: "样本竞品合计销量",
    },
    {
      id: "sourceHealth",
      label: "数据源健康度",
      value: `${connected}/${project.sources.length}`,
      change: connected === project.sources.length ? "完整" : "需处理",
      tone: connected === project.sources.length ? "up" : "down",
      note: "接口连接与文件导入状态",
    },
    {
      id: "avgPrice",
      label: "均价",
      value: `$${stats.avgPrice.toFixed(2)}`,
      change: stats.avgPrice > 50 ? "高客单" : "中低价",
      tone: stats.avgPrice > 50 ? "neutral" : "up",
      note: "用于判断进入价格带",
    },
    {
      id: "avgRating",
      label: "平均星级",
      value: stats.avgRating.toFixed(1),
      change: `${formatNumber(stats.avgReviews)}评`,
      tone: "neutral",
      note: "评论门槛与口碑压力",
    },
    {
      id: "topShare",
      label: "头部份额",
      value: `${stats.topShare.toFixed(1)}%`,
      change: stats.topBrand ? stats.topBrand.brand : "无",
      tone: stats.topShare > 60 ? "down" : "up",
      note: "判断头部垄断程度",
    },
    {
      id: "videoShare",
      label: "视频覆盖",
      value: `${stats.videoShare.toFixed(0)}%`,
      change: stats.videoShare > 70 ? "必做" : "可补强",
      tone: "up",
      note: "A+ / 视频内容门槛",
    },
    {
      id: "sampleSize",
      label: "样本规模",
      value: `${project.sampleSize}`,
      change: `${items.length}个命中`,
      tone: "neutral",
      note: "当前筛选后的竞品样本",
    },
  ];
}

function renderMetrics(items) {
  const project = getProject();
  getProjectSettings(project);
  const visibleMetrics = project.dashboardLayout.visibleMetrics;
  const metrics = buildMetricModels(items).filter((metric) => visibleMetrics.includes(metric.id));

  if (!metrics.length) {
    elements.metricGrid.innerHTML = `<div class="empty-state">当前仪表盘没有启用指标，请在下方指标配置中至少选择一项。</div>`;
    return;
  }

  elements.metricGrid.innerHTML = metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <span class="metric-label">${metric.label}</span>
          <div class="metric-value">${metric.value}</div>
          <div class="metric-change ${metric.tone === "down" ? "down" : metric.tone === "neutral" ? "neutral" : "up"}">${metric.change}</div>
          <div class="metric-note">${metric.note}</div>
        </article>
      `
    )
    .join("");
}

function renderDashboardConfigurator(items) {
  const project = getProject();
  getProjectSettings(project);
  const visibleMetrics = project.dashboardLayout.visibleMetrics;

  elements.metricToggleList.innerHTML = buildMetricModels(items)
    .map(
      (metric) => `
        <label class="metric-toggle">
          <input class="metric-toggle-input" type="checkbox" value="${metric.id}" ${visibleMetrics.includes(metric.id) ? "checked" : ""} />
          <span>${metric.label}</span>
          <small>${metric.note}</small>
        </label>
      `
    )
    .join("");

  document.querySelectorAll(".metric-toggle-input").forEach((input) => {
    input.addEventListener("change", () => {
      const nextVisible = [...document.querySelectorAll(".metric-toggle-input")]
        .filter((item) => item.checked)
        .map((item) => item.value);
      project.dashboardLayout.visibleMetrics = nextVisible;
      renderMetrics(getFilteredCompetitors());
    });
  });
}

function reconcileCompareProjectIds() {
  const existingIds = new Set(projects.map((project) => project.id));
  state.compareProjectIds = state.compareProjectIds.filter((id) => existingIds.has(id));

  if (!state.compareProjectIds.length) {
    state.compareProjectIds = projects.slice(0, 3).map((project) => project.id);
  }
}

function renderCompareProjectList() {
  reconcileCompareProjectIds();

  elements.compareProjectList.innerHTML = projects
    .map(
      (project) => `
        <label class="compare-project-option">
          <input class="compare-project-input" type="checkbox" value="${project.id}" ${state.compareProjectIds.includes(project.id) ? "checked" : ""} />
          <span>
            <strong>${project.name}</strong>
            <small>Amazon ${project.marketplace} · ${project.category} · ${project.competitors.length || project.sampleSize} ASIN</small>
          </span>
        </label>
      `
    )
    .join("");

  document.querySelectorAll(".compare-project-input").forEach((input) => {
    input.addEventListener("change", () => {
      state.compareProjectIds = [...document.querySelectorAll(".compare-project-input")]
        .filter((item) => item.checked)
        .map((item) => item.value);
      renderCompareResults();
    });
  });
}

function getSelectedCompareModels() {
  reconcileCompareProjectIds();
  return state.compareProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean)
    .map(getProjectCompareModel)
    .sort((a, b) => b.overall - a.overall);
}

function renderCompareResults() {
  const models = getSelectedCompareModels();
  elements.compareSummary.textContent = models.length ? `${models.length} 个候选` : "未选择候选";

  if (!models.length) {
    elements.compareTable.innerHTML = `
      <tr>
        <td colspan="9" class="empty-state">请至少选择一个候选项目进行横向对比。</td>
      </tr>
    `;
    elements.compareInsights.innerHTML = `<div class="empty-state compact-empty">选择候选后，这里会给出优先级和风险解释。</div>`;
    return;
  }

  elements.compareTable.innerHTML = models
    .map(
      (model, index) => `
        <tr>
          <td>
            <strong>${index + 1}. ${model.project.name}</strong>
            <small>${model.project.category}</small>
          </td>
          <td>Amazon ${model.project.marketplace}</td>
          <td>${model.demandScore}</td>
          <td>${model.competitionScore}</td>
          <td>${model.profitScore}</td>
          <td>${model.confidenceScore}</td>
          <td>${model.riskScore}</td>
          <td><span class="score-pill ${model.overall >= 76 ? "good" : model.overall >= 62 ? "medium" : "risk"}">${model.overall}</span></td>
          <td>${model.decision}</td>
        </tr>
      `
    )
    .join("");

  const winner = models[0];
  const weakConfidence = models.filter((model) => model.confidenceScore < 75);
  const highRisk = models.filter((model) => model.riskScore >= 45);
  const marketplaceSet = new Set(models.map((model) => model.project.marketplace));

  elements.compareInsights.innerHTML = [
    {
      title: "优先候选",
      body: `${winner.project.name} 当前综合分 ${winner.overall}，主要优势来自需求 ${winner.demandScore}、利润 ${winner.profitScore} 和数据置信度 ${winner.confidenceScore}。`,
    },
    {
      title: "比较边界",
      body:
        marketplaceSet.size > 1
          ? "当前包含多个亚马逊站点，分数适合做粗略排序，不建议直接比较绝对销售额。"
          : "当前候选来自同一站点，比较口径相对一致，可进入下一轮供应商和广告预算验证。",
    },
    {
      title: "风险提醒",
      body: highRisk.length
        ? `${highRisk.map((model) => model.project.shortName).join("、")} 风险分偏高，需要复核头部集中、评论门槛或利润缓冲。`
        : "当前候选未出现特别突出的高风险项，但仍需做成本、合规和样品验证。",
    },
    {
      title: "数据置信度",
      body: weakConfidence.length
        ? `${weakConfidence.map((model) => model.project.shortName).join("、")} 数据源未完全连接，建议先补齐接口或 CSV。`
        : "所选候选的数据源完整度较好，可以用于内部评审排序。",
    },
  ]
    .map(
      (item) => `
        <article class="compare-insight-card">
          <strong>${item.title}</strong>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderCompareView() {
  renderCompareProjectList();
  renderCompareResults();
}

function renderSourceStrip() {
  const project = getProject();
  const scheduleMeta = getProjectScheduleMeta(project);
  const sourceCards = project.sources
    .map(
      (source) => `
        <article class="source-mini-card">
          <strong>${source.name}</strong>
          <span>${source.coverage}</span>
          <i class="source-status ${source.status}">${getStatusLabel(source.status)} · ${source.lastSync}</i>
        </article>
      `
    )
    .join("");

  elements.sourceStrip.innerHTML = `
    ${sourceCards}
    <article class="source-mini-card schedule-mini-card">
      <strong>自动更新</strong>
      <span>${scheduleMeta.nextLabel}</span>
      <i class="source-status ${project.nextSyncAt ? "connected" : "warning"}">${project.refreshRate}</i>
    </article>
  `;
}

function renderSourceCards() {
  const project = getProject();
  const scheduleMeta = getProjectScheduleMeta(project);
  const scheduleTone = project.nextSyncAt ? "connected" : "warning";
  const scheduleCard = `
    <article class="source-card schedule-card">
      <span>Schedule</span>
      <strong>项目自动更新</strong>
      <i class="source-status ${scheduleTone}">${project.refreshRate}</i>
      <div class="source-metrics">
        <div>
          <small>下次同步</small>
          <b>${scheduleMeta.nextLabel.replace("下次同步：", "")}</b>
        </div>
        <div>
          <small>连接状态</small>
          <b>${getConnectedSources(project)}/${project.sources.length}</b>
        </div>
      </div>
      <span>${scheduleMeta.statusLabel}</span>
      <footer>
        <small>${project.failurePolicy}</small>
        <button class="ghost-button compact" id="sourceRunScheduledSyncButton" type="button">${scheduleMeta.actionLabel}</button>
      </footer>
    </article>
  `;
  const sourceCards = project.sources
    .map(
      (source) => `
        <article class="source-card">
          <span>${source.type}</span>
          <strong>${source.name}</strong>
          <i class="source-status ${source.status}">${getStatusLabel(source.status)}</i>
          <div class="source-metrics">
            <div>
              <small>数据范围</small>
              <b>${source.records}</b>
            </div>
            <div>
              <small>响应</small>
              <b>${source.latency}</b>
            </div>
          </div>
          <span>${source.coverage}</span>
          <footer>
            <small>最近同步 ${source.lastSync}</small>
            <button class="ghost-button compact source-action" data-source="${source.id}" type="button">配置</button>
          </footer>
        </article>
      `
    )
    .join("");

  elements.sourceCards.innerHTML = `${scheduleCard}${sourceCards}`;

  document.querySelector("#sourceRunScheduledSyncButton")?.addEventListener("click", runScheduledSync);

  document.querySelectorAll(".source-action").forEach((button) => {
    button.addEventListener("click", () => {
      const source = project.sources.find((item) => item.id === button.dataset.source);
      showToast(`${source.name} 配置入口：真实产品中会进入授权与字段映射流程`);
    });
  });
}

function renderMappingList() {
  const project = getProject();
  elements.mappingList.innerHTML = project.mappings
    .map(
      ([field, source]) => `
        <div class="mapping-item">
          <strong>${field}</strong>
          <span>${source}</span>
        </div>
      `
    )
    .join("");
}

function getSyncLogStatus(message, explicitStatus) {
  if (explicitStatus) {
    return explicitStatus;
  }

  if (/失败|错误|过期|异常/.test(message)) {
    return "error";
  }

  if (/待|重试|提醒|补传|授权|暂停/.test(message)) {
    return "warning";
  }

  return "success";
}

function renderSyncLog() {
  const project = getProject();
  elements.syncLog.innerHTML = project.syncLog
    .map(
      ([time, message, status]) => {
        const statusType = getSyncLogStatus(message, status);
        const statusLabel = statusType === "error" ? "失败" : statusType === "warning" ? "待处理" : "成功";
        return `
        <li class="${statusType}">
          <time>${time}</time>
          <div>
            <span class="sync-status-pill">${statusLabel}</span>
            <p>${message}</p>
          </div>
        </li>
      `;
      }
    )
    .join("");
}

function getApiMockEndpoints() {
  const project = getProject();
  return [
    {
      value: "projects",
      label: "项目列表",
      method: "GET",
      path: "/api/projects",
      description: "用于项目切换、项目管理列表和侧边栏项目数量展示。",
      models: ["Project", "DataSourceSummary"],
      build: () => ({
        data: projects.map((item) => ({
          id: item.id,
          name: item.name,
          marketplace: item.marketplace,
          category: item.category,
          status: item.status,
          sampleSize: item.competitors.length || item.sampleSize,
          connectedSources: getConnectedSources(item),
          totalSources: item.sources.length,
          updatedAt: item.lastUpdated,
        })),
        meta: {
          total: projects.length,
          currentProjectId: state.currentProjectId,
        },
      }),
    },
    {
      value: "dashboard",
      label: "项目仪表盘",
      method: "GET",
      path: `/api/projects/${project.id}/dashboard`,
      description: "用于仪表盘指标卡、趋势图和当前筛选口径恢复。",
      models: ["Project", "DashboardMetric", "FilterSnapshot"],
      build: () => {
        const items = getFilteredCompetitors();
        const stats = getMarketStats(items);
        return {
          project: {
            id: project.id,
            name: project.name,
            marketplace: state.marketplace,
            category: project.category,
          },
          filters: getFilterSnapshot(),
          metrics: {
            sampleSize: items.length,
            totalRevenue: Math.round(stats.totalRevenue),
            totalSales: Math.round(stats.totalSales),
            avgPrice: Number(stats.avgPrice.toFixed(2)),
            avgRating: Number(stats.avgRating.toFixed(1)),
            topShare: Number(stats.topShare.toFixed(1)),
            videoShare: Number(stats.videoShare.toFixed(1)),
          },
          trend: {
            searchDemand: project.searchDemand,
            categoryRevenue: project.categoryRevenue,
          },
        };
      },
    },
    {
      value: "competitors",
      label: "竞品列表",
      method: "GET",
      path: `/api/projects/${project.id}/competitors`,
      description: "用于竞品表、竞品详情和重点关注列表。",
      models: ["Competitor", "FilterSnapshot"],
      build: () => ({
        filters: getFilterSnapshot(),
        data: getFilteredCompetitors().map((item) => ({
          asin: item.asin,
          brand: item.brand,
          keyword: item.keyword,
          price: item.price,
          rating: item.rating,
          reviews: item.reviews,
          sales: item.sales,
          revenue: item.revenue,
          trend: item.trend,
          fulfillment: item.fulfillment,
          focus: item.focus,
        })),
      }),
    },
    {
      value: "selection-report",
      label: "选品报告预览",
      method: "POST",
      path: `/api/projects/${project.id}/reports/selection-preview`,
      description: "用于自动报告生成前的规则化分析，可替换为真实 AI 工作流。",
      models: ["SelectionReport", "ReportQualityCheck", "RiskItem"],
      build: () => {
        const model = getAutoReportModel();
        const quality = getAutoReportQualityChecks(model);
        return {
          projectId: project.id,
          decision: model.decision,
          score: model.score,
          sourceConfidence: Number(model.sourceConfidence.toFixed(0)),
          qualityScore: quality.score,
          risks: getAutoReportRisks(model).map((risk) => ({
            tone: risk.tone,
            title: risk.title,
            body: risk.body,
          })),
          qualityChecks: quality.checks.map((check) => ({
            tone: check.tone,
            title: check.title,
            body: check.body,
          })),
        };
      },
    },
    {
      value: "alerts",
      label: "异常提醒",
      method: "GET",
      path: `/api/projects/${project.id}/alerts`,
      description: "用于异常提醒中心查看市场、竞品、数据源和阈值规则触发结果。",
      models: ["AlertEvent", "AlertRule", "AlertAction"],
      build: () => ({
        filters: {
          status: state.alertStatusFilter,
          type: state.alertTypeFilter,
        },
        thresholds: {
          ...getProjectSettings(project),
          logic: project.alertRuleLogic,
        },
        data: getFilteredAlertEvents().map((alert) => ({
          id: alert.id,
          type: alert.type,
          severity: alert.severity,
          status: alert.status,
          title: alert.title,
          metric: alert.metric,
          rule: alert.rule,
          recommendation: alert.recommendation,
          handledAt: alert.handledAt || null,
        })),
      }),
    },
    {
      value: "jobs",
      label: "后台任务",
      method: "GET",
      path: "/api/admin/jobs",
      description: "用于任务中心查看同步、导入、报告、导出和 Webhook 推送状态。",
      models: ["AdminJob", "Project"],
      build: () => ({
        filters: {
          status: state.jobStatusFilter,
          type: state.jobTypeFilter,
        },
        data: getFilteredAdminJobs().map((job) => ({
          id: job.id,
          projectId: job.projectId,
          projectName: getJobProject(job)?.name || "已删除项目",
          type: job.type,
          status: job.status,
          startedAt: job.startedAt,
          duration: job.duration,
          retryable: job.retryable,
          error: job.error,
        })),
      }),
    },
    {
      value: "subscription",
      label: "套餐用量",
      method: "GET",
      path: "/api/workspace/subscription",
      description: "用于套餐用量页展示当前套餐、额度、用量、导出能力和支付状态。",
      models: ["Subscription", "UsageRecord", "Workspace"],
      build: () => ({
        plan: {
          id: state.subscriptionPlan,
          name: getCurrentPlan().label,
          price: getCurrentPlan().price,
          billingStatus: state.billingStatus,
          renewalDate: "2026-05-29",
        },
        usage: getUsageRows().map((row) => ({
          id: row.id,
          label: row.label,
          used: row.value,
          limit: row.limit,
          percent: row.percent,
          tone: getUsageTone(row.percent),
        })),
        capabilities: getCurrentPlan().capabilities,
      }),
    },
    {
      value: "members",
      label: "成员管理",
      method: "GET",
      path: "/api/workspace/members",
      description: "用于成员管理页展示成员列表、角色、邀请状态、席位占用和当前角色是否可管理。",
      models: ["Workspace", "Membership", "Subscription"],
      build: () => ({
        plan: {
          id: state.subscriptionPlan,
          name: getCurrentPlan().label,
          seatLimit: getSeatLimit(),
          seatsUsed: getBillableMembers().length,
        },
        currentRole: {
          id: state.currentRole,
          label: getCurrentRole().label,
          canManageMembers: hasPermission("manageMembers"),
        },
        data: getBillableMembers().map((member) => ({
          id: member.id,
          name: member.name,
          email: member.email,
          role: member.role,
          roleLabel: getMemberRoleLabel(member.role),
          status: member.status,
          statusLabel: getMemberStatusLabel(member.status),
          joinedAt: member.joinedAt || null,
          lastActive: member.lastActive || null,
        })),
      }),
    },
    {
      value: "webhook",
      label: "Webhook 测试",
      method: "POST",
      path: `/api/projects/${project.id}/webhooks/test`,
      description: "用于开放能力设置页测试报告推送 payload，当前仅做本地模拟。",
      models: ["WebhookEndpoint", "ReportEventPayload"],
      build: () => {
        getProjectSettings(project);
        return {
          endpoint: project.integration.webhookUrl || null,
          enabledEvents: project.integration.events,
          status: project.integration.status,
          lastPush: project.integration.lastPush,
          payload: buildIntegrationPayload(),
        };
      },
    },
  ];
}

function getApiEndpointContract(endpoint) {
  if (window.AmazonLensApiContract) {
    return window.AmazonLensApiContract.getApiEndpointContract(endpoint);
  }

  const commonErrors = [
    ["401", "UNAUTHORIZED", "API Key 缺失、过期或签名无效。"],
    ["403", "FORBIDDEN", "当前成员角色无权访问该资源。"],
    ["429", "RATE_LIMITED", "超出当前套餐或接口限流。"],
  ];
  const contracts = {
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
      errors: [...commonErrors, ["402", "USAGE_LIMIT_EXCEEDED", "AI/自动报告额度不足。"], ["422", "INSUFFICIENT_DATA", "核心字段不足，不能生成确定性结论。"]],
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
      errors: [...commonErrors, ["409", "SEAT_LIMIT_REACHED", "成员席位已满，不能继续邀请。"], ["422", "LAST_ADMIN_REQUIRED", "不能移除或降级最后一位管理员。"]],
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
      errors: [...commonErrors, ["422", "INVALID_WEBHOOK_URL", "Webhook 地址格式不正确。"], ["503", "WEBHOOK_UNREACHABLE", "目标地址无法连接。"]],
    },
  };

  return contracts[endpoint.value] || {
    auth: "Bearer Demo API Key",
    permission: "查看项目",
    rateLimit: "60 req/min",
    request: [["workspaceId", "query", "required", "工作区 ID"]],
    response: [["data", "object", "接口响应数据"]],
    errors: commonErrors,
  };
}

function renderApiContractRows(items) {
  return items
    .map(
      ([name, type, required, description]) => `
        <div class="api-contract-row">
          <span>${escapeHtml(name)}</span>
          <strong>${escapeHtml(type)}</strong>
          <small>${escapeHtml(required)} · ${escapeHtml(description)}</small>
        </div>
      `
    )
    .join("");
}

function normalizeOpenApiPath(path) {
  return path.replace(getProject().id, "{projectId}");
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
  const contract = getApiEndpointContract(endpoint);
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
  if (window.AmazonLensApiContract) {
    return window.AmazonLensApiContract.buildOpenApiDocument();
  }

  const endpoints = getApiMockEndpoints();
  const paths = endpoints.reduce((acc, endpoint) => {
    const path = normalizeOpenApiPath(endpoint.path);
    if (!acc[path]) {
      acc[path] = {};
    }
    acc[path][endpoint.method.toLowerCase()] = buildOpenApiOperation(endpoint);
    return acc;
  }, {});
  const schemas = Object.fromEntries(
    [...new Set(endpoints.flatMap((endpoint) => endpoint.models))]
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

function downloadOpenApiSpec() {
  const document = buildOpenApiDocument();
  downloadTextFile(
    JSON.stringify(document, null, 2),
    "amazon-lens-openapi-demo.json",
    "application/json;charset=utf-8"
  );
  addAdminJob({
    type: "export",
    name: "OpenAPI 契约导出",
    status: "success",
    duration: "0.1s",
    detail: "已导出 Demo API 契约草案，真实后端开发前应进一步校验字段、权限、错误码和版本策略。",
  });
  showToast("OpenAPI JSON 已导出");
}

function downloadOpenApiYamlSpec() {
  const document = buildOpenApiDocument();
  const yaml = window.AmazonLensApiContract ? window.AmazonLensApiContract.toYaml(document) : toYaml(document);
  downloadTextFile(
    `${yaml}\n`,
    "amazon-lens-openapi-demo.yaml",
    "application/yaml;charset=utf-8"
  );
  addAdminJob({
    type: "export",
    name: "OpenAPI YAML 契约导出",
    status: "success",
    duration: "0.1s",
    detail: "已导出 Demo API 契约 YAML 草案，可用于后端脚手架、文档站或接口评审工具继续加工。",
  });
  showToast("OpenAPI YAML 已导出");
}

function buildPostmanCollectionDocument() {
  if (!window.AmazonLensApiContract?.buildPostmanCollection) {
    return {
      info: {
        name: "Amazon Lens Demo API",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
      },
      variable: [
        { key: "baseUrl", value: getApiMockBaseUrl(), type: "string" },
        { key: "projectId", value: getProject().id, type: "string" },
        { key: "workspaceId", value: "demo-workspace", type: "string" },
      ],
      item: getApiMockEndpoints().map((endpoint) => ({
        name: `${endpoint.method} ${endpoint.label}`,
        request: {
          method: endpoint.method,
          url: `${getApiMockBaseUrl()}${endpoint.path}`,
        },
      })),
    };
  }

  return window.AmazonLensApiContract.buildPostmanCollection({
    baseUrl: getApiMockBaseUrl(),
    projectId: getProject().id,
    workspaceId: "demo-workspace",
  });
}

function downloadPostmanCollection() {
  const collection = buildPostmanCollectionDocument();
  downloadTextFile(
    JSON.stringify(collection, null, 2),
    "amazon-lens-postman-collection.json",
    "application/json;charset=utf-8"
  );
  addAdminJob({
    type: "export",
    name: "Postman Collection 导出",
    status: "success",
    duration: "0.1s",
    detail: "已导出 Demo API Postman Collection，可直接导入 Postman 连接本地 Mock API 或后端联调环境。",
  });
  showToast("Postman Collection 已导出");
}

function buildPostmanEnvironmentDocument() {
  if (!window.AmazonLensApiContract?.buildPostmanEnvironment) {
    return {
      name: "Amazon Lens Demo Local",
      values: [
        { key: "baseUrl", value: getApiMockBaseUrl(), type: "text", enabled: true },
        { key: "projectId", value: getProject().id, type: "text", enabled: true },
        { key: "workspaceId", value: "demo-workspace", type: "text", enabled: true },
        { key: "apiKey", value: "ak_demo_replace_me", type: "text", enabled: true },
      ],
      _postman_variable_scope: "environment",
      _postman_exported_at: new Date().toISOString(),
      _postman_exported_using: "Amazon Lens Demo",
    };
  }

  return window.AmazonLensApiContract.buildPostmanEnvironment({
    baseUrl: getApiMockBaseUrl(),
    projectId: getProject().id,
    workspaceId: "demo-workspace",
  });
}

function downloadPostmanEnvironment() {
  const environment = buildPostmanEnvironmentDocument();
  downloadTextFile(
    JSON.stringify(environment, null, 2),
    "amazon-lens-postman-environment.json",
    "application/json;charset=utf-8"
  );
  addAdminJob({
    type: "export",
    name: "Postman Environment 导出",
    status: "success",
    duration: "0.1s",
    detail: "已导出 Demo API Postman Environment，可与 Collection 一起导入并快速切换本地 Mock API 环境变量。",
  });
  showToast("Postman Environment 已导出");
}

let apiMockRequestSeq = 0;

function buildStaticApiMockPayload(selected) {
  return {
    ok: true,
    request: {
      method: selected.method,
      path: selected.path,
      timestamp: new Date().toISOString(),
      source: "static-demo",
    },
    response: selected.build(),
  };
}

function renderApiMockSourceStatus(tone, title, body) {
  elements.apiMockSourceStatus.className = `api-source-status ${tone}`;
  elements.apiMockSourceStatus.innerHTML = `
    <strong>${escapeHtml(title)}</strong>
    <span>${escapeHtml(body)}</span>
  `;
}

function getApiMockBaseUrl() {
  return (state.apiMockBaseUrl || DEFAULT_API_MOCK_BASE_URL).trim().replace(/\/+$/, "");
}

function getApiMockQuery(selected) {
  const query = new URLSearchParams();

  if (selected.value === "projects" || selected.value === "subscription" || selected.value === "members") {
    query.set("workspaceId", "demo-workspace");
  }

  if (selected.value === "dashboard" || selected.value === "competitors") {
    query.set("marketplace", state.marketplace);
    query.set("period", state.period);
    query.set("keyword", state.keyword);
    query.set("brand", state.brand);
    query.set("price", state.price);
  }

  if (selected.value === "alerts") {
    query.set("status", state.alertStatusFilter);
    query.set("type", state.alertTypeFilter);
  }

  if (selected.value === "jobs") {
    query.set("status", state.jobStatusFilter);
    query.set("type", state.jobTypeFilter);
  }

  return query.toString();
}

function getApiMockPostBody(selected) {
  if (selected.value === "selection-report") {
    return {
      filters: getFilterSnapshot(),
      template: "selection-report-v1",
    };
  }

  if (selected.value === "webhook") {
    const project = getProject();
    getProjectSettings(project);
    return {
      endpoint: project.integration.webhookUrl || "https://example.com/amazon-lens/webhook",
      events: project.integration.events,
    };
  }

  return {};
}

function buildApiMockRequest(selected) {
  const query = getApiMockQuery(selected);
  const url = `${getApiMockBaseUrl()}${selected.path}${query ? `?${query}` : ""}`;
  const body = selected.method === "POST" ? getApiMockPostBody(selected) : null;

  return {
    method: selected.method,
    path: selected.path,
    url,
    query,
    body,
  };
}

function quoteCurlArg(value) {
  return `"${String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"').replace(/\r?\n/g, "\\n")}"`;
}

function buildApiMockCurlCommand(selected) {
  const request = buildApiMockRequest(selected);
  const parts = [
    "curl",
    "-X",
    request.method,
    quoteCurlArg(request.url),
    "-H",
    quoteCurlArg("Accept: application/json"),
  ];

  if (request.body) {
    parts.push("-H", quoteCurlArg("Content-Type: application/json"), "--data-raw", quoteCurlArg(JSON.stringify(request.body)));
  }

  return parts.join(" ");
}

function renderApiMockHistory() {
  elements.apiMockHistorySummary.textContent = state.apiMockHistory.length
    ? `${state.apiMockHistory.length} 条最近请求`
    : "等待请求";
  elements.apiMockHistoryList.innerHTML = state.apiMockHistory.length
    ? state.apiMockHistory
        .map(
          (entry) => `
            <article class="api-history-item ${entry.tone}">
              <div>
                <strong>${escapeHtml(entry.method)} · ${escapeHtml(entry.label)}</strong>
                <span>${escapeHtml(entry.path)}</span>
              </div>
              <div>
                <strong>${escapeHtml(entry.statusLabel)}</strong>
                <span>${escapeHtml(entry.time)} · ${escapeHtml(entry.durationLabel)}</span>
              </div>
            </article>
          `
        )
        .join("")
    : `<div class="api-history-empty">暂无请求记录</div>`;
}

function addApiMockHistoryEntry(entry) {
  state.apiMockHistory = [
    {
      id: `api-history-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...entry,
      time: formatShortTime(new Date()).slice(-5),
    },
    ...state.apiMockHistory,
  ].slice(0, MAX_API_MOCK_HISTORY);
  renderApiMockHistory();
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function copyCurrentApiCurlCommand() {
  const selected = getApiMockEndpoints().find((endpoint) => endpoint.value === state.apiMockEndpoint) || getApiMockEndpoints()[0];
  const command = buildApiMockCurlCommand(selected);
  try {
    await copyTextToClipboard(command);
    showToast("cURL 已复制");
  } catch (error) {
    showToast("复制失败，请手动复制 cURL");
  }
}

async function fetchLiveApiMockResponse(selected, token) {
  const request = buildApiMockRequest(selected);
  const startedAt = window.performance.now();
  if (!request.url) {
    return;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 900);

  try {
    const response = await fetch(request.url, {
      method: request.method,
      headers: request.body ? { "Content-Type": "application/json" } : {},
      body: request.body ? JSON.stringify(request.body) : undefined,
      signal: controller.signal,
    });
    const payload = await response.json();
    const durationMs = Math.max(1, Math.round(window.performance.now() - startedAt));

    if (token !== apiMockRequestSeq) {
      return;
    }

    if (!response.ok || payload.ok === false) {
      throw new Error(payload.error?.message || `HTTP ${response.status}`);
    }

    elements.apiMockResponse.textContent = JSON.stringify(payload, null, 2);
    renderApiMockSourceStatus("live", "本地 Mock API 已连接", `${selected.method} ${request.url}`);
    addApiMockHistoryEntry({
      tone: "live",
      method: selected.method,
      label: selected.label,
      path: selected.path,
      statusLabel: `本地服务 · ${response.status}`,
      durationLabel: `${durationMs}ms`,
    });
  } catch (error) {
    if (token !== apiMockRequestSeq) {
      return;
    }

    const durationMs = Math.max(1, Math.round(window.performance.now() - startedAt));
    const errorName = error instanceof Error ? error.name : "";
    const errorMessage = error instanceof Error ? error.message : String(error);
    const fallbackReason = errorName === "AbortError" ? "请求超时" : errorMessage;
    renderApiMockSourceStatus("fallback", "静态 Demo 响应", `未连接本地服务，已回落到浏览器内样本：${fallbackReason}`);
    addApiMockHistoryEntry({
      tone: "fallback",
      method: selected.method,
      label: selected.label,
      path: selected.path,
      statusLabel: "静态回退",
      durationLabel: `${durationMs}ms`,
    });
  } finally {
    window.clearTimeout(timeout);
  }
}

function renderApiMockConsole() {
  const endpoints = getApiMockEndpoints();
  if (!endpoints.some((endpoint) => endpoint.value === state.apiMockEndpoint)) {
    state.apiMockEndpoint = endpoints[0].value;
  }

  const selected = endpoints.find((endpoint) => endpoint.value === state.apiMockEndpoint) || endpoints[0];
  const contract = getApiEndpointContract(selected);
  elements.apiMockBaseUrlInput.value = state.apiMockBaseUrl;
  elements.apiMockEndpointSelect.innerHTML = endpoints
    .map((endpoint) => `<option value="${endpoint.value}" ${endpoint.value === selected.value ? "selected" : ""}>${endpoint.method} · ${endpoint.label}</option>`)
    .join("");
  elements.apiMockStatus.textContent = `${selected.method} ${selected.path}`;
  elements.apiMockDescription.textContent = selected.description;
  elements.apiMockModelList.innerHTML = selected.models
    .map((model) => `<span>${model}</span>`)
    .join("");
  elements.apiContractSummary.innerHTML = `
    <span><strong>认证</strong>${escapeHtml(contract.auth)}</span>
    <span><strong>权限</strong>${escapeHtml(contract.permission)}</span>
    <span><strong>限流</strong>${escapeHtml(contract.rateLimit)}</span>
    <span><strong>路径</strong>${escapeHtml(selected.path)}</span>
  `;
  elements.apiContractRequest.innerHTML = renderApiContractRows(contract.request);
  elements.apiContractResponse.innerHTML = renderApiContractRows(contract.response);
  elements.apiContractErrors.innerHTML = renderApiContractRows(contract.errors);
  elements.apiMockCurlPreview.textContent = buildApiMockCurlCommand(selected);
  elements.apiMockResponse.textContent = JSON.stringify(buildStaticApiMockPayload(selected), null, 2);
  renderApiMockHistory();
  const token = ++apiMockRequestSeq;
  renderApiMockSourceStatus("loading", "正在连接本地 Mock API", `${selected.method} ${getApiMockBaseUrl()}${selected.path}`);
  fetchLiveApiMockResponse(selected, token);
}

function getJobTypeLabel(type) {
  const labels = {
    sync: "同步",
    import: "导入",
    "ai-report": "AI 报告",
    export: "导出",
    webhook: "Webhook",
  };
  return labels[type] || type;
}

function getJobStatusLabel(status) {
  const labels = {
    running: "运行中",
    success: "成功",
    warning: "待处理",
    failed: "失败",
  };
  return labels[status] || status;
}

function getJobProject(job) {
  return projects.find((project) => project.id === job.projectId);
}

function getFilteredAdminJobs() {
  return adminJobs.filter((job) => {
    const matchStatus = state.jobStatusFilter === "all" || job.status === state.jobStatusFilter;
    const matchType = state.jobTypeFilter === "all" || job.type === state.jobTypeFilter;
    return matchStatus && matchType;
  });
}

function addAdminJob({ type, projectId = state.currentProjectId, name, status = "success", duration = "0.8s", detail, error = "", retryable = false }) {
  const job = {
    id: `job-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    projectId,
    type,
    name,
    status,
    startedAt: formatShortTime(new Date()),
    duration,
    owner: `${type}-worker`,
    detail,
    error,
    retryable,
  };
  adminJobs.unshift(job);
  adminJobs = adminJobs.slice(0, 12);
  state.selectedJobId = job.id;
  persistDemoState();
  return job;
}

function renderJobSummary() {
  const counts = {
    running: adminJobs.filter((job) => job.status === "running").length,
    success: adminJobs.filter((job) => job.status === "success").length,
    warning: adminJobs.filter((job) => job.status === "warning").length,
    failed: adminJobs.filter((job) => job.status === "failed").length,
  };
  const cards = [
    ["运行中", counts.running, "running"],
    ["成功", counts.success, "success"],
    ["待处理", counts.warning, "warning"],
    ["失败", counts.failed, "failed"],
  ];

  elements.jobSummaryGrid.innerHTML = cards
    .map(
      ([label, value, tone]) => `
        <article class="job-summary-card ${tone}">
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `
    )
    .join("");
}

function renderJobDetail(jobs = getFilteredAdminJobs()) {
  const selected = jobs.find((job) => job.id === state.selectedJobId) || jobs[0] || adminJobs[0];

  if (!selected) {
    elements.jobDetailStatus.textContent = "无任务";
    elements.jobDetailPanel.innerHTML = `<div class="empty-state compact-empty">当前没有后台任务。</div>`;
    elements.retrySelectedJobButton.disabled = true;
    return;
  }

  state.selectedJobId = selected.id;
  const project = getJobProject(selected);
  elements.jobDetailStatus.textContent = getJobStatusLabel(selected.status);
  elements.retrySelectedJobButton.disabled = !selected.retryable;
  elements.retrySelectedJobButton.textContent = selected.retryable ? "重试当前任务" : "当前任务不可重试";
  elements.jobDetailPanel.innerHTML = `
    <div class="job-detail-card">
      <span class="job-status-pill ${selected.status}">${getJobStatusLabel(selected.status)}</span>
      <h4>${selected.name}</h4>
      <p>${project ? project.name : "已删除项目"} · ${getJobTypeLabel(selected.type)} · ${selected.owner}</p>
    </div>
    <div class="detail-grid">
      <div class="detail-item">
        <span>开始时间</span>
        <strong>${selected.startedAt}</strong>
      </div>
      <div class="detail-item">
        <span>耗时</span>
        <strong>${selected.duration}</strong>
      </div>
      <div class="detail-item">
        <span>是否可重试</span>
        <strong>${selected.retryable ? "可重试" : "不可重试"}</strong>
      </div>
      <div class="detail-item">
        <span>任务 ID</span>
        <strong>${selected.id}</strong>
      </div>
    </div>
    <div class="job-detail-note">
      <strong>排障说明</strong>
      <p>${selected.detail}</p>
      ${selected.error ? `<p class="job-error">错误原因：${selected.error}</p>` : `<p>当前任务没有错误信息。</p>`}
    </div>
  `;
}

function renderAdminJobs() {
  const jobs = getFilteredAdminJobs();
  renderJobSummary();

  if (!jobs.length) {
    elements.adminJobTable.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">当前筛选条件下没有任务。</td>
      </tr>
    `;
    renderJobDetail([]);
    return;
  }

  if (!jobs.some((job) => job.id === state.selectedJobId)) {
    state.selectedJobId = jobs[0].id;
  }

  elements.adminJobTable.innerHTML = jobs
    .map((job) => {
      const project = getJobProject(job);
      return `
        <tr class="job-row ${job.id === state.selectedJobId ? "is-selected" : ""}" data-job-id="${job.id}">
          <td>
            <strong>${job.name}</strong>
            <small>${job.id}</small>
          </td>
          <td>${project ? project.shortName : "已删除"}</td>
          <td>${getJobTypeLabel(job.type)}</td>
          <td><span class="job-status-pill ${job.status}">${getJobStatusLabel(job.status)}</span></td>
          <td>${job.startedAt}</td>
          <td>${job.duration}</td>
          <td>
            <button class="ghost-button compact view-job-button" data-job-id="${job.id}" type="button">查看</button>
          </td>
        </tr>
      `;
    })
    .join("");

  renderJobDetail(jobs);

  document.querySelectorAll(".view-job-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedJobId = button.dataset.jobId;
      renderAdminJobs();
      showToast("已打开任务详情");
    });
  });

  document.querySelectorAll(".job-row").forEach((row) => {
    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      state.selectedJobId = row.dataset.jobId;
      renderAdminJobs();
    });
  });
}

function retrySelectedJob() {
  if (!requirePermission("retryJobs", "重试后台任务")) {
    return;
  }

  const job = adminJobs.find((item) => item.id === state.selectedJobId);
  if (!job) {
    showToast("请先选择一个任务");
    return;
  }

  if (!job.retryable) {
    showToast("当前任务不可重试");
    return;
  }

  job.status = "success";
  job.startedAt = formatShortTime(new Date());
  job.duration = "重试完成";
  job.error = "";
  job.retryable = false;
  job.detail = `${job.detail} 已完成 Demo 重试，后续应写入审计日志。`;
  const project = getJobProject(job);
  if (project) {
    project.syncLog.unshift([formatShortTime(new Date()).slice(-5), `${job.name} 已由任务中心重试成功。`, "success"]);
    project.syncLog = project.syncLog.slice(0, 4);
  }
  state.jobStatusFilter = "all";
  state.jobTypeFilter = "all";
  elements.jobStatusFilter.value = "all";
  elements.jobTypeFilter.value = "all";
  state.selectedJobId = job.id;
  renderAll();
  showToast("任务已重试成功");
}

function normalizeCsvHeader(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[-_]+/g, " ");
}

function autoDetectCsvMapping(headers) {
  const mapping = {};
  headers.forEach((header) => {
    const normalized = normalizeCsvHeader(header);
    const target = Object.entries(csvFieldAliases).find(([, aliases]) =>
      aliases.some((alias) => normalizeCsvHeader(alias) === normalized)
    );
    mapping[header] = target ? target[0] : "ignore";
  });
  return mapping;
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  cells.push(current.trim());
  return cells.map((cell) => cell.replace(/^"|"$/g, ""));
}

function parseCsvText(text) {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.length) {
    return { headers: [], rows: [] };
  }

  const headers = parseCsvLine(lines[0]);
  const rows = lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce((record, header, index) => {
      record[header] = values[index] || "";
      return record;
    }, {});
  });

  return { headers, rows };
}

function renderCsvImportWorkspace() {
  const csvState = state.csvImport;
  const hasFile = csvState.headers.length > 0;

  elements.csvImportStatus.textContent = hasFile ? `${csvState.fileName} · ${csvState.rows.length} 行` : "等待文件";

  if (!hasFile) {
    elements.csvMappingTable.innerHTML = `
      <div class="import-result-empty">上传 CSV 后，系统会自动识别字段并在这里展示映射关系。</div>
    `;
  } else {
    elements.csvMappingTable.innerHTML = csvState.headers
      .map((header) => {
        const preview = csvState.rows[0]?.[header] || "无预览";
        const selected = csvState.mapping[header] || "ignore";
        return `
          <div class="mapping-row">
            <strong>${header}</strong>
            <span title="${preview}">${preview}</span>
            <select class="csv-field-select" data-header="${header}">
              ${csvTargetFields
                .map((field) => `<option value="${field.value}" ${field.value === selected ? "selected" : ""}>${field.label}</option>`)
                .join("")}
            </select>
          </div>
        `;
      })
      .join("");

    document.querySelectorAll(".csv-field-select").forEach((select) => {
      select.addEventListener("change", () => {
        state.csvImport.mapping[select.dataset.header] = select.value;
        state.csvImport.result = null;
        renderCsvImportResult();
      });
    });
  }

  renderCsvImportResult();
}

function getMappedTargets() {
  return Object.values(state.csvImport.mapping).filter((target) => target && target !== "ignore");
}

function getDuplicateMappedTargets() {
  const counts = getMappedTargets().reduce((acc, target) => {
    acc[target] = (acc[target] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts)
    .filter(([, count]) => count > 1)
    .map(([target]) => csvTargetFields.find((field) => field.value === target)?.label || target);
}

function getCsvQualityReport() {
  const csvState = state.csvImport;
  const mappedTargets = getMappedTargets();
  const errors = [];
  const warnings = [];
  const missingRequired = csvRequiredFields.filter((field) => !mappedTargets.includes(field));
  const optionalFields = ["price", "rating", "reviews", "sales", "revenue"];
  const missingOptional = optionalFields.filter((field) => !mappedTargets.includes(field));
  const duplicateTargets = getDuplicateMappedTargets();

  if (missingRequired.length) {
    const labels = missingRequired.map((field) => csvTargetFields.find((item) => item.value === field)?.label || field).join("、");
    errors.push(`缺少必要字段映射：${labels}`);
  }

  if (duplicateTargets.length) {
    warnings.push(`存在重复映射字段：${duplicateTargets.join("、")}，导入时将优先读取第一个匹配列。`);
  }

  if (missingOptional.length) {
    const labels = missingOptional.map((field) => csvTargetFields.find((item) => item.value === field)?.label || field).join("、");
    warnings.push(`缺少可选字段：${labels}，报告仍可生成，但价格、利润或评论判断会降低置信度。`);
  }

  let valid = 0;
  let invalid = 0;

  csvState.rows.forEach((row, index) => {
    const rowNumber = index + 2;
    const rowErrors = [];
    const asin = getMappedValue(row, "asin").trim().toUpperCase();
    const brand = getMappedValue(row, "brand").trim();
    const keywordLabel = getMappedValue(row, "keyword").trim();

    if (!/^[A-Z0-9]{10}$/.test(asin)) {
      rowErrors.push("ASIN 格式不正确");
    }

    if (!brand) {
      rowErrors.push("缺少品牌");
    }

    if (!keywordLabel) {
      rowErrors.push("缺少关键词");
    }

    if (mappedTargets.includes("price")) {
      const price = parseNumber(getMappedValue(row, "price"));
      if (price <= 0) {
        warnings.push(`第 ${rowNumber} 行价格为空或为 0，导入后会影响价格带判断。`);
      }
    }

    if (mappedTargets.includes("rating")) {
      const rating = parseNumber(getMappedValue(row, "rating"));
      if (rating > 5) {
        warnings.push(`第 ${rowNumber} 行评分超过 5，导入时会按 5 分封顶。`);
      }
    }

    if (rowErrors.length) {
      invalid += 1;
      errors.push(`第 ${rowNumber} 行：${rowErrors.join("、")}。`);
    } else {
      valid += 1;
    }
  });

  if (missingRequired.length) {
    valid = 0;
    invalid = csvState.rows.length;
  }

  return {
    total: csvState.rows.length,
    valid,
    invalid,
    errors,
    warnings: [...new Set(warnings)].slice(0, 6),
    mappedCount: mappedTargets.length,
    ignoredCount: csvState.headers.length - mappedTargets.length,
  };
}

function renderCsvQualityReport(report, mode = "preview") {
  const isPreview = mode === "preview";
  const hasErrors = report.errors.length > 0;
  const note = isPreview
    ? "这是导入前质量预检，不会写入项目；点击“确认导入”后才会更新竞品数据。"
    : hasErrors
      ? "导入已完成，但存在需要处理的错误行。"
      : "导入成功，已更新当前项目竞品数据和 CSV 数据源状态。";

  return `
    <div class="import-result-grid">
      <div class="import-result-card">
        <span>总行数</span>
        <strong>${report.total}</strong>
      </div>
      <div class="import-result-card">
        <span>${isPreview ? "预计有效" : "有效行"}</span>
        <strong>${report.valid}</strong>
      </div>
      <div class="import-result-card">
        <span>${isPreview ? "需处理" : "错误行"}</span>
        <strong>${report.invalid}</strong>
      </div>
      <div class="import-result-card">
        <span>已映射字段</span>
        <strong>${report.mappedCount ?? getMappedTargets().length}</strong>
      </div>
    </div>
    <p class="import-quality-note ${hasErrors ? "warning" : ""}">${note}</p>
    ${
      report.errors.length
        ? `<ul class="import-error-list">${report.errors.slice(0, 5).map((error) => `<li>${error}</li>`).join("")}</ul>`
        : ""
    }
    ${
      report.warnings?.length
        ? `<ul class="import-warning-list">${report.warnings.map((warning) => `<li>${warning}</li>`).join("")}</ul>`
        : ""
    }
    ${
      report.errors.length && !isPreview
        ? `<button class="ghost-button compact download-import-errors-button" type="button">下载错误明细</button>`
        : ""
    }
  `;
}

function renderCsvImportResult() {
  const result = state.csvImport.result;

  if (!result) {
    if (!state.csvImport.rows.length) {
      elements.csvImportResult.className = "import-result-empty";
      elements.csvImportResult.innerHTML = "请选择 CSV 文件或载入示例数据。";
      return;
    }

    elements.csvImportResult.className = "";
    elements.csvImportResult.innerHTML = renderCsvQualityReport(getCsvQualityReport(), "preview");
    return;
  }

  elements.csvImportResult.className = "";
  elements.csvImportResult.innerHTML = renderCsvQualityReport(result, result.preview ? "preview" : "result");

  const downloadButton = elements.csvImportResult.querySelector(".download-import-errors-button");
  if (downloadButton) {
    downloadButton.addEventListener("click", downloadCsvImportErrors);
  }
}

function buildCsvImportErrorMarkdown() {
  const result = state.csvImport.result;
  const project = getProject();
  const errors = result?.errors || [];
  const lines = [
    `# ${project.name} CSV 导入错误明细`,
    "",
    `- 文件：${state.csvImport.fileName || "未选择文件"}`,
    `- 总行数：${result?.total || 0}`,
    `- 有效行：${result?.valid || 0}`,
    `- 错误行：${result?.invalid || 0}`,
    "",
    "## 错误列表",
    "",
    ...(errors.length ? errors.map((error) => `- ${error}`) : ["- 暂无错误。"]),
  ];

  return lines.join("\n");
}

function downloadCsvImportErrors() {
  const result = state.csvImport.result;
  if (!result?.errors?.length) {
    showToast("当前没有错误明细可下载");
    return;
  }

  downloadTextFile(buildCsvImportErrorMarkdown(), `${getProject().shortName}-csv-import-errors.md`);
  showToast("CSV 错误明细已导出");
}

function loadCsvText(text, fileName) {
  const parsed = parseCsvText(text);
  state.csvImport = {
    fileName,
    headers: parsed.headers,
    rows: parsed.rows,
    mapping: autoDetectCsvMapping(parsed.headers),
    result: null,
  };

  renderCsvImportWorkspace();

  if (!parsed.headers.length) {
    showToast("CSV 文件为空，请检查文件内容");
    return;
  }

  showToast(`已读取 ${fileName}，请确认字段映射`);
}

function buildSampleCsv() {
  const project = getProject();
  const keyword = project.keywords[0]?.label || project.name;
  return [
    "ASIN,Brand,Keyword,Price,Rating,Reviews,Estimated Sales,Estimated Revenue",
    `B0SAMPLE01,NorthPaw,${keyword},32.99,4.4,428,1840,60701.60`,
    `B0SAMPLE02,PetNova,${keyword},46.99,4.5,918,2310,108546.90`,
    `B0SAMPLE03,FreshTail,${keyword},27.99,4.2,126,960,26870.40`,
    `B0SAMPLE04,HomePet,${keyword},58.99,4.6,2040,1680,99103.20`,
  ].join("\n");
}

function loadSampleCsv() {
  loadCsvText(buildSampleCsv(), `${getProject().shortName}-示例竞品.csv`);
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function buildCsvTemplate() {
  const project = getProject();
  const keyword = project.keywords[0]?.label || project.name;
  const rows = [
    ["ASIN", "Brand", "Keyword", "Price", "Rating", "Reviews", "Estimated Sales", "Estimated Revenue"],
    ["B0EXAMPLE1", "YourBrand", keyword, "39.99", "4.4", "320", "1500", "59985"],
    ["B0EXAMPLE2", "Competitor", keyword, "49.99", "4.5", "860", "2100", "104979"],
  ];
  return rows.map((row) => row.map(escapeCsvCell).join(",")).join("\n");
}

function downloadCsvTemplate() {
  downloadTextFile(buildCsvTemplate(), `${getProject().shortName}-competitor-import-template.csv`, "text/csv;charset=utf-8");
  addAdminJob({
    type: "export",
    name: "CSV 导入模板下载",
    status: "success",
    duration: "0.1s",
    detail: "已下载竞品导入模板，模板不包含用户原始业务数据。",
  });
  renderAdminJobs();
  showToast("CSV 模板已下载");
}

function previewCsvImport() {
  if (!requirePermission("importData", "CSV 质量预检")) {
    return;
  }

  if (!state.csvImport.rows.length) {
    state.csvImport.result = {
      total: 0,
      valid: 0,
      invalid: 0,
      mappedCount: 0,
      ignoredCount: 0,
      errors: ["请先选择 CSV 文件或载入示例 CSV。"],
      warnings: [],
      preview: true,
    };
    renderCsvImportWorkspace();
    showToast("请先选择 CSV 文件");
    return;
  }

  state.csvImport.result = {
    ...getCsvQualityReport(),
    preview: true,
  };
  renderCsvImportWorkspace();
  showToast("CSV 质量预检已刷新");
}

function getMappedValue(row, field) {
  const header = Object.entries(state.csvImport.mapping).find(([, target]) => target === field)?.[0];
  return header ? row[header] : "";
}

function parseNumber(value) {
  const normalized = String(value || "").replace(/[$,%\s,]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function ensureProjectKeyword(project, label) {
  const existing = project.keywords.find((keyword) => keyword.label.toLowerCase() === label.toLowerCase());
  if (existing) {
    return existing.value;
  }

  const value = normalizeKeywordValue(label, project.keywords.length);
  project.keywords.push({
    value,
    label,
    searchVolume: 12000,
    listings: 800,
    avgMonthlySales: 640,
  });
  return value;
}

function validateCsvMapping() {
  const mappedTargets = Object.values(state.csvImport.mapping);
  const missingFields = csvRequiredFields.filter((field) => !mappedTargets.includes(field));
  if (missingFields.length) {
    const labels = missingFields
      .map((field) => csvTargetFields.find((item) => item.value === field)?.label || field)
      .join("、");
    return `缺少必要字段映射：${labels}`;
  }
  return "";
}

function confirmCsvImport() {
  if (!requirePermission("importData", "确认导入 CSV")) {
    return;
  }

  const project = getProject();
  const csvState = state.csvImport;

  if (!csvState.rows.length) {
    state.csvImport.result = { total: 0, valid: 0, invalid: 0, mappedCount: 0, errors: ["请先选择 CSV 文件或载入示例 CSV。"], warnings: [] };
    addAdminJob({
      type: "import",
      name: "CSV 导入校验",
      status: "failed",
      duration: "0.1s",
      detail: "导入前未检测到可解析行，任务中心仅记录错误类型。",
      error: "未选择 CSV 文件",
      retryable: false,
    });
    renderCsvImportWorkspace();
    renderAdminJobs();
    showToast("请先选择 CSV 文件");
    return;
  }

  const mappingError = validateCsvMapping();
  if (mappingError) {
    state.csvImport.result = {
      ...getCsvQualityReport(),
      total: csvState.rows.length,
      valid: 0,
      invalid: csvState.rows.length,
      errors: [mappingError],
    };
    addAdminJob({
      type: "import",
      name: "CSV 字段映射校验",
      status: "failed",
      duration: "0.2s",
      detail: "字段映射缺少必要字段，未写入竞品数据。",
      error: mappingError,
      retryable: false,
    });
    renderCsvImportWorkspace();
    renderAdminJobs();
    showToast(mappingError);
    return;
  }

  const qualityReport = getCsvQualityReport();
  const errors = [];
  const importedCompetitors = [];

  csvState.rows.forEach((row, index) => {
    const rowNumber = index + 2;
    const asin = getMappedValue(row, "asin").trim().toUpperCase();
    const brand = getMappedValue(row, "brand").trim();
    const keywordLabel = getMappedValue(row, "keyword").trim();

    if (!/^[A-Z0-9]{10}$/.test(asin)) {
      errors.push(`第 ${rowNumber} 行 ASIN 格式不正确。`);
      return;
    }

    if (!brand) {
      errors.push(`第 ${rowNumber} 行缺少品牌。`);
      return;
    }

    if (!keywordLabel) {
      errors.push(`第 ${rowNumber} 行缺少关键词。`);
      return;
    }

    const price = parseNumber(getMappedValue(row, "price"));
    const rating = Math.min(5, parseNumber(getMappedValue(row, "rating")));
    const reviews = parseNumber(getMappedValue(row, "reviews"));
    const sales = parseNumber(getMappedValue(row, "sales"));
    const revenue = parseNumber(getMappedValue(row, "revenue")) || price * sales;
    const keywordValue = ensureProjectKeyword(project, keywordLabel);

    importedCompetitors.push(
      makeCompetitor(
        brand,
        asin,
        keywordValue,
        price,
        rating,
        reviews,
        sales,
        revenue,
        Math.max(-8, Math.min(24, sales ? sales / 240 : 0)),
        "CSV导入",
        true,
        "FBA",
        false
      )
    );
  });

  importedCompetitors.forEach((competitor) => {
    const existingIndex = project.competitors.findIndex((item) => item.asin === competitor.asin);
    if (existingIndex >= 0) {
      project.competitors[existingIndex] = {
        ...project.competitors[existingIndex],
        ...competitor,
      };
    } else {
      project.competitors.push(competitor);
    }
  });

  const valid = importedCompetitors.length;
  const invalid = csvState.rows.length - valid;
  state.csvImport.result = {
    total: csvState.rows.length,
    valid,
    invalid,
    errors,
    warnings: qualityReport.warnings,
    mappedCount: qualityReport.mappedCount,
    ignoredCount: qualityReport.ignoredCount,
  };
  addAdminJob({
    type: "import",
    name: "CSV 竞品数据导入",
    status: invalid ? "warning" : "success",
    duration: "0.8s",
    detail: `解析 ${csvState.rows.length} 行，写入 ${valid} 行竞品数据。`,
    error: errors[0] || "",
    retryable: invalid > 0,
  });

  if (valid > 0) {
    const now = new Date();
    const csvSource = project.sources.find((source) => source.id === "csv-upload");
    project.status = "监控中";
    project.sampleSize = project.competitors.length;
    project.lastUpdated = now.toISOString();
    state.lastUpdated = now;
    state.normalReportGenerated = false;
    state.normalReportGeneratedAt = null;
    state.selectedCompetitorAsin = importedCompetitors[0]?.asin || "";

    if (csvSource) {
      csvSource.status = "connected";
      csvSource.records = `${valid} 行`;
      csvSource.latency = "本地";
      csvSource.lastSync = formatShortTime(now);
    }

    project.syncLog.unshift([formatShortTime(now).slice(-5), `CSV 导入完成：有效 ${valid} 行，错误 ${invalid} 行。`, invalid ? "warning" : "success"]);
    project.syncLog = project.syncLog.slice(0, 4);
    renderFilterOptions();
    syncControlValues();
    renderAll();
    renderCsvImportWorkspace();
    showToast(`CSV 导入完成：有效 ${valid} 行`);
    return;
  }

  renderCsvImportWorkspace();
  showToast("CSV 导入失败，请检查字段和数据格式");
}

function normalizeSeries(series) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  return series.map((value) => (max === min ? 50 : ((value - min) / (max - min)) * 72 + 14));
}

function buildPath(series, width, height) {
  const points = normalizeSeries(series).map((value, index) => {
    const x = (index / (series.length - 1)) * width;
    const y = height - (value / 100) * height;
    return [x, y];
  });

  return {
    line: points.map((point, index) => `${index === 0 ? "M" : "L"} ${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(" "),
    area: `M 0 ${height} ${points.map((point) => `L ${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(" ")} L ${width} ${height} Z`,
    points,
  };
}

function renderLineChart(target, primary, secondary) {
  const width = 760;
  const height = 260;
  const primaryPath = buildPath(primary, width, height);
  const secondaryPath = buildPath(secondary, width, height);
  const gridLines = [0.2, 0.4, 0.6, 0.8]
    .map((position) => `<line class="grid-line" x1="0" y1="${height * position}" x2="${width}" y2="${height * position}" />`)
    .join("");
  const labels = months
    .filter((_, index) => index % 2 === 0)
    .map((month, index) => `<text class="axis-label" x="${index * 138}" y="${height + 25}">${month}</text>`)
    .join("");

  target.innerHTML = `
    <svg class="line-chart" viewBox="0 0 ${width} ${height + 34}" role="img" aria-label="市场趋势图">
      <defs>
        <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#2e8c74" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#2e8c74" stop-opacity="0" />
        </linearGradient>
      </defs>
      ${gridLines}
      <path class="chart-area" fill="url(#areaGradient)" d="${primaryPath.area}" />
      <path class="chart-line secondary" stroke="#d99b32" d="${secondaryPath.line}" />
      <path class="chart-line" stroke="#2f6b4f" d="${primaryPath.line}" />
      ${primaryPath.points
        .filter((_, index) => index % 3 === 0)
        .map((point) => `<circle class="chart-dot" cx="${point[0]}" cy="${point[1]}" r="4" fill="#2f6b4f" />`)
        .join("")}
      ${labels}
    </svg>
  `;
}

function getDistribution(items, type) {
  if (type === "price") {
    return [
      { label: "$10-30", count: items.filter((item) => item.price < 30).length },
      { label: "$30-50", count: items.filter((item) => item.price >= 30 && item.price <= 50).length },
      { label: "$50-70", count: items.filter((item) => item.price > 50 && item.price <= 70).length },
      { label: "$70+", count: items.filter((item) => item.price > 70).length },
    ];
  }

  return [
    { label: "1-100", count: items.filter((item) => item.reviews < 100).length },
    { label: "100-500", count: items.filter((item) => item.reviews >= 100 && item.reviews < 500).length },
    { label: "500-5000", count: items.filter((item) => item.reviews >= 500 && item.reviews < 5000).length },
    { label: "5000+", count: items.filter((item) => item.reviews >= 5000).length },
  ];
}

function renderBars(target, items, type) {
  if (!items.length) {
    target.innerHTML = `<div class="empty-state">当前筛选没有可用于分布图的数据，请清空筛选或放宽条件。</div>`;
    return;
  }

  const distribution = getDistribution(items, type);
  const max = Math.max(...distribution.map((item) => item.count), 1);

  target.innerHTML = distribution
    .map((item) => {
      const percent = (item.count / max) * 100;
      const share = items.length ? (item.count / items.length) * 100 : 0;

      return `
        <div class="bar-row">
          <span>${item.label}</span>
          <div class="bar-track">
            <i class="bar-fill" style="width: ${percent}%"></i>
          </div>
          <strong class="bar-value">${item.count}款</strong>
          <small>${share.toFixed(0)}%</small>
        </div>
      `;
    })
    .join("");
}

function getAlertAction(project, alertId) {
  getProjectSettings(project);
  return project.alertActions[alertId] || {};
}

function withAlertAction(project, alert) {
  const action = getAlertAction(project, alert.id);
  return {
    ...alert,
    projectId: project.id,
    createdAt: alert.createdAt || project.lastUpdated,
    status: action.status || "open",
    handledAt: action.handledAt || "",
    handledBy: action.handledBy || "",
  };
}

function buildAlertEvents(project = getProject(), items = getFilteredCompetitors()) {
  const stats = getMarketStats(items);
  const thresholds = getProjectSettings(project);
  const topMover = [...items].sort((a, b) => b.trend - a.trend)[0];
  const firstDemand = project.searchDemand[0] || 0;
  const latestDemand = project.searchDemand[project.searchDemand.length - 1] || firstDemand;
  const demandGrowthRate = firstDemand ? ((latestDemand - firstDemand) / firstDemand) * 100 : 0;
  const topKeyword = project.keywords.reduce((best, keyword) => (keyword.searchVolume > (best?.searchVolume || 0) ? keyword : best), null);
  const priceGap = items.length ? Math.max(...items.map((item) => item.price)) - Math.min(...items.map((item) => item.price)) : 0;
  const minPrice = items.length ? Math.min(...items.map((item) => item.price || 0).filter(Boolean)) : 0;
  const priceGapRate = minPrice ? (priceGap / minPrice) * 100 : 0;
  const highReviewCount = items.filter((item) => item.reviews >= 5000).length;
  const lowRatingItems = items.filter((item) => item.rating <= 4.5 - thresholds.ratingDrop);
  const unhealthySources = project.sources.filter((source) => source.status !== "connected");
  const alerts = [];

  if (!items.length) {
    alerts.push({
      id: "market-no-sample",
      type: "market",
      severity: "medium",
      title: "当前筛选无样本",
      body: "筛选条件下没有可用竞品样本，图表和报告不能形成可靠结论。",
      metric: "0 个样本",
      rule: "筛选后样本数 = 0",
      recommendation: "清空品牌、关键词或价格带筛选后重新查看。",
    });
  }

  unhealthySources.forEach((source) => {
    alerts.push({
      id: `source-${source.id}`,
      type: "source",
      severity: source.status === "paused" ? "high" : "medium",
      title: `${source.name} 数据源异常`,
      body: `${source.coverage} 当前状态为 ${source.status}，最近同步为 ${source.lastSync}，自动结论需要降低置信度。`,
      metric: `${source.records} · ${source.latency}`,
      rule: "数据源状态不是 connected",
      recommendation: source.id === "csv-upload" ? "补传最新 CSV 后重新生成快照。" : "检查授权、令牌或接口额度后重新同步。",
    });
  });

  if (stats.topBrand && stats.topShare >= 45) {
    alerts.push({
      id: "market-top-share",
      type: "market",
      severity: stats.topShare >= 60 ? "high" : "medium",
      title: "头部品牌份额偏高",
      body: `${stats.topBrand.brand} 在当前样本中贡献 ${stats.topShare.toFixed(1)}% 销售额，新进入者不宜直接硬碰硬。`,
      metric: `${stats.topShare.toFixed(1)}% 头部份额`,
      rule: "Top 品牌销售额占比 >= 45%",
      recommendation: "优先拆解头部品牌的主图、视频、Coupon 和差评痛点，寻找细分定位。",
    });
  }

  if (priceGapRate > thresholds.priceChange) {
    alerts.push({
      id: "price-gap",
      type: "price",
      severity: priceGapRate >= thresholds.priceChange * 2 ? "high" : "medium",
      title: "价格带分化超过阈值",
      body: `当前样本最大价差约 $${priceGap.toFixed(0)}，相对低价样本差异 ${priceGapRate.toFixed(0)}%，超过项目阈值 ${thresholds.priceChange}%。`,
      metric: `${priceGapRate.toFixed(0)}% 价差`,
      rule: `相对价差 > ${thresholds.priceChange}%`,
      recommendation: "分别评估低价走量、中价差异化和高价品牌溢价，不要只用平均价判断进入策略。",
    });
  }

  if (highReviewCount >= 3 || highReviewCount > items.length / 2) {
    alerts.push({
      id: "review-threshold",
      type: "review",
      severity: highReviewCount > items.length / 2 ? "high" : "medium",
      title: "评论门槛偏高",
      body: `${highReviewCount} 个竞品评论数超过 5000，冷启动期需要更强卖点、视频内容或更明确的低门槛切入策略。`,
      metric: `${highReviewCount}/${items.length || 0} 个高评论样本`,
      rule: "5000+ 评论样本 >= 3 或占比超过 50%",
      recommendation: "优先寻找低评论高增长样本，作为新品进入的参考对象。",
    });
  }

  if (lowRatingItems.length >= 2) {
    alerts.push({
      id: "rating-risk",
      type: "rating",
      severity: lowRatingItems.length > items.length / 2 ? "high" : "low",
      title: "评分口碑存在可切入缺口",
      body: `${lowRatingItems.length} 个样本评分低于 ${(4.5 - thresholds.ratingDrop).toFixed(1)}，可能存在清洗、噪音、续航或材质体验缺口。`,
      metric: `${lowRatingItems.length} 个低评分样本`,
      rule: `评分 <= ${(4.5 - thresholds.ratingDrop).toFixed(1)}`,
      recommendation: "结合差评内容补充痛点标签，再决定是否把口碑缺口写入选品报告。",
    });
  }

  if (topMover && topMover.trend >= thresholds.reviewGrowth) {
    alerts.push({
      id: `growth-${topMover.asin}`,
      type: "growth",
      severity: "low",
      title: "竞品增长明显",
      body: `${topMover.brand} 最近趋势增长 ${topMover.trend.toFixed(1)}%，可能正在通过视频、Coupon 或关键词投放抢占流量。`,
      metric: `${topMover.trend.toFixed(1)}% 趋势增长`,
      rule: `竞品趋势增长 >= ${thresholds.reviewGrowth}%`,
      recommendation: "打开竞品详情，复核其价格、评论、履约方式和内容资产。",
    });
  }

  if (demandGrowthRate >= thresholds.keywordHeat) {
    alerts.push({
      id: "keyword-heat",
      type: "growth",
      severity: demandGrowthRate >= thresholds.keywordHeat * 2 ? "medium" : "low",
      title: "关键词热度上升",
      body: `${topKeyword ? topKeyword.label : "核心关键词"} 所在市场搜索热度较周期初增长 ${demandGrowthRate.toFixed(1)}%，可能进入需求升温窗口。`,
      metric: `${demandGrowthRate.toFixed(1)}% 搜索热度增长`,
      rule: `搜索热度增长 >= ${thresholds.keywordHeat}%`,
      recommendation: "复核关键词点击份额、广告 CPC 和视频内容覆盖，判断是否需要提前布局。",
    });
  }

  return alerts
    .map((alert) => withAlertAction(project, alert))
    .sort((a, b) => alertSeverityRank[b.severity] - alertSeverityRank[a.severity] || a.title.localeCompare(b.title, "zh-CN"));
}

function getFilteredAlertEvents() {
  return buildAlertEvents().filter((alert) => {
    const matchStatus = state.alertStatusFilter === "all" || alert.status === state.alertStatusFilter;
    const matchType = state.alertTypeFilter === "all" || alert.type === state.alertTypeFilter;
    return matchStatus && matchType;
  });
}

function renderAlerts(items) {
  const project = getProject();
  const alerts = buildAlertEvents(project, items);

  if (!alerts.length) {
    elements.alertList.innerHTML = `
      <li class="alert-item">
        <strong>暂无异常</strong>
        <p>当前筛选下数据源、价格带、评论门槛和增长信号都在基础阈值内。</p>
      </li>
    `;
    return;
  }

  elements.alertList.innerHTML = alerts
    .slice(0, 5)
    .map(
      (alert) => `
        <li class="alert-item ${alert.severity === "high" || alert.severity === "medium" ? "high" : ""}">
          <strong>${alert.title}</strong>
          <p>${alert.body}</p>
        </li>
      `
    )
    .join("");
}

function renderAlertCenter() {
  const allAlerts = buildAlertEvents();
  const filteredAlerts = getFilteredAlertEvents();
  const openAlerts = allAlerts.filter((alert) => alert.status === "open");
  const highAlerts = openAlerts.filter((alert) => alert.severity === "high").length;
  const sourceAlerts = openAlerts.filter((alert) => alert.type === "source").length;
  const handledAlerts = allAlerts.filter((alert) => alert.status !== "open").length;

  elements.alertStatusFilter.value = state.alertStatusFilter;
  elements.alertTypeFilter.value = state.alertTypeFilter;

  elements.alertCenterSummary.innerHTML = [
    ["待处理", openAlerts.length, "需要确认或补数据的提醒"],
    ["高风险", highAlerts, "优先处理数据源或头部集中风险"],
    ["数据源", sourceAlerts, "授权、令牌、CSV 或同步异常"],
    ["已处理", handledAlerts, "已确认或已忽略的提醒"],
  ]
    .map(
      ([label, value, helper]) => `
        <article class="alert-summary-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${helper}</small>
        </article>
      `
    )
    .join("");

  if (!filteredAlerts.some((alert) => alert.id === state.selectedAlertId)) {
    state.selectedAlertId = filteredAlerts[0]?.id || "";
  }

  if (!filteredAlerts.length) {
    elements.alertEventList.innerHTML = `
      <div class="empty-state compact-empty">当前筛选下没有提醒。可以切换状态或类型查看历史处理结果。</div>
    `;
    renderAlertDetail(null);
    return;
  }

  elements.alertEventList.innerHTML = filteredAlerts
    .map(
      (alert) => `
        <article class="alert-event-card ${alert.severity} ${alert.status === "open" ? "is-open" : ""} ${alert.id === state.selectedAlertId ? "is-selected" : ""}" data-alert-id="${alert.id}">
          <div>
            <span class="alert-event-meta">${alertTypeLabels[alert.type]} · ${alertSeverityLabels[alert.severity]} · ${alertStatusLabels[alert.status]}</span>
            <strong>${alert.title}</strong>
            <p>${alert.body}</p>
          </div>
          <button class="ghost-button compact view-alert-button" data-alert-id="${alert.id}" type="button">查看</button>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".view-alert-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedAlertId = button.dataset.alertId;
      renderAlertCenter();
      showToast("已打开提醒详情");
    });
  });

  document.querySelectorAll(".alert-event-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      state.selectedAlertId = card.dataset.alertId;
      renderAlertCenter();
    });
  });

  renderAlertDetail(filteredAlerts.find((alert) => alert.id === state.selectedAlertId) || filteredAlerts[0]);
}

function renderAlertDetail(alert) {
  if (!alert) {
    elements.alertDetailStatus.textContent = "无提醒";
    elements.alertDetailPanel.innerHTML = `
      <div class="empty-state compact-empty">请选择一条提醒查看触发规则和建议动作。</div>
    `;
    elements.ackAlertButton.disabled = true;
    elements.ignoreAlertButton.disabled = true;
    elements.resetAlertButton.disabled = true;
    return;
  }

  const handledText = alert.handledAt
    ? `${alertStatusLabels[alert.status]} · ${alert.handledBy || "未知角色"} · ${formatShortTime(new Date(alert.handledAt))}`
    : "尚未处理";

  elements.alertDetailStatus.textContent = alertStatusLabels[alert.status];
  elements.alertDetailPanel.innerHTML = `
    <div class="alert-detail-card ${alert.severity}">
      <span>${alertTypeLabels[alert.type]} · ${alertSeverityLabels[alert.severity]}</span>
      <h4>${alert.title}</h4>
      <p>${alert.body}</p>
    </div>
    <div class="alert-detail-note">
      <strong>触发指标</strong>
      <p>${alert.metric}</p>
    </div>
    <div class="alert-detail-note">
      <strong>触发规则</strong>
      <p>${alert.rule}</p>
    </div>
    <div class="alert-detail-note">
      <strong>建议动作</strong>
      <p>${alert.recommendation}</p>
    </div>
    <div class="alert-detail-note">
      <strong>处理记录</strong>
      <p>${handledText}</p>
    </div>
  `;
  elements.ackAlertButton.disabled = alert.status === "acknowledged";
  elements.ignoreAlertButton.disabled = alert.status === "ignored";
  elements.resetAlertButton.disabled = alert.status === "open";
}

function updateSelectedAlertStatus(status) {
  if (!requirePermission("manageAlerts", status === "open" ? "恢复异常提醒" : "处理异常提醒")) {
    return;
  }

  const project = getProject();
  getProjectSettings(project);
  const alert = buildAlertEvents().find((item) => item.id === state.selectedAlertId);
  if (!alert) {
    showToast("请先选择一条提醒");
    return;
  }

  if (status === "open") {
    delete project.alertActions[alert.id];
  } else {
    project.alertActions[alert.id] = {
      status,
      handledAt: new Date().toISOString(),
      handledBy: getCurrentRole().label,
    };
  }

  const statusLabel = alertStatusLabels[status];
  project.syncLog.unshift([formatShortTime(new Date()).slice(-5), `异常提醒已更新：${alert.title} -> ${statusLabel}。`, "success"]);
  project.syncLog = project.syncLog.slice(0, 4);
  addAdminJob({
    type: "sync",
    name: "异常提醒处理",
    status: "success",
    duration: "0.1s",
    detail: `${alert.title} 已标记为 ${statusLabel}，当前为 Demo 本地状态。`,
  });
  renderAll();
  showToast(`提醒已标记为${statusLabel}`);
}

function getCurrentPlan() {
  return subscriptionPlans[state.subscriptionPlan] || subscriptionPlans.growth;
}

function getBillableMembers() {
  return workspaceMembers.filter((member) => member.status !== "removed");
}

function getSeatLimit() {
  return getCurrentPlan().limits.members;
}

function getUsageModel() {
  const reportCount = projects.reduce((sum, project) => sum + (project.reportHistory?.length || 0), 0);
  const autoReportCount = projects.reduce(
    (sum, project) => sum + (project.reportHistory || []).filter((report) => report.type === "auto").length,
    0
  );
  const aiJobCount = adminJobs.filter((job) => job.type === "ai-report").length;
  const syncJobCount = adminJobs.filter((job) => job.type === "sync" || job.type === "import").length;
  const exportJobCount = adminJobs.filter((job) => job.type === "export").length;
  const webhookJobCount = adminJobs.filter((job) => job.type === "webhook").length;
  const estimatedApiCalls = Math.max(180, adminJobs.length * 24 + reportCount * 10 + webhookJobCount * 60);
  const maxRetention = Math.max(
    ...projects.map((project) => Number.parseInt(project.retention, 10)).filter((value) => Number.isFinite(value)),
    0
  );

  return {
    projects: projects.length,
    aiReports: Math.max(autoReportCount, aiJobCount),
    dataRefreshes: syncJobCount,
    exports: exportJobCount,
    apiCalls: estimatedApiCalls,
    members: getBillableMembers().length,
    retentionDays: maxRetention,
  };
}

function getUsageRows() {
  const usage = getUsageModel();
  const plan = getCurrentPlan();
  return [
    ["projects", "项目数", usage.projects, plan.limits.projects, "当前工作区已创建的分析项目数量。"],
    ["aiReports", "AI/自动报告", usage.aiReports, plan.limits.aiReports, "普通报告和自动选品报告会占用报告额度。"],
    ["dataRefreshes", "数据刷新", usage.dataRefreshes, plan.limits.dataRefreshes, "同步、导入和刷新任务会计入本周期刷新次数。"],
    ["exports", "报告导出", usage.exports, plan.limits.exports, "Markdown、PPT Demo、Excel/PDF 导出会计入导出次数。"],
    ["apiCalls", "API 调用", usage.apiCalls, plan.limits.apiCalls, "开放能力、Webhook 和接口读取会消耗 API 调用额度。"],
    ["members", "成员席位", usage.members, plan.limits.members, "Demo 当前固定展示管理员、分析师、只读成员 3 个席位。"],
  ].map(([id, label, value, limit, helper]) => ({
    id,
    label,
    value,
    limit,
    helper,
    percent: limit ? Math.round((value / limit) * 100) : 0,
  }));
}

function getUsageTone(percent) {
  if (percent >= 100) {
    return "danger";
  }
  if (percent >= 80) {
    return "warning";
  }
  return "safe";
}

function renderBillingUsage() {
  const plan = getCurrentPlan();
  const usage = getUsageModel();
  const rows = getUsageRows();
  const riskyRows = rows.filter((row) => row.percent >= 80);
  const capabilityItems = [
    ["Markdown 导出", plan.capabilities.markdown, "适合快速沉淀报告和发给团队评审。"],
    ["PPT Demo 导出", plan.capabilities.pptDemo, "适合演示汇报结构，不等同生产级 PPT 服务。"],
    ["PDF 导出", plan.capabilities.pdf, "生产版可用于客户交付和归档。"],
    ["Excel 导出", plan.capabilities.excel, "适合继续在表格中做二次分析。"],
    ["Webhook 推送", plan.capabilities.webhook, "可把报告和提醒同步到外部系统。"],
    ["自动更新", plan.capabilities.autoRefresh, "支持按日或按周刷新项目数据。"],
  ];

  elements.billingPlanName.textContent = `${plan.label} · ${plan.price}`;
  elements.billingPlanDescription.textContent = plan.description;
  elements.billingStatus.textContent = state.billingStatus;
  elements.billingRenewal.textContent = state.billingStatus === "正常" ? "下次续费：2026-05-29" : "支付异常：请更新付款方式";
  elements.upgradePlanButton.disabled = state.subscriptionPlan === "pro";
  elements.restorePlanButton.disabled = state.subscriptionPlan === "growth";
  elements.usageCycleLabel.textContent = `当前周期 · ${formatShortTime(new Date())}`;

  elements.usageSummaryGrid.innerHTML = [
    ["当前套餐", plan.label, plan.price],
    ["项目额度", `${usage.projects}/${plan.limits.projects}`, "已创建项目 / 可用项目"],
    ["报告额度", `${usage.aiReports}/${plan.limits.aiReports}`, "本周期 AI/自动报告"],
    ["快照保留", `${plan.limits.retentionDays} 天`, `当前项目最高设置 ${usage.retentionDays} 天`],
  ]
    .map(
      ([label, value, helper]) => `
        <article class="usage-summary-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${helper}</small>
        </article>
      `
    )
    .join("");

  elements.usageMeterList.innerHTML = rows
    .map((row) => {
      const tone = getUsageTone(row.percent);
      return `
        <article class="usage-meter ${tone}">
          <div class="usage-meter-head">
            <strong>${row.label}</strong>
            <span>${formatNumber(row.value)} / ${formatNumber(row.limit)}</span>
          </div>
          <div class="usage-track">
            <i style="width: ${Math.min(row.percent, 100)}%"></i>
          </div>
          <p>${row.helper}</p>
        </article>
      `;
    })
    .join("");

  const enabledExports = capabilityItems.filter(([, enabled]) => enabled).map(([label]) => label);
  elements.exportCapabilitySummary.textContent = `${enabledExports.length}/${capabilityItems.length} 项可用`;
  elements.exportCapabilityList.innerHTML = capabilityItems
    .map(
      ([label, enabled, helper]) => `
        <div class="capability-row ${enabled ? "enabled" : "disabled"}">
          <span>${label}</span>
          <strong>${enabled ? "可用" : "需升级"}</strong>
          <small>${helper}</small>
        </div>
      `
    )
    .join("");

  elements.billingRiskSummary.textContent = riskyRows.length ? `${riskyRows.length} 项接近或超过额度` : "额度健康";
  elements.billingRiskList.innerHTML = [
    ...(state.billingStatus === "正常"
      ? []
      : [
          {
            tone: "danger",
            title: "支付状态异常",
            body: "真实产品中应暂停高成本任务，例如 AI 报告、自动刷新和批量导出，但不应删除历史数据。",
          },
        ]),
    ...riskyRows.map((row) => ({
      tone: getUsageTone(row.percent),
      title: `${row.label}用量偏高`,
      body: `${row.label}已使用 ${row.percent}%，建议升级套餐或清理低价值项目，避免影响后续高成本任务。`,
    })),
    ...(riskyRows.length || state.billingStatus !== "正常"
      ? []
      : [
          {
            tone: "safe",
            title: "当前用量健康",
            body: "项目数、报告、刷新、导出和 API 调用都在当前套餐范围内，可以继续推进 Demo 评审。",
          },
        ]),
  ]
    .map(
      (item) => `
        <article class="billing-risk-card ${item.tone}">
          <strong>${item.title}</strong>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function updateSubscriptionPlan(nextPlan) {
  if (!requirePermission("manageBilling", "管理套餐和用量")) {
    return;
  }

  if (!subscriptionPlans[nextPlan]) {
    showToast("目标套餐不存在");
    return;
  }

  state.subscriptionPlan = nextPlan;
  state.billingStatus = "正常";
  addAdminJob({
    type: "sync",
    name: "套餐用量配置更新",
    status: "success",
    duration: "0.2s",
    detail: `Demo 套餐已切换为 ${subscriptionPlans[nextPlan].label}，真实产品中应写入 Subscription 和 UsageRecord。`,
  });
  renderAll();
  showToast(`已切换到 ${subscriptionPlans[nextPlan].label} 套餐`);
}

function getMemberRoleLabel(role) {
  return memberRoleLabels[role] || role;
}

function getMemberStatusLabel(status) {
  return memberStatusLabels[status] || status;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setMemberError(message) {
  elements.memberInviteError.textContent = message;
  elements.memberInviteError.classList.toggle("is-visible", Boolean(message));
}

function clearMemberError() {
  setMemberError("");
}

function getActiveAdminCount() {
  return getBillableMembers().filter((member) => member.role === "admin").length;
}

function renderMemberManagement() {
  const members = getBillableMembers();
  const plan = getCurrentPlan();
  const seatLimit = getSeatLimit();
  const activeCount = members.filter((member) => member.status === "active").length;
  const invitedCount = members.filter((member) => member.status === "invited").length;
  const canManageMembers = hasPermission("manageMembers");
  const seatPercent = seatLimit ? Math.round((members.length / seatLimit) * 100) : 0;
  const seatTone = getUsageTone(seatPercent);

  elements.memberSummaryGrid.innerHTML = [
    ["成员总数", `${members.length}/${seatLimit}`, `${plan.label} 套餐席位`],
    ["已加入", activeCount, "可以查看或操作工作区"],
    ["待接受邀请", invitedCount, "Demo 不发送真实邮件"],
    ["当前权限", canManageMembers ? "可管理" : "只读", getCurrentRole().label],
  ]
    .map(
      ([label, value, helper]) => `
        <article class="member-summary-card ${seatTone}">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${helper}</small>
        </article>
      `
    )
    .join("");

  elements.memberListSummary.textContent = `${members.length} 位成员 · ${getCurrentRole().label}`;
  elements.memberSeatStatus.textContent = `${members.length} / ${seatLimit}`;
  elements.memberSeatHint.textContent =
    members.length >= seatLimit
      ? `${plan.label} 套餐席位已满，升级 Pro 或移除闲置成员后可继续邀请。`
      : `还可邀请 ${seatLimit - members.length} 位成员，邀请会占用席位。`;

  elements.inviteMemberForm.classList.toggle("is-locked", !canManageMembers);

  elements.memberList.innerHTML = members
    .map((member) => {
      const isLastAdmin = member.role === "admin" && getActiveAdminCount() <= 1;
      const roleOptions = Object.keys(memberRoleLabels)
        .map(
          (role) => `
            <option value="${role}" ${member.role === role ? "selected" : ""}>${getMemberRoleLabel(role)}</option>
          `
        )
        .join("");

      return `
        <article class="member-card" data-member-id="${member.id}" data-member-email="${escapeHtml(member.email)}">
          <div>
            <div class="member-card-title">
              <strong>${escapeHtml(member.name)}</strong>
              <span class="tiny-label">${getMemberStatusLabel(member.status)}</span>
            </div>
            <div class="member-card-meta">
              <span>${escapeHtml(member.email)}</span>
              <span>${getMemberRoleLabel(member.role)}</span>
              <span>加入：${escapeHtml(member.joinedAt || "待接受")}</span>
              <span>活跃：${escapeHtml(member.lastActive || "尚未登录")}</span>
            </div>
          </div>
          <div class="member-actions">
            <select class="member-role-select" data-member-id="${member.id}" ${canManageMembers && !isLastAdmin ? "" : "disabled"}>
              ${roleOptions}
            </select>
            <button class="ghost-button compact remove-member-button" data-member-id="${member.id}" type="button" ${canManageMembers && !isLastAdmin ? "" : "disabled"}>移除</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleInviteMember(event) {
  event.preventDefault();
  clearMemberError();

  if (!requirePermission("manageMembers", "邀请团队成员")) {
    setMemberError("当前角色不能邀请或管理成员。");
    return;
  }

  const name = elements.memberNameInput.value.trim();
  const email = elements.memberEmailInput.value.trim().toLowerCase();
  const role = elements.memberRoleInput.value;

  if (!name) {
    setMemberError("请填写成员姓名。");
    return;
  }
  if (!isValidEmail(email)) {
    setMemberError("请填写有效邮箱，例如 name@example.com。");
    return;
  }
  if (!memberRoleLabels[role]) {
    setMemberError("请选择有效角色。");
    return;
  }
  if (workspaceMembers.some((member) => member.email.toLowerCase() === email && member.status !== "removed")) {
    setMemberError("该邮箱已经在当前工作区中。");
    return;
  }
  if (getBillableMembers().length >= getSeatLimit()) {
    setMemberError(`${getCurrentPlan().label} 套餐席位已满，请升级套餐或先移除闲置成员。`);
    return;
  }

  workspaceMembers.push({
    id: `member-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name,
    email,
    role,
    status: "invited",
    joinedAt: "",
    lastActive: "等待接受邀请",
  });

  addAdminJob({
    type: "sync",
    name: "团队成员邀请",
    status: "success",
    duration: "0.1s",
    detail: `已模拟邀请 ${email} 加入工作区，真实产品中应发送邮件并写入 Membership。`,
  });
  elements.inviteMemberForm.reset();
  renderAll();
  showToast(`已模拟发送邀请：${email}`);
}

function updateMemberRole(memberId, nextRole) {
  if (!requirePermission("manageMembers", "调整成员角色")) {
    renderMemberManagement();
    return;
  }

  const member = workspaceMembers.find((item) => item.id === memberId);
  if (!member || !memberRoleLabels[nextRole]) {
    showToast("成员或目标角色不存在");
    renderMemberManagement();
    return;
  }
  if (member.role === "admin" && nextRole !== "admin" && getActiveAdminCount() <= 1) {
    showToast("至少需要保留 1 位管理员");
    renderMemberManagement();
    return;
  }

  member.role = nextRole;
  member.lastActive = "刚刚更新";
  addAdminJob({
    type: "sync",
    name: "成员角色调整",
    status: "success",
    duration: "0.1s",
    detail: `${member.email} 已调整为 ${getMemberRoleLabel(nextRole)}。`,
  });
  renderAll();
  showToast("成员角色已更新");
}

function removeWorkspaceMember(memberId) {
  if (!requirePermission("manageMembers", "移除团队成员")) {
    return;
  }

  const member = workspaceMembers.find((item) => item.id === memberId);
  if (!member) {
    showToast("成员不存在");
    return;
  }
  if (member.role === "admin" && getActiveAdminCount() <= 1) {
    showToast("至少需要保留 1 位管理员");
    return;
  }

  workspaceMembers = workspaceMembers.filter((item) => item.id !== memberId);
  addAdminJob({
    type: "sync",
    name: "团队成员移除",
    status: "success",
    duration: "0.1s",
    detail: `${member.email} 已从 Demo 工作区移除。`,
  });
  renderAll();
  showToast("成员已移除");
}

function renderTrendInsights(items) {
  const stats = getMarketStats(items);
  const project = getProject();
  const fastGrowers = items.filter((item) => item.trend >= 10).length;
  const midPriceCount = items.filter((item) => item.price >= 30 && item.price <= 50).length;
  const videoCount = items.filter((item) => item.video).length;
  const keywordLabels = project.keywords.map((keyword) => keyword.label).slice(0, 2).join("、");

  elements.trendInsights.innerHTML = [
    ["需求走势", `${keywordLabels} 的热度走势用于判断是否进入旺季前备货和内容测试窗口。`],
    ["价格机会", `${midPriceCount} 个样本集中在 $30-50，可作为中价带进入策略的参考。`],
    ["竞品动态", `${fastGrowers} 个竞品增长超过 10%，优先关注其视频、Coupon 与评论增长节奏。`],
    ["内容门槛", `${videoCount}/${items.length || 0} 个样本配置视频，视频/A+ 已接近基础门槛。`],
    ["商业判断", `当前筛选下销售额约 ${formatCurrency(stats.totalRevenue)}，头部份额为 ${stats.topShare.toFixed(1)}%。`],
  ]
    .map(
      ([title, body]) => `
        <article class="insight">
          <strong>${title}</strong>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

function renderCompetitorDetail(items) {
  const project = getProject();
  const multiplier = getMultiplier();
  const selected = items.find((item) => item.asin === state.selectedCompetitorAsin) || items[0];

  if (!selected) {
    elements.competitorDetailStatus.textContent = "无匹配";
    elements.competitorDetailPanel.innerHTML = `
      <div class="empty-state">当前筛选没有可查看的竞品。请放宽关键词、品牌或价格带后再查看详情。</div>
    `;
    elements.focusSelectedCompetitorButton.disabled = true;
    elements.focusSelectedCompetitorButton.textContent = "关注当前竞品";
    return;
  }

  state.selectedCompetitorAsin = selected.asin;
  const stats = getMarketStats(items);
  const insight = getCompetitorInsight(selected, stats);
  const keywordLabel = project.keywords.find((keyword) => keyword.value === selected.keyword)?.label || selected.keyword;
  const monthlySales = selected.sales * multiplier;
  const monthlyRevenue = selected.revenue * multiplier;

  elements.competitorDetailStatus.textContent = selected.focus ? "重点监控" : "普通样本";
  elements.focusSelectedCompetitorButton.disabled = false;
  elements.focusSelectedCompetitorButton.textContent = selected.focus ? "取消关注当前竞品" : "关注当前竞品";
  elements.competitorDetailPanel.innerHTML = `
    <div class="competitor-detail-hero">
      <span class="watch-pill ${selected.focus ? "" : "muted"}">${selected.focus ? "已关注" : "未关注"}</span>
      <h4>${selected.brand}</h4>
      <p>${selected.asin} · ${keywordLabel}</p>
    </div>
    <div class="detail-grid">
      <div class="detail-item">
        <span>价格</span>
        <strong>$${selected.price.toFixed(2)}</strong>
      </div>
      <div class="detail-item">
        <span>评分 / 评论</span>
        <strong>${selected.rating.toFixed(1)} / ${formatNumber(selected.reviews)}</strong>
      </div>
      <div class="detail-item">
        <span>预估月销</span>
        <strong>${formatNumber(monthlySales)}</strong>
      </div>
      <div class="detail-item">
        <span>预估销售额</span>
        <strong>${formatCurrency(monthlyRevenue)}</strong>
      </div>
      <div class="detail-item">
        <span>趋势</span>
        <strong class="${selected.trend >= 0 ? "trend-up" : "trend-down"}">${selected.trend >= 0 ? "+" : ""}${selected.trend.toFixed(1)}%</strong>
      </div>
      <div class="detail-item">
        <span>履约 / 内容</span>
        <strong>${selected.fulfillment} · ${selected.video ? "有视频" : "无视频"}</strong>
      </div>
    </div>
    <div class="competitor-note-list">
      <article>
        <strong>机会判断</strong>
        <p>${insight.opportunity}</p>
      </article>
      <article>
        <strong>主要门槛</strong>
        <p>${insight.risk}，上架时间 ${selected.launchAge}。</p>
      </article>
      <article>
        <strong>下一步动作</strong>
        <p>${insight.action}</p>
      </article>
    </div>
  `;
}

function renderCompetitorTable(items) {
  const project = getProject();
  const multiplier = getMultiplier();

  if (!items.length) {
    elements.competitorTable.innerHTML = `
      <tr>
        <td colspan="10" class="empty-state">当前筛选没有匹配竞品，请放宽关键词、品牌或价格带。</td>
      </tr>
    `;
    renderCompetitorDetail([]);
    return;
  }

  const sortedItems = [...items].sort((a, b) => b.revenue - a.revenue);
  if (!sortedItems.some((item) => item.asin === state.selectedCompetitorAsin)) {
    state.selectedCompetitorAsin = sortedItems[0].asin;
  }

  elements.competitorTable.innerHTML = sortedItems
    .map(
      (item, index) => `
        <tr class="competitor-row ${item.asin === state.selectedCompetitorAsin ? "is-selected" : ""}" data-asin="${item.asin}">
          <td>
            <button class="watch-button ${item.focus ? "is-watched" : ""}" data-asin="${item.asin}" aria-label="切换关注">
              ${item.focus ? "已关注" : "关注"}
            </button>
          </td>
          <td>
            <strong>${index + 1}. ${item.brand}</strong>
            <small>${item.asin}</small>
          </td>
          <td>${project.keywords.find((keyword) => keyword.value === item.keyword)?.label || item.keyword}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>${item.rating.toFixed(1)} / ${formatNumber(item.reviews)}</td>
          <td>${formatNumber(item.sales * multiplier)}</td>
          <td>${formatCurrency(item.revenue * multiplier)}</td>
          <td class="${item.trend >= 0 ? "trend-up" : "trend-down"}">${item.trend >= 0 ? "+" : ""}${item.trend.toFixed(1)}%</td>
          <td><span class="watch-pill">${item.fulfillment}</span></td>
          <td>
            <button class="ghost-button compact view-competitor-button" data-asin="${item.asin}" type="button">查看详情</button>
          </td>
        </tr>
      `
    )
    .join("");

  renderCompetitorDetail(sortedItems);

  document.querySelectorAll(".watch-button").forEach((button) => {
    button.addEventListener("click", () => {
      const target = project.competitors.find((item) => item.asin === button.dataset.asin);
      if (target) {
        state.selectedCompetitorAsin = target.asin;
        target.focus = !target.focus;
        renderAll();
        showToast(target.focus ? `已关注 ${target.brand}` : `已取消关注 ${target.brand}`);
      }
    });
  });

  document.querySelectorAll(".view-competitor-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCompetitorAsin = button.dataset.asin;
      renderAll();
      showToast("已打开竞品详情");
    });
  });

  document.querySelectorAll(".competitor-row").forEach((row) => {
    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      state.selectedCompetitorAsin = row.dataset.asin;
      renderAll();
    });
  });
}

function renderReportPreview(items) {
  const stats = getMarketStats(items);
  const project = getProject();
  const topBrand = stats.topBrand ? stats.topBrand.brand : "暂无";
  const periodLabel = elements.periodFilter.options[elements.periodFilter.selectedIndex].textContent;
  const marketplaceLabel = elements.marketplaceFilter.options[elements.marketplaceFilter.selectedIndex].textContent;
  const highTrend = items.filter((item) => item.trend >= 10).map((item) => item.brand);
  const unhealthySources = project.sources.filter((source) => source.status !== "connected");

  elements.reportPreview.innerHTML = `
    <section>
      <h4>一、项目与数据范围</h4>
      <p>${project.name} 当前站点为 ${marketplaceLabel}，周期为 ${periodLabel}。已接入 ${getConnectedSources(project)}/${project.sources.length} 个数据源，样本包含 ${items.length} 个命中竞品。</p>
    </section>
    <section>
      <h4>二、市场概览</h4>
      <p>预估销售额 ${formatCurrency(stats.totalRevenue)}，预估销量 ${formatNumber(stats.totalSales)}。均价为 $${stats.avgPrice.toFixed(2)}，平均评分 ${stats.avgRating.toFixed(1)}。</p>
    </section>
    <section>
      <h4>三、竞争格局</h4>
      <p>当前头部品牌为 ${topBrand}，销售额份额约 ${stats.topShare.toFixed(1)}%。如果份额超过 50%，新品更适合从外观、内容、价格带或功能组合角度切入。</p>
    </section>
    <section>
      <h4>四、机会判断</h4>
      <p>增长较快的品牌包括 ${highTrend.length ? highTrend.join("、") : "暂无明显高增长样本"}。${unhealthySources.length ? `但 ${unhealthySources.map((source) => source.name).join("、")} 尚需处理，结论置信度应降低。` : "核心接口状态正常，可直接用于选品评审。"}</p>
    </section>
  `;
}

function renderReportStatus() {
  if (!state.normalReportGenerated) {
    elements.reportStatus.textContent = "未生成";
    return;
  }

  const timeLabel = state.normalReportGeneratedAt ? formatShortTime(state.normalReportGeneratedAt) : "刚刚";
  elements.reportStatus.textContent = `已生成 · ${timeLabel}`;
}

function addReportHistory(type, title, content, summary, meta = {}) {
  const project = getProject();
  getProjectSettings(project);
  const createdAt = formatShortTime(new Date());
  const record = {
    id: `report-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type,
    title,
    summary,
    content,
    filters: getFilterSnapshot(),
    createdAt,
    status: meta.status || "ready",
    generatedBy: meta.generatedBy || getCurrentRole().label,
    sourceReportId: meta.sourceReportId || "",
    exportFiles: meta.exportFiles || makeReportExportFiles(type, project.shortName, createdAt),
  };

  project.reportHistory.unshift(record);
  project.reportHistory = project.reportHistory.slice(0, 6);
  state.selectedReportId = record.id;
  renderReportHistory();
  persistDemoState();
  return record;
}

function renderHistoryReportPreview(record) {
  const markdownPreview = escapeHtml(record.content || "该历史报告没有保存正文快照。");
  const sourceLine = record.sourceReportId
    ? `<p>来源历史报告：${record.sourceReportId}。本记录用于保留重生成链路，方便团队追溯为什么重新输出。</p>`
    : "";

  return `
    <section>
      <h4>${record.title}</h4>
      <p>${record.summary}</p>
    </section>
    <section>
      <h4>历史快照</h4>
      <div class="report-history-meta-grid">
        <div><span>报告类型</span><strong>${getReportTypeLabel(record.type)}</strong></div>
        <div><span>状态</span><strong>${getReportStatusLabel(record.status)}</strong></div>
        <div><span>生成时间</span><strong>${record.createdAt}</strong></div>
        <div><span>生成角色</span><strong>${record.generatedBy}</strong></div>
        <div><span>站点</span><strong>Amazon ${record.filters.marketplace}</strong></div>
        <div><span>周期</span><strong>近 ${record.filters.period} 天</strong></div>
      </div>
      ${sourceLine}
    </section>
    <section>
      <h4>Markdown 正文快照</h4>
      <pre class="history-report-markdown">${markdownPreview}</pre>
    </section>
  `;
}

function buildRegeneratedReportMarkdown(record) {
  const project = getProject();
  const baseContent = record.type === "auto" ? buildAutoReportMarkdown() : buildReportMarkdown();
  return [
    `# ${record.title} - 重新生成`,
    "",
    `- 项目：${project.name}`,
    `- 来源历史报告：${record.id}`,
    `- 原生成时间：${record.createdAt}`,
    `- 原筛选快照：Amazon ${record.filters.marketplace} / 近 ${record.filters.period} 天 / 关键词 ${record.filters.keyword} / 品牌 ${record.filters.brand} / 价格 ${record.filters.price}`,
    `- 本次重生成角色：${getCurrentRole().label}`,
    `- 本次重生成时间：${formatShortTime(new Date())}`,
    "",
    "## 重生成说明",
    "",
    "本报告基于历史报告记录触发，保留原筛选快照信息，同时使用当前 Demo 数据重新计算报告正文。真实产品中应绑定不可变数据快照，避免历史报告被新数据覆盖。",
    "",
    baseContent,
  ].join("\n");
}

function getSelectedReportRecord(project = getProject()) {
  getProjectSettings(project);
  return project.reportHistory.find((record) => record.id === state.selectedReportId) || project.reportHistory[0] || null;
}

function renderReportHistoryDetail(project, record) {
  if (!elements.reportHistoryDetail) {
    return;
  }

  if (!record) {
    elements.reportHistoryDetail.innerHTML = `
      <div class="report-history-detail-empty">
        <strong>暂无历史报告</strong>
        <span>生成普通分析报告或自动选品报告后，这里会显示状态、导出文件和重生成入口。</span>
      </div>
    `;
    return;
  }

  const exportRows = record.exportFiles
    .map(
      (file) => `
        <div class="report-export-file">
          <span>${file.format}</span>
          <strong>${file.name}</strong>
          <small>${file.status} · ${file.expiresAt}</small>
        </div>
      `
    )
    .join("");

  elements.reportHistoryDetail.innerHTML = `
    <article class="report-history-detail-card">
      <div class="report-history-detail-main">
        <span class="score-pill ${getReportStatusClass(record.status)}">${getReportStatusLabel(record.status)}</span>
        <h4>${record.title}</h4>
        <p>${record.summary}</p>
        <div class="report-history-meta-grid">
          <div><span>报告类型</span><strong>${getReportTypeLabel(record.type)}</strong></div>
          <div><span>生成角色</span><strong>${record.generatedBy}</strong></div>
          <div><span>生成时间</span><strong>${record.createdAt}</strong></div>
          <div><span>筛选快照</span><strong>Amazon ${record.filters.marketplace} · 近 ${record.filters.period} 天</strong></div>
        </div>
      </div>
      <aside class="report-history-file-panel">
        <div class="mini-section-head">
          <strong>导出文件</strong>
          <span>${record.exportFiles.length} 个文件</span>
        </div>
        ${exportRows}
        <div class="report-history-actions detail-actions">
          <button class="ghost-button compact view-report-history-button" data-report-id="${record.id}" type="button">查看正文</button>
          <button class="ghost-button compact download-report-history-button" data-report-id="${record.id}" type="button">下载</button>
          <button class="primary-button compact regenerate-report-history-button" data-report-id="${record.id}" type="button">基于此报告重生成</button>
        </div>
      </aside>
    </article>
  `;
}

function openReportHistoryRecord(reportId) {
  const project = getProject();
  const record = project.reportHistory.find((item) => item.id === reportId);
  if (!record) {
    showToast("报告记录不存在");
    return;
  }

  state.selectedReportId = record.id;
  elements.reportPreview.innerHTML = renderHistoryReportPreview(record);
  renderReportHistory();
  setView("reports");
  showToast("已打开历史报告正文");
}

function downloadReportHistoryRecord(reportId) {
  const project = getProject();
  const record = project.reportHistory.find((item) => item.id === reportId);
  if (!record) {
    showToast("报告记录不存在");
    return;
  }

  record.status = "exported";
  record.exportFiles = record.exportFiles.map((file) => file.format === "Markdown" ? { ...file, status: "已下载" } : file);
  state.selectedReportId = record.id;
  downloadTextFile(record.content, `${project.shortName}-${record.type}-history-report.md`);
  renderReportHistory();
  persistDemoState();
  showToast("历史报告已导出");
}

function regenerateReportFromHistory(reportId) {
  if (!requirePermission("runReports", "基于历史报告重新生成")) {
    return;
  }

  const project = getProject();
  const record = project.reportHistory.find((item) => item.id === reportId);
  if (!record) {
    showToast("报告记录不存在");
    return;
  }

  const content = buildRegeneratedReportMarkdown(record);
  const regenerated = addReportHistory(
    record.type,
    `${record.title} · 重生成`,
    content,
    `基于 ${record.createdAt} 的历史快照重新生成，保留原筛选条件并使用当前数据刷新结论。`,
    {
      sourceReportId: record.id,
      generatedBy: getCurrentRole().label,
      exportFiles: makeReportExportFiles(record.type, project.shortName),
    }
  );

  elements.reportPreview.innerHTML = renderHistoryReportPreview(regenerated);
  addAdminJob({
    type: "ai-report",
    name: "历史报告重生成",
    status: "success",
    duration: "0.9s",
    detail: `已基于历史报告 ${record.title} 重新生成一份报告。`,
  });
  setView("reports");
  showToast("已基于历史报告重新生成");
}

function bindReportHistoryActions() {
  document.querySelectorAll(".view-report-history-button").forEach((button) => {
    button.addEventListener("click", () => openReportHistoryRecord(button.dataset.reportId));
  });

  document.querySelectorAll(".download-report-history-button").forEach((button) => {
    button.addEventListener("click", () => downloadReportHistoryRecord(button.dataset.reportId));
  });

  document.querySelectorAll(".regenerate-report-history-button").forEach((button) => {
    button.addEventListener("click", () => regenerateReportFromHistory(button.dataset.reportId));
  });

  document.querySelectorAll(".delete-report-history-button").forEach((button) => {
    button.addEventListener("click", () => {
      const project = getProject();
      project.reportHistory = project.reportHistory.filter((item) => item.id !== button.dataset.reportId);
      state.selectedReportId = project.reportHistory[0]?.id || "";
      renderReportHistory();
      persistDemoState();
      showToast("历史报告已删除");
    });
  });
}

function renderReportHistory() {
  const project = getProject();
  getProjectSettings(project);
  const history = project.reportHistory;
  const selected = getSelectedReportRecord(project);

  elements.reportHistorySummary.textContent = history.length ? `${history.length} 份报告` : "暂无历史";
  state.selectedReportId = selected?.id || "";
  renderReportHistoryDetail(project, selected);

  if (!history.length) {
    elements.reportHistoryList.innerHTML = `<div class="empty-state compact-empty">生成报告后，会在这里保留最近 6 份 Demo 历史记录。</div>`;
    return;
  }

  elements.reportHistoryList.innerHTML = history
    .map(
      (record) => `
        <article class="report-history-card ${record.id === state.selectedReportId ? "is-selected" : ""}">
          <div>
            <strong>${record.title}</strong>
            <span>${getReportTypeLabel(record.type)} · ${record.createdAt} · 近 ${record.filters.period} 天 · ${record.generatedBy}</span>
            <p>${record.summary}</p>
            <div class="report-history-meta">
              <span class="score-pill ${getReportStatusClass(record.status)}">${getReportStatusLabel(record.status)}</span>
              <span class="watch-pill muted">${record.exportFiles.length} 个导出文件</span>
              ${record.sourceReportId ? `<span class="watch-pill muted">来自历史重生成</span>` : ""}
            </div>
          </div>
          <div class="report-history-actions">
            <button class="ghost-button compact view-report-history-button" data-report-id="${record.id}" type="button">查看</button>
            <button class="ghost-button compact download-report-history-button" data-report-id="${record.id}" type="button">导出</button>
            <button class="ghost-button compact regenerate-report-history-button" data-report-id="${record.id}" type="button">重生成</button>
            <button class="ghost-button compact delete-report-history-button" data-report-id="${record.id}" type="button">删除</button>
          </div>
        </article>
      `
    )
    .join("");
  bindReportHistoryActions();
}

function showCommentError(message) {
  elements.commentError.textContent = message;
  elements.commentError.classList.add("is-visible");
}

function clearCommentError() {
  elements.commentError.textContent = "";
  elements.commentError.classList.remove("is-visible");
}

function renderReportComments() {
  const project = getProject();
  getProjectSettings(project);
  const comments = project.reportComments;

  elements.commentSummary.textContent = comments.length ? `${comments.length} 条评论` : "暂无评论";

  if (!comments.length) {
    elements.commentList.innerHTML = `<div class="empty-state compact-empty">还没有团队评论。可以先围绕报告摘要、风险提示或竞品表留下评审意见。</div>`;
    return;
  }

  elements.commentList.innerHTML = comments
    .map(
      (comment) => `
        <article class="comment-card">
          <div class="comment-card-head">
            <strong>${comment.author}</strong>
            <span>${comment.target} · ${comment.createdAt}</span>
          </div>
          <p>${comment.body}</p>
          <button class="ghost-button compact delete-comment-button" data-comment-id="${comment.id}" type="button">删除</button>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".delete-comment-button").forEach((button) => {
    button.addEventListener("click", () => {
      project.reportComments = project.reportComments.filter((comment) => comment.id !== button.dataset.commentId);
      renderReportComments();
      showToast("评论已删除");
    });
  });
}

function handleAddComment(event) {
  event.preventDefault();
  clearCommentError();

  const project = getProject();
  getProjectSettings(project);
  const author = elements.commentAuthorInput.value.trim();
  const target = elements.commentTargetSelect.value;
  const body = elements.commentTextInput.value.trim();

  if (!author) {
    showCommentError("请填写评论人。");
    return;
  }

  if (!body) {
    showCommentError("请填写评论内容。");
    return;
  }

  project.reportComments.unshift({
    id: `comment-${Date.now()}`,
    author,
    target,
    body,
    createdAt: formatShortTime(new Date()),
  });
  elements.commentTextInput.value = "";
  renderReportComments();
  showToast("评论已提交");
}

function renderAlertRulePreview() {
  const project = getProject();
  const savedThresholds = getProjectSettings(project);
  const thresholds = {
    priceChange: Number(elements.priceThresholdInput.value) || savedThresholds.priceChange,
    ratingDrop: Number(elements.ratingThresholdInput.value) || savedThresholds.ratingDrop,
    reviewGrowth: Number(elements.reviewThresholdInput.value) || savedThresholds.reviewGrowth,
    keywordHeat: Number(elements.keywordHeatThresholdInput.value) || savedThresholds.keywordHeat,
  };
  const logic = elements.alertRuleLogicInput.value || project.alertRuleLogic;
  const logicLabel = logic === "and" ? "同时满足" : "任一满足";
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const firstDemand = project.searchDemand[0] || 0;
  const latestDemand = project.searchDemand[project.searchDemand.length - 1] || firstDemand;
  const demandGrowthRate = firstDemand ? ((latestDemand - firstDemand) / firstDemand) * 100 : 0;
  const priceSignal = stats.avgPrice ? `当前均价 $${stats.avgPrice.toFixed(2)}` : "暂无价格样本";
  const reviewSignal = stats.avgReviews ? `平均评论 ${formatNumber(stats.avgReviews)}` : "暂无评论样本";
  const openAlerts = buildAlertEvents(project, items).filter((alert) => alert.status === "open");

  elements.alertRulePreview.innerHTML = `
    <article class="alert-rule-card">
      <strong>组合预警规则</strong>
      <p>${logicLabel}：价格变化超过 ${thresholds.priceChange}%、评论增长超过 ${thresholds.reviewGrowth}% 时，标记为“竞品动作异常”。</p>
      <span>${priceSignal} · ${reviewSignal} · 评分下滑阈值 ${thresholds.ratingDrop}</span>
    </article>
    <article class="alert-rule-card">
      <strong>关键词热度规则</strong>
      <p>当搜索热度增长超过 ${thresholds.keywordHeat}% 时，标记为“需求升温窗口”，用于提醒是否提前布局关键词和内容。</p>
      <span>当前热度变化 ${demandGrowthRate.toFixed(1)}% · 待处理提醒 ${openAlerts.length} 条</span>
    </article>
    <article class="alert-rule-card">
      <strong>低置信度规则</strong>
      <p>当数据源未完全连接或 CSV 导入存在错误时，自动报告和普通报告需要降低结论置信度。</p>
      <span>当前数据源 ${getConnectedSources(project)}/${project.sources.length} 已连接</span>
    </article>
  `;
}

function renderStateDemo() {
  const states = {
    empty: {
      title: "暂无可分析数据",
      body: "当用户刚创建项目、尚未上传 CSV 或接口没有返回样本时，页面需要提示下一步动作，而不是显示 0 值误导判断。",
      action: "建议动作：上传 CSV 或连接 SP-API。",
    },
    error: {
      title: "数据更新失败",
      body: "当接口超时、文件格式错误或字段映射缺失时，需要保留上一次快照，并明确告诉用户失败原因。",
      action: "建议动作：检查授权、重试同步或查看错误行。",
    },
    permission: {
      title: "当前账号无权限",
      body: "当用户没有项目权限、接口授权过期或未来存在付费限制时，应禁止生成结论并给出申请入口。",
      action: "建议动作：联系管理员或重新授权数据源。",
    },
  };
  const current = states[state.stateDemo] || states.empty;

  elements.stateDemoPanel.innerHTML = `
    <div class="empty-state ${state.stateDemo}">
      <strong>${current.title}</strong>
      <span>${current.body}</span>
      <small>${current.action}</small>
    </div>
  `;
}

function showIntegrationError(message) {
  elements.integrationError.textContent = message;
  elements.integrationError.classList.add("is-visible");
}

function clearIntegrationError() {
  elements.integrationError.textContent = "";
  elements.integrationError.classList.remove("is-visible");
}

function getIntegrationEventsFromInputs() {
  const events = [];
  if (elements.webhookReportEventInput.checked) {
    events.push("report.generated");
  }
  if (elements.webhookAlertEventInput.checked) {
    events.push("alert.triggered");
  }
  return events;
}

function buildIntegrationPayload() {
  const project = getProject();
  getProjectSettings(project);
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const latest = project.reportHistory[0] || null;
  const openAlerts = buildAlertEvents(project, items).filter((alert) => alert.status === "open");

  return {
    event: "report.generated",
    generatedAt: new Date().toISOString(),
    project: {
      id: project.id,
      name: project.name,
      marketplace: project.marketplace,
      category: project.category,
    },
    report: latest
      ? {
          id: latest.id,
          type: latest.type,
          title: latest.title,
          summary: latest.summary,
          createdAt: latest.createdAt,
        }
      : null,
    metrics: {
      sampleSize: items.length,
      totalRevenue: Math.round(stats.totalRevenue),
      totalSales: Math.round(stats.totalSales),
      avgPrice: Number(stats.avgPrice.toFixed(2)),
      avgRating: Number(stats.avgRating.toFixed(1)),
      topShare: Number(stats.topShare.toFixed(1)),
      connectedSources: getConnectedSources(project),
      totalSources: project.sources.length,
    },
    alerts: openAlerts.slice(0, 5).map((alert) => ({
      id: alert.id,
      type: alert.type,
      severity: alert.severity,
      title: alert.title,
      metric: alert.metric,
    })),
  };
}

function renderIntegrationSettings() {
  const project = getProject();
  getProjectSettings(project);
  const { integration } = project;

  elements.apiKeyInput.value = integration.apiKey || "";
  elements.webhookUrlInput.value = integration.webhookUrl || "";
  elements.webhookReportEventInput.checked = integration.events.includes("report.generated");
  elements.webhookAlertEventInput.checked = integration.events.includes("alert.triggered");
  elements.integrationStatus.textContent = integration.status || "未配置";
  elements.integrationLastPush.textContent = integration.lastPush || "尚未推送";
  elements.integrationPayloadPreview.textContent = JSON.stringify(buildIntegrationPayload(), null, 2);
}

function generateApiKey() {
  if (!requirePermission("manageIntegrations", "生成 API Key")) {
    return;
  }

  const project = getProject();
  getProjectSettings(project);
  project.integration.apiKey = `ak_demo_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-5)}`;
  project.integration.status = project.integration.webhookUrl ? "已配置" : "已生成 Key，待配置 Webhook";
  clearIntegrationError();
  renderIntegrationSettings();
  showToast("Demo API Key 已生成");
}

function saveIntegrationSettings() {
  if (!requirePermission("manageIntegrations", "保存开放能力配置")) {
    return;
  }

  clearIntegrationError();
  const project = getProject();
  getProjectSettings(project);
  const webhookUrl = elements.webhookUrlInput.value.trim();
  const events = getIntegrationEventsFromInputs();

  if (webhookUrl && !/^https?:\/\/.+/i.test(webhookUrl)) {
    showIntegrationError("Webhook 地址需要以 http:// 或 https:// 开头。");
    return;
  }

  if (!events.length) {
    showIntegrationError("请至少选择一种推送事件。");
    return;
  }

  project.integration.webhookUrl = webhookUrl;
  project.integration.events = events;
  project.integration.status = project.integration.apiKey && webhookUrl ? "已配置" : project.integration.apiKey ? "待配置 Webhook" : "待生成 Key";
  addAdminJob({
    type: "webhook",
    name: "开放能力配置保存",
    status: project.integration.apiKey && webhookUrl ? "success" : "warning",
    duration: "0.2s",
    detail: webhookUrl ? `已保存 Webhook 地址：${webhookUrl}` : "已保存事件偏好，但尚未填写 Webhook 地址。",
    error: project.integration.apiKey ? "" : "尚未生成 Demo API Key",
    retryable: false,
  });
  renderAll();
  showToast("开放能力配置已保存");
}

function pushLatestReport() {
  if (!requirePermission("manageIntegrations", "推送 Webhook 报告")) {
    return;
  }

  clearIntegrationError();
  const project = getProject();
  getProjectSettings(project);
  const { integration } = project;

  if (!integration.apiKey) {
    showIntegrationError("请先生成 Demo API Key。");
    return;
  }

  if (!integration.webhookUrl) {
    showIntegrationError("请先保存 Webhook 地址。");
    return;
  }

  if (!integration.events.includes("report.generated")) {
    showIntegrationError("当前未勾选“报告生成后推送”，无法推送最近报告。");
    return;
  }

  if (/fail|unreachable|localhost:0/i.test(integration.webhookUrl)) {
    integration.status = "推送失败";
    addAdminJob({
      type: "webhook",
      name: "Webhook 推送报告结果",
      status: "failed",
      duration: "1.3s",
      detail: `模拟推送到 ${integration.webhookUrl} 失败，保留最近一次报告快照。`,
      error: "Webhook URL unreachable",
      retryable: true,
    });
    renderAll();
    showIntegrationError("模拟推送失败：Webhook 地址不可达。");
    return;
  }

  if (!project.reportHistory.length) {
    generateNormalReport({ silent: true });
  }

  integration.status = "最近推送成功";
  integration.lastPush = formatShortTime(new Date());
  addAdminJob({
    type: "webhook",
    name: "Webhook 推送报告结果",
    status: "success",
    duration: "0.7s",
    detail: `已模拟推送 ${project.reportHistory[0].title} 到 ${integration.webhookUrl}。`,
  });
  renderAll();
  showToast("最近报告结果已模拟推送");
}

function saveCurrentView() {
  const project = getProject();
  getProjectSettings(project);
  const filters = getFilterSnapshot();
  const name = buildSavedViewName(filters);
  const existingIndex = project.savedViews.findIndex(
    (view) =>
      view.filters.marketplace === filters.marketplace &&
      view.filters.period === filters.period &&
      view.filters.keyword === filters.keyword &&
      view.filters.brand === filters.brand &&
      view.filters.price === filters.price
  );
  const view = {
    id: `view-${Date.now()}`,
    name,
    filters,
    createdAt: formatShortTime(new Date()),
  };

  if (existingIndex >= 0) {
    project.savedViews[existingIndex] = {
      ...project.savedViews[existingIndex],
      ...view,
      id: project.savedViews[existingIndex].id,
    };
  } else {
    project.savedViews.unshift(view);
  }

  project.savedViews = project.savedViews.slice(0, 5);
  renderSavedViews();
  showToast(existingIndex >= 0 ? `已更新视图：${name}` : `已保存视图：${name}`);
}

function refreshProjectSnapshot(project, timestamp = new Date()) {
  state.lastUpdated = timestamp;
  project.lastUpdated = timestamp.toISOString();
  project.sources.forEach((source) => {
    if (source.status !== "paused") {
      source.lastSync = formatShortTime(timestamp);
    }
  });
  project.competitors.forEach((item) => {
    const jitter = (Math.random() - 0.42) * 1.8;
    item.trend = Math.max(-9.9, Math.min(28.8, item.trend + jitter));
  });
}

function runScheduledSync() {
  if (!requirePermission("refreshData", "运行计划同步")) {
    return;
  }

  const project = getProject();
  getProjectSettings(project);

  if (project.refreshRate !== "手动更新" && !getCurrentPlan().capabilities.autoRefresh) {
    elements.settingsError.textContent = "当前套餐不支持自动更新，请升级后再开启计划同步。";
    elements.settingsError.classList.add("is-visible");
    showToast("当前套餐不支持自动更新");
    return;
  }

  if (project.status === "已归档") {
    elements.settingsError.textContent = "归档项目不能运行自动更新，请先恢复项目状态。";
    elements.settingsError.classList.add("is-visible");
    showToast("归档项目不能运行自动更新");
    return;
  }

  const connected = getConnectedSources(project);
  if (connected === 0) {
    elements.settingsError.textContent = "暂无已连接数据源，请先连接 Amazon 接口或导入 CSV。";
    elements.settingsError.classList.add("is-visible");
    showToast("暂无已连接数据源，无法运行计划同步");
    return;
  }

  const now = new Date();
  refreshProjectSnapshot(project, now);
  project.lastScheduledSyncAt = now.toISOString();
  const nextSync = calculateNextSyncAt(project.refreshRate, now);
  project.nextSyncAt = nextSync ? nextSync.toISOString() : "";
  project.scheduleStatus = nextSync ? "已计划" : "手动模式";
  project.scheduleFrequency = project.refreshRate;

  const scheduleMeta = getProjectScheduleMeta(project);
  const isManual = project.refreshRate === "手动更新";
  addAdminJob({
    type: "sync",
    name: isManual ? "即时刷新项目数据" : "计划同步项目数据",
    status: "success",
    duration: "1.1s",
    detail: isManual
      ? "从项目设置中立即刷新接口同步时间与趋势指标。"
      : `${project.refreshRate} 计划同步已模拟完成，${scheduleMeta.nextLabel}。`,
  });
  project.syncLog.unshift([
    formatShortTime(now).slice(-5),
    isManual ? "即时刷新完成，已更新接口同步时间与趋势指标。" : `计划同步完成，${scheduleMeta.nextLabel}。`,
    "success",
  ]);
  project.syncLog = project.syncLog.slice(0, 4);
  elements.settingsError.textContent = "";
  elements.settingsError.classList.remove("is-visible");
  elements.settingsSaveStatus.textContent = isManual
    ? "已完成一次即时刷新；当前项目仍保持手动更新模式。"
    : `计划同步已模拟完成，${scheduleMeta.nextLabel}。`;
  state.normalReportGenerated = false;
  state.normalReportGeneratedAt = null;
  renderAll();
  showToast(isManual ? "已完成即时刷新" : "计划同步已模拟完成");
}

function saveProjectSettings() {
  if (!requirePermission("manageSettings", "保存项目设置")) {
    return;
  }

  const project = getProject();
  const priceChange = Number(elements.priceThresholdInput.value);
  const ratingDrop = Number(elements.ratingThresholdInput.value);
  const reviewGrowth = Number(elements.reviewThresholdInput.value);
  const keywordHeat = Number(elements.keywordHeatThresholdInput.value);

  if (!Number.isFinite(priceChange) || priceChange < 1 || priceChange > 80) {
    elements.settingsError.textContent = "价格变化阈值需在 1-80 之间。";
    elements.settingsError.classList.add("is-visible");
    return;
  }

  if (!Number.isFinite(ratingDrop) || ratingDrop < 0.1 || ratingDrop > 1) {
    elements.settingsError.textContent = "评分下滑阈值需在 0.1-1 之间。";
    elements.settingsError.classList.add("is-visible");
    return;
  }

  if (!Number.isFinite(reviewGrowth) || reviewGrowth < 1 || reviewGrowth > 200) {
    elements.settingsError.textContent = "评论增长阈值需在 1-200 之间。";
    elements.settingsError.classList.add("is-visible");
    return;
  }

  if (!Number.isFinite(keywordHeat) || keywordHeat < 1 || keywordHeat > 300) {
    elements.settingsError.textContent = "关键词热度变化阈值需在 1-300 之间。";
    elements.settingsError.classList.add("is-visible");
    return;
  }

  if (elements.settingsRefreshInput.value !== "手动更新" && !getCurrentPlan().capabilities.autoRefresh) {
    elements.settingsError.textContent = "当前套餐不支持自动更新，请升级后再保存每日或每周频率。";
    elements.settingsError.classList.add("is-visible");
    return;
  }

  project.refreshRate = elements.settingsRefreshInput.value;
  project.retention = elements.settingsRetentionInput.value;
  project.failurePolicy = elements.settingsFailurePolicyInput.value;
  project.alertRuleLogic = elements.alertRuleLogicInput.value;
  ensureProjectSchedule(project);
  project.alertThresholds = {
    priceChange,
    ratingDrop,
    reviewGrowth,
    keywordHeat,
  };
  const scheduleMeta = getProjectScheduleMeta(project);
  project.syncLog.unshift([formatShortTime(new Date()).slice(-5), `项目设置已保存：更新频率 ${project.refreshRate}，${scheduleMeta.nextLabel}；价格 ${priceChange}%、评分 ${ratingDrop}、评论 ${reviewGrowth}%、关键词热度 ${keywordHeat}%，组合逻辑 ${project.alertRuleLogic === "and" ? "AND" : "OR"}。`, "success"]);
  project.syncLog = project.syncLog.slice(0, 4);
  elements.settingsError.textContent = "";
  elements.settingsError.classList.remove("is-visible");
  elements.settingsSaveStatus.textContent = `设置已保存，并会应用到后续刷新、预警和报告口径；${scheduleMeta.nextLabel}。`;
  renderAll();
  showToast("项目设置已保存");
}

function renderLastUpdated() {
  const project = getProject();
  const connected = getConnectedSources(project);
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  elements.lastUpdated.textContent = `最后更新：${formatter.format(state.lastUpdated)}`;
  elements.snapshotSummary.textContent = `当前展示近 ${state.period} 天快照，命中 ${getFilteredCompetitors().length} 个竞品，数据源 ${connected}/${project.sources.length} 已连接。`;
}

function renderAll() {
  const project = getProject();
  const items = getFilteredCompetitors();
  const multiplier = getMultiplier();
  const trendLift = state.period === "30" ? 1 : state.period === "90" ? 1.08 : 1.14;
  const revenueSeries = project.categoryRevenue.map((value) => value * (marketplaceMultiplier[state.marketplace] || 1) * trendLift);
  const demandSeries = project.searchDemand.map((value) => value * (marketplaceMultiplier[state.marketplace] || 1));

  renderProjectChrome();
  renderProjectList();
  renderFilterSummary();
  renderSavedViews();
  renderMetrics(items);
  renderDashboardConfigurator(items);
  renderSourceStrip();
  renderSourceCards();
  renderMappingList();
  renderSyncLog();
  renderApiMockConsole();
  renderAdminJobs();
  renderAlertCenter();
  renderBillingUsage();
  renderMemberManagement();
  renderMetricGlossary(items);
  renderLineChart(elements.trendChart, revenueSeries, demandSeries);
  renderLineChart(elements.deepTrendChart, revenueSeries.map((value, index) => value + index * multiplier), demandSeries);
  renderBars(elements.priceBars, items, "price");
  renderBars(elements.reviewBars, items, "review");
  renderAlerts(items);
  renderTrendInsights(items);
  renderCompetitorTable(items);
  renderCompareView();
  renderReportPreview(items);
  renderReportStatus();
  renderReportHistory();
  renderReportComments();
  renderIntegrationSettings();
  renderPermissionState();
  renderAlertRulePreview();
  renderStateDemo();
  if (state.autoReportGenerated) {
    renderAutoReport();
  } else {
  renderAutoReportPlaceholder();
  }
  renderLastUpdated();
  persistDemoState();
}

function setView(viewName, options = {}) {
  state.currentView = viewName;
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.classList.toggle("is-visible", panel.id === `${viewName}View`);
  });
  if (!options.silent) {
    persistDemoState();
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2200);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildReportMarkdown() {
  const project = getProject();
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const lines = [
    "# Amazon Lens Demo Report",
    "",
    `- 项目：${project.name}`,
    `- 站点：${state.marketplace}`,
    `- 周期：近 ${state.period} 天`,
    `- 数据源：${getConnectedSources(project)}/${project.sources.length} 已连接`,
    `- 样本数：${items.length}`,
    `- 预估销售额：${formatCurrency(stats.totalRevenue)}`,
    `- 预估销量：${formatNumber(stats.totalSales)}`,
    `- 均价：$${stats.avgPrice.toFixed(2)}`,
    `- 平均星级：${stats.avgRating.toFixed(1)}`,
    "",
    "## 数据接口",
    "",
    ...project.sources.map((source) => `- ${source.name}：${getStatusLabel(source.status)}，最近同步 ${source.lastSync}，覆盖 ${source.coverage}`),
    "",
    "## 核心结论",
    "",
    `当前头部品牌为 ${stats.topBrand ? stats.topBrand.brand : "暂无"}，头部份额约 ${stats.topShare.toFixed(1)}%。内容侧视频覆盖率约 ${stats.videoShare.toFixed(0)}%，新品进入需要先完成 A+、视频和差异化卖点。`,
    "",
    "## 竞品列表",
    "",
    "| 品牌 | ASIN | 价格 | 评分 | 评论 | 趋势 |",
    "| --- | --- | ---: | ---: | ---: | ---: |",
    ...items.map((item) => `| ${item.brand} | ${item.asin} | $${item.price.toFixed(2)} | ${item.rating.toFixed(1)} | ${formatNumber(item.reviews)} | ${item.trend.toFixed(1)}% |`),
  ];

  return lines.join("\n");
}

function buildAutoReportMarkdown() {
  const model = getAutoReportModel();
  const depth = elements.reportDepthSelect.value;
  const includeProfit = elements.includeProfitCheck.checked;
  const risks = getAutoReportRisks(model);
  const quality = getAutoReportQualityChecks(model);
  const lines = [
    `# ${model.project.name}选品分析报告`,
    "",
    `- 进入结论：${model.decision}`,
    `- 综合评分：${model.score}`,
    `- 数据置信度：${model.sourceConfidence.toFixed(0)}%`,
    `- 站点：Amazon ${state.marketplace}`,
    `- 周期：近 ${state.period} 天`,
    "",
    "## 风险提示",
    "",
    ...risks.map((risk) => `- ${risk.title}：${risk.body}`),
    "",
    "## 报告质量检查与待补数据",
    "",
    `- 报告覆盖度：${quality.score}%`,
    ...quality.checks.map((check) => `- ${check.title}：${check.body}`),
    "",
    "## 一、市场需求",
    "",
    `核心关键词合计月搜索量约 ${formatNumber(model.keyword.totalSearch)}，平均竞争度 ${model.keyword.avgCompetition.toFixed(2)}。主关键词 ${model.keyword.topKeyword.label} 月搜索量 ${formatNumber(model.keyword.topKeyword.searchVolume)}，Listing 数 ${formatNumber(model.keyword.topKeyword.listings)}。`,
    "",
    "| 关键词 | 搜索量 | Listing | 竞争度 |",
    "| --- | ---: | ---: | ---: |",
    ...model.keyword.rows.map((row) => `| ${row.label} | ${formatNumber(row.searchVolume)} | ${formatNumber(row.listings)} | ${row.competition.toFixed(2)} |`),
    "",
    "## 二、生命周期与季节性",
    "",
    `趋势峰值出现在 ${model.seasonality.peakMonth}，低点出现在 ${model.seasonality.lowMonth}，判断为${model.seasonality.label}。`,
    "",
    "## 三、整体市场体量",
    "",
    `当前筛选样本 ${model.items.length} 个，预估周期销售额 ${formatCurrency(model.stats.totalRevenue)}，预估销量 ${formatNumber(model.stats.totalSales)}。`,
    "",
    "## 四、新品占比与进入机会",
    "",
    `新品样本 ${model.newItems.length} 个，占比 ${model.newRatio.toFixed(1)}%。`,
    "",
    "## 五、评价质量与价格分析",
    "",
    `平均评论数 ${formatNumber(model.stats.avgReviews)}，平均评分 ${model.stats.avgRating.toFixed(1)}，均价 $${model.price.avgPrice.toFixed(2)}，主要价格带为 ${model.price.dominantBand ? model.price.dominantBand.label : "暂无"}。`,
  ];

  if (depth === "full") {
    lines.push(
      "",
      "## 六、卖家性质与品牌格局",
      "",
      `${model.sellers.map((seller) => `${seller.name} 销量占比 ${seller.salesShare.toFixed(1)}%`).join("，")}。头部品牌份额约 ${model.stats.topShare.toFixed(1)}%。`,
      "",
      "## 七、产品特性及痛点解决方案",
      "",
      ...model.project.painPoints.map(([pain, solution]) => `- ${pain}：${solution}`)
    );
  }

  lines.push(
    "",
    "## 八、进入策略建议",
    "",
    `建议以 ${model.keyword.topKeyword.label} 为核心词，避开头部品牌正面竞争，优先验证中价带、视频内容、Coupon 和评论增长节奏。`
  );

  if (includeProfit) {
    lines.push(
      "",
      "## 九、产品利润估算",
      "",
      `目标售价 $${model.profit.targetPrice.toFixed(2)}，产品成本 $${model.profit.productCost.toFixed(2)}，FBA 费用 $${model.profit.fbaFee.toFixed(2)}，推荐费 $${model.profit.referralFee.toFixed(2)}，预估毛利 $${model.profit.grossProfit.toFixed(2)}，毛利率 ${(model.profit.margin * 100).toFixed(1)}%。未计入货损、推广、人工和其他运营费用。`
    );
  }

  return lines.join("\n");
}

function generateNormalReport(options = {}) {
  if (!options.silent && !requirePermission("runReports", "生成分析报告")) {
    return false;
  }

  state.normalReportGenerated = true;
  state.normalReportGeneratedAt = new Date();
  const project = getProject();
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const content = buildReportMarkdown();
  renderReportPreview(getFilteredCompetitors());
  renderReportStatus();
  addReportHistory(
    "normal",
    `${project.shortName} 分析报告`,
    content,
    `样本 ${items.length} 个，预估销售额 ${formatCurrency(stats.totalRevenue)}，头部份额 ${stats.topShare.toFixed(1)}%。`
  );
  addAdminJob({
    type: "ai-report",
    name: "普通分析报告生成",
    status: "success",
    duration: "1.1s",
    detail: "已根据当前筛选快照生成普通分析报告。",
  });

  if (!options.silent) {
    showToast("分析报告已生成，可继续导出 Markdown");
  }

  return true;
}

function downloadTextFile(content, fileName, type = "text/markdown;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadReport() {
  if (!state.normalReportGenerated) {
    if (!requirePermission("runReports", "生成并导出分析报告")) {
      return;
    }
    generateNormalReport({ silent: true });
  }

  downloadTextFile(buildReportMarkdown(), `${getProject().shortName}-amazon-lens-demo-report.md`);
  addAdminJob({
    type: "export",
    name: "Markdown 报告导出",
    status: "success",
    duration: "0.4s",
    detail: "已导出当前普通分析报告 Markdown 文件。",
  });
  showToast("报告已导出，可用于评审会材料");
}

function buildPptReportHtml() {
  const project = getProject();
  const items = getFilteredCompetitors();
  const stats = getMarketStats(items);
  const model = getAutoReportModel();
  const latest = project.reportHistory[0];
  const topRows = [...items]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.brand)}</td>
          <td>${escapeHtml(item.asin)}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>${item.rating.toFixed(1)}</td>
          <td>${formatNumber(item.reviews)}</td>
          <td>${formatCurrency(item.revenue)}</td>
        </tr>
      `
    )
    .join("");
  const riskCards = getAutoReportRisks(model)
    .slice(0, 4)
    .map((risk) => `<li><strong>${escapeHtml(risk.title)}</strong><span>${escapeHtml(risk.body)}</span></li>`)
    .join("");

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(project.name)} PPT Demo</title>
  <style>
    @page { size: 10in 7.5in; margin: 0; }
    body { margin: 0; background: #f5f7f2; color: #10243a; font-family: "Microsoft YaHei", "PingFang SC", Arial, sans-serif; }
    .slide { box-sizing: border-box; width: 10in; min-height: 7.5in; padding: .58in .66in; page-break-after: always; background: linear-gradient(135deg, #fbf6ea 0%, #eef5ef 56%, #ffffff 100%); }
    .slide.alt { background: #ffffff; }
    .eyebrow { color: #9a6418; font-size: 14px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    h1 { margin: .28in 0 .18in; font-size: 42px; line-height: 1.14; }
    h2 { margin: 0 0 .26in; font-size: 30px; }
    p { font-size: 17px; line-height: 1.65; color: #40566c; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: .32in; }
    .kpi { padding: 18px; border-radius: 16px; background: rgba(255,255,255,.82); border: 1px solid #d7e3d2; }
    .kpi span { display: block; color: #657789; font-size: 13px; }
    .kpi strong { display: block; margin-top: 8px; color: #10243a; font-size: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; background: #fff; border-radius: 14px; overflow: hidden; }
    th { background: #183752; color: #fff; text-align: left; padding: 12px; }
    td { padding: 12px; border-bottom: 1px solid #e5ebef; }
    ul { display: grid; gap: 14px; padding: 0; list-style: none; }
    li { padding: 16px; border-left: 5px solid #d4892e; border-radius: 12px; background: #fff8ec; }
    li strong, li span { display: block; }
    li span { margin-top: 6px; color: #526476; line-height: 1.5; }
    .footer { margin-top: .4in; color: #708091; font-size: 13px; }
  </style>
</head>
<body>
  <section class="slide">
    <div class="eyebrow">Amazon Visual Analytics</div>
    <h1>${escapeHtml(project.name)}<br />选品评审 PPT Demo</h1>
    <p>${escapeHtml(project.category)} · Amazon ${escapeHtml(state.marketplace)} · 近 ${escapeHtml(state.period)} 天快照</p>
    <div class="kpi-grid">
      <div class="kpi"><span>样本数</span><strong>${items.length}</strong></div>
      <div class="kpi"><span>销售额</span><strong>${formatCurrency(stats.totalRevenue)}</strong></div>
      <div class="kpi"><span>头部份额</span><strong>${stats.topShare.toFixed(1)}%</strong></div>
      <div class="kpi"><span>进入结论</span><strong>${escapeHtml(model.decision)}</strong></div>
    </div>
    <p class="footer">由 Demo 本地生成，适合表达报告结构；真实 PPT 模板、图表截图和品牌规范后续接入服务端导出。</p>
  </section>
  <section class="slide alt">
    <div class="eyebrow">Market Overview</div>
    <h2>市场需求与进入门槛</h2>
    <div class="kpi-grid">
      <div class="kpi"><span>预估销量</span><strong>${formatNumber(stats.totalSales)}</strong></div>
      <div class="kpi"><span>平均价格</span><strong>$${stats.avgPrice.toFixed(2)}</strong></div>
      <div class="kpi"><span>平均星级</span><strong>${stats.avgRating.toFixed(1)}</strong></div>
      <div class="kpi"><span>数据置信度</span><strong>${model.sourceConfidence.toFixed(0)}%</strong></div>
    </div>
    <p>核心判断：${escapeHtml(latest?.summary || "请先生成分析报告，系统会把最新报告摘要同步到 PPT 中。")}</p>
  </section>
  <section class="slide alt">
    <div class="eyebrow">Competitor Landscape</div>
    <h2>重点竞品结构</h2>
    <table>
      <thead>
        <tr><th>品牌</th><th>ASIN</th><th>价格</th><th>评分</th><th>评论</th><th>销售额</th></tr>
      </thead>
      <tbody>${topRows || `<tr><td colspan="6">暂无可导出的竞品样本</td></tr>`}</tbody>
    </table>
  </section>
  <section class="slide">
    <div class="eyebrow">Decision</div>
    <h2>选品结论与下一步</h2>
    <ul>${riskCards || `<li><strong>暂无风险</strong><span>当前筛选条件没有触发明显风险。</span></li>`}</ul>
    <p>建议动作：围绕 ${escapeHtml(model.keyword.topKeyword.label)} 建立样品验证清单，优先复核利润、内容门槛和头部品牌份额，再进入采购或投放试测。</p>
  </section>
</body>
</html>`;
}

function downloadPptReport() {
  if (!state.normalReportGenerated) {
    if (!requirePermission("runReports", "生成并导出 PPT 报告")) {
      return;
    }
    generateNormalReport({ silent: true });
  }

  downloadTextFile(
    buildPptReportHtml(),
    `${getProject().shortName}-amazon-lens-report-demo.ppt`,
    "application/vnd.ms-powerpoint;charset=utf-8"
  );
  addAdminJob({
    type: "export",
    name: "PPT Demo 报告导出",
    status: "success",
    duration: "0.7s",
    detail: "已按当前报告快照导出可被 PowerPoint 打开的 Demo PPT 文件。",
  });
  renderAdminJobs();
  showToast("PPT Demo 已导出，可用于评审结构预览");
}

function downloadAutoReport() {
  downloadTextFile(buildAutoReportMarkdown(), `${getProject().shortName}-选品分析报告.md`);
  addAdminJob({
    type: "export",
    name: "自动选品报告导出",
    status: "success",
    duration: "0.5s",
    detail: "已导出自动选品报告 Markdown 文件。",
  });
  showToast("自动选品分析报告已导出");
}

function formatShortTime(date) {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return formatter.format(date).replace("/", "-");
}

function showCreateProjectError(message) {
  elements.createProjectError.textContent = message;
  elements.createProjectError.classList.add("is-visible");
}

function clearCreateProjectError() {
  elements.createProjectError.textContent = "";
  elements.createProjectError.classList.remove("is-visible");
}

function resetCreateProjectForm() {
  elements.createProjectForm.reset();
  elements.projectMarketplaceInput.value = "US";
}

function showEditProjectError(message) {
  elements.editProjectError.textContent = message;
  elements.editProjectError.classList.add("is-visible");
}

function clearEditProjectError() {
  elements.editProjectError.textContent = "";
  elements.editProjectError.classList.remove("is-visible");
}

function deleteProject(projectId) {
  if (!requirePermission("deleteProjects", "删除项目")) {
    return;
  }

  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    showToast("项目不存在或已被删除");
    return;
  }

  if (projects.length <= 1) {
    showToast("至少需要保留一个分析项目");
    return;
  }

  if (!window.confirm(`确定删除项目「${project.name}」吗？Demo 会从当前列表移除它。`)) {
    return;
  }

  const index = projects.findIndex((item) => item.id === projectId);
  projects.splice(index, 1);
  const fallback = projects[0];
  renderProjectOptions();
  applyProject(fallback.id, { silent: true });
  setView("projects");
  showToast(`已删除项目：${project.name}`);
}

function handleEditProject(event) {
  event.preventDefault();
  if (!requirePermission("manageProjects", "编辑项目资料")) {
    return;
  }

  clearEditProjectError();

  const project = getProject();
  const name = elements.editProjectNameInput.value.trim();
  const category = elements.editProjectCategoryInput.value.trim();
  const subtitle = elements.editProjectSubtitleInput.value.trim();
  const status = elements.editProjectStatusInput.value;

  if (!name) {
    showEditProjectError("请填写项目名称。");
    return;
  }

  if (!category) {
    showEditProjectError("请填写项目类目。");
    return;
  }

  if (!subtitle) {
    showEditProjectError("请填写项目说明。");
    return;
  }

  const duplicated = projects.some((item) => item.id !== project.id && item.name.trim().toLowerCase() === name.toLowerCase());
  if (duplicated) {
    showEditProjectError("已存在同名项目，请换一个项目名称。");
    return;
  }

  project.name = name;
  project.shortName = name.length > 6 ? name.slice(0, 6) : name;
  project.category = category;
  project.subtitle = subtitle;
  project.status = status;
  project.syncLog.unshift([formatShortTime(new Date()).slice(-5), `项目资料已更新：${name}。`, "success"]);
  project.syncLog = project.syncLog.slice(0, 4);
  renderProjectOptions();
  syncControlValues();
  renderAll();
  showToast("项目资料已保存");
}

function handleCreateProject(event) {
  event.preventDefault();
  if (!requirePermission("manageProjects", "创建项目")) {
    return;
  }

  clearCreateProjectError();

  const name = elements.projectNameInput.value.trim();
  const marketplace = elements.projectMarketplaceInput.value;
  const category = elements.projectCategoryInput.value.trim();
  const keywordLabels = parseListInput(elements.projectKeywordsInput.value);
  const asinLabels = parseListInput(elements.projectAsinsInput.value).map((asin) => asin.toUpperCase());

  if (!name) {
    showCreateProjectError("请填写项目名称。");
    return;
  }

  if (!marketplace) {
    showCreateProjectError("请选择亚马逊站点。");
    return;
  }

  if (!category) {
    showCreateProjectError("请填写项目类目。");
    return;
  }

  if (!keywordLabels.length && !asinLabels.length) {
    showCreateProjectError("请至少填写一个关键词或一个 ASIN，项目需要有分析对象。");
    return;
  }

  if (projects.some((project) => project.name.trim().toLowerCase() === name.toLowerCase())) {
    showCreateProjectError("已存在同名项目，请换一个项目名称。");
    return;
  }

  const invalidAsin = asinLabels.find((asin) => !/^[A-Z0-9]{10}$/.test(asin));
  if (invalidAsin) {
    showCreateProjectError(`ASIN「${invalidAsin}」格式不正确，应为 10 位字母数字组合。`);
    return;
  }

  const project = makeEmptyProject({
    name,
    marketplace,
    category,
    keywordLabels: keywordLabels.length ? keywordLabels : [asinLabels[0]],
    asinLabels,
  });

  projects.unshift(project);
  renderProjectOptions();
  resetCreateProjectForm();
  applyProject(project.id, { silent: true });
  setView("dashboard");
  showToast(`已创建并进入项目：${project.name}`);
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  elements.roleSwitcher.addEventListener("change", () => {
    state.currentRole = elements.roleSwitcher.value;
    renderPermissionState();
    renderMemberManagement();
    persistDemoState();
    showToast(`已切换为${getCurrentRole().label}`);
  });

  elements.projectSwitcher.addEventListener("change", () => {
    applyProject(elements.projectSwitcher.value);
  });

  elements.createProjectForm.addEventListener("submit", handleCreateProject);
  elements.editProjectForm.addEventListener("submit", handleEditProject);

  elements.resetFiltersButton.addEventListener("click", resetFilters);

  elements.csvFileInput.addEventListener("change", async () => {
    if (!requirePermission("importData", "上传 CSV 文件")) {
      elements.csvFileInput.value = "";
      return;
    }

    const file = elements.csvFileInput.files?.[0];
    if (!file) {
      return;
    }
    const text = await file.text();
    loadCsvText(text, file.name);
  });

  elements.downloadCsvTemplateButton.addEventListener("click", downloadCsvTemplate);
  elements.loadSampleCsvButton.addEventListener("click", () => {
    if (!requirePermission("importData", "载入示例 CSV")) {
      return;
    }
    loadSampleCsv();
  });
  elements.previewCsvButton.addEventListener("click", previewCsvImport);
  elements.confirmImportButton.addEventListener("click", confirmCsvImport);
  elements.commentForm.addEventListener("submit", handleAddComment);

  [elements.jobStatusFilter, elements.jobTypeFilter].forEach((select) => {
    select.addEventListener("change", () => {
      state.jobStatusFilter = elements.jobStatusFilter.value;
      state.jobTypeFilter = elements.jobTypeFilter.value;
      renderAdminJobs();
      showToast("任务筛选已应用");
    });
  });

  elements.retrySelectedJobButton.addEventListener("click", retrySelectedJob);

  [elements.alertStatusFilter, elements.alertTypeFilter].forEach((select) => {
    select.addEventListener("change", () => {
      state.alertStatusFilter = elements.alertStatusFilter.value;
      state.alertTypeFilter = elements.alertTypeFilter.value;
      renderAlertCenter();
      persistDemoState();
      showToast("提醒筛选已应用");
    });
  });

  elements.ackAlertButton.addEventListener("click", () => updateSelectedAlertStatus("acknowledged"));
  elements.ignoreAlertButton.addEventListener("click", () => updateSelectedAlertStatus("ignored"));
  elements.resetAlertButton.addEventListener("click", () => updateSelectedAlertStatus("open"));
  elements.upgradePlanButton.addEventListener("click", () => updateSubscriptionPlan("pro"));
  elements.restorePlanButton.addEventListener("click", () => updateSubscriptionPlan("growth"));
  elements.inviteMemberForm.addEventListener("submit", handleInviteMember);
  elements.memberList.addEventListener("change", (event) => {
    const select = event.target.closest(".member-role-select");
    if (!select) {
      return;
    }
    updateMemberRole(select.dataset.memberId, select.value);
  });
  elements.memberList.addEventListener("click", (event) => {
    const button = event.target.closest(".remove-member-button");
    if (!button) {
      return;
    }
    removeWorkspaceMember(button.dataset.memberId);
  });

  elements.apiMockEndpointSelect.addEventListener("change", () => {
    state.apiMockEndpoint = elements.apiMockEndpointSelect.value;
    renderApiMockConsole();
    persistDemoState();
    showToast("API Mock 响应已切换");
  });
  elements.apiMockBaseUrlInput.addEventListener("change", () => {
    state.apiMockBaseUrl = elements.apiMockBaseUrlInput.value.trim() || DEFAULT_API_MOCK_BASE_URL;
    renderApiMockConsole();
    persistDemoState();
    showToast("本地 Mock API 地址已更新");
  });
  elements.refreshApiMockButton.addEventListener("click", () => {
    renderApiMockConsole();
    showToast("API Mock 响应已刷新");
  });
  elements.copyApiCurlButton.addEventListener("click", copyCurrentApiCurlCommand);
  elements.clearApiMockHistoryButton.addEventListener("click", () => {
    state.apiMockHistory = [];
    renderApiMockHistory();
    showToast("请求历史已清空");
  });
  elements.downloadOpenApiButton.addEventListener("click", downloadOpenApiSpec);
  elements.downloadOpenApiYamlButton.addEventListener("click", downloadOpenApiYamlSpec);
  elements.downloadPostmanCollectionButton.addEventListener("click", downloadPostmanCollection);
  elements.downloadPostmanEnvironmentButton.addEventListener("click", downloadPostmanEnvironment);

  [
    elements.marketplaceFilter,
    elements.periodFilter,
    elements.keywordFilter,
    elements.brandFilter,
    elements.priceFilter,
  ].forEach((select) => {
    select.addEventListener("change", () => {
      state.marketplace = elements.marketplaceFilter.value;
      state.period = elements.periodFilter.value;
      state.keyword = elements.keywordFilter.value;
      state.brand = elements.brandFilter.value;
      state.price = elements.priceFilter.value;
      state.normalReportGenerated = false;
      state.normalReportGeneratedAt = null;
      renderAll();
      showToast("筛选条件已应用");
    });
  });

  elements.refreshButton.addEventListener("click", () => {
    if (!requirePermission("refreshData", "刷新项目数据")) {
      return;
    }

    const project = getProject();
    const now = new Date();
    refreshProjectSnapshot(project, now);
    const nextSync = calculateNextSyncAt(project.refreshRate, now);
    project.nextSyncAt = nextSync ? nextSync.toISOString() : "";
    project.scheduleFrequency = project.refreshRate;
    addAdminJob({
      type: "sync",
      name: "手动刷新项目数据",
      status: "success",
      duration: "1.0s",
      detail: "已刷新接口同步时间与趋势指标，原始数据仍以 Demo 模拟口径展示。",
    });
    project.syncLog.unshift([formatShortTime(now).slice(-5), "手动刷新完成，已更新接口同步时间与趋势指标。", "success"]);
    project.syncLog = project.syncLog.slice(0, 4);
    state.normalReportGenerated = false;
    state.normalReportGeneratedAt = null;
    renderAll();
    showToast("数据已刷新，接口同步状态已更新");
  });

  elements.saveViewButton.addEventListener("click", saveCurrentView);

  elements.saveDashboardLayoutButton.addEventListener("click", () => {
    const project = getProject();
    getProjectSettings(project);
    project.syncLog.unshift([formatShortTime(new Date()).slice(-5), `仪表盘布局已保存：显示 ${project.dashboardLayout.visibleMetrics.length} 个指标。`, "success"]);
    project.syncLog = project.syncLog.slice(0, 4);
    renderAll();
    showToast("仪表盘布局已保存");
  });

  elements.resetDashboardLayoutButton.addEventListener("click", () => {
    const project = getProject();
    getProjectSettings(project);
    project.dashboardLayout.visibleMetrics = [...defaultDashboardMetrics];
    renderAll();
    showToast("仪表盘指标已恢复默认");
  });

  elements.exportButton.addEventListener("click", () => {
    setView("reports");
    showToast("已切换到报告预览，可继续导出");
  });

  elements.generateReportButton.addEventListener("click", () => {
    if (generateNormalReport()) {
      setView("reports");
    }
  });

  elements.downloadReportButton.addEventListener("click", downloadReport);
  elements.downloadPptButton.addEventListener("click", downloadPptReport);

  elements.saveSettingsButton.addEventListener("click", saveProjectSettings);
  elements.runScheduledSyncButton.addEventListener("click", runScheduledSync);
  elements.resetDemoDataButton.addEventListener("click", clearPersistedDemoState);
  elements.generateApiKeyButton.addEventListener("click", generateApiKey);
  elements.saveIntegrationButton.addEventListener("click", saveIntegrationSettings);
  elements.pushLatestReportButton.addEventListener("click", pushLatestReport);

  elements.runCompareButton.addEventListener("click", () => {
    renderCompareResults();
    showToast("候选产品对比已刷新");
  });

  [
    elements.priceThresholdInput,
    elements.ratingThresholdInput,
    elements.reviewThresholdInput,
    elements.keywordHeatThresholdInput,
    elements.alertRuleLogicInput,
  ].forEach((control) => {
    control.addEventListener("input", () => {
      renderAlertRulePreview();
    });
    control.addEventListener("change", () => {
      renderAlertRulePreview();
    });
  });

  elements.alertRuleLogicInput.addEventListener("change", () => {
    renderAlertRulePreview();
    showToast("预警组合逻辑已更新，保存后生效到项目日志");
  });

  elements.showEmptyStateButton.addEventListener("click", () => {
    state.stateDemo = "empty";
    renderStateDemo();
    showToast("已切换为空状态示例");
  });

  elements.showErrorStateButton.addEventListener("click", () => {
    state.stateDemo = "error";
    renderStateDemo();
    showToast("已切换为错误状态示例");
  });

  elements.showPermissionStateButton.addEventListener("click", () => {
    state.stateDemo = "permission";
    renderStateDemo();
    showToast("已切换为无权限状态示例");
  });

  elements.generateAutoReportButton.addEventListener("click", () => {
    if (!requirePermission("runReports", "生成自动选品报告")) {
      return;
    }

    state.autoReportGenerated = true;
    renderAutoReport();
    const model = getAutoReportModel();
    const quality = getAutoReportQualityChecks(model);
    addReportHistory(
      "auto",
      `${model.project.shortName} 选品报告`,
      buildAutoReportMarkdown(),
      `${model.decision}，综合评分 ${model.score}，数据置信度 ${model.sourceConfidence.toFixed(0)}%，报告覆盖度 ${quality.score}%。`
    );
    addAdminJob({
      type: "ai-report",
      name: "自动选品报告生成",
      status: model.sourceConfidence < 80 ? "warning" : "success",
      duration: "3.2s",
      detail: `已完成需求、竞争、风险、利润估算和报告质量检查，覆盖度 ${quality.score}%。低置信度时需要人工复核。`,
      error: model.sourceConfidence < 80 ? "数据源未完全连接" : "",
      retryable: false,
    });
    setView("autoReport");
    showToast("已按模板逻辑生成选品分析报告");
  });

  elements.downloadAutoReportButton.addEventListener("click", () => {
    if (!state.autoReportGenerated) {
      if (!requirePermission("runReports", "生成并导出自动报告")) {
        return;
      }
      state.autoReportGenerated = true;
      renderAutoReport();
    }
    downloadAutoReport();
  });

  [elements.reportDepthSelect, elements.includeProfitCheck].forEach((control) => {
    control.addEventListener("change", () => {
      if (state.autoReportGenerated) {
        renderAutoReport();
        showToast("报告配置已更新");
      }
    });
  });

  elements.focusSelectedCompetitorButton.addEventListener("click", () => {
    const project = getProject();
    const target = project.competitors.find((item) => item.asin === state.selectedCompetitorAsin);
    if (!target) {
      showToast("请先选择一个竞品");
      return;
    }

    target.focus = !target.focus;
    renderAll();
    showToast(target.focus ? `已关注 ${target.brand}` : `已取消关注 ${target.brand}`);
  });

  elements.markTopButton.addEventListener("click", () => {
    const project = getProject();
    project.competitors
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 3)
      .forEach((item) => {
        item.focus = true;
      });
    renderAll();
    showToast("已将销售额 Top 3 加入重点监控");
  });

  elements.testConnectionButton.addEventListener("click", () => {
    const project = getProject();
    const unhealthySources = project.sources.filter((source) => source.status !== "connected");
    showToast(
      unhealthySources.length
        ? `${unhealthySources.map((source) => source.name).join("、")} 需要重新授权或补传文件`
        : "全部数据接口连接正常"
    );
  });

  elements.uploadCsvButton.addEventListener("click", () => {
    if (!requirePermission("importData", "载入示例 CSV")) {
      return;
    }

    loadSampleCsv();
    showToast("已载入示例 CSV，请确认字段映射后导入");
  });
}

renderProjectOptions();
renderFilterOptions();
syncControlValues();
renderCsvImportWorkspace();
bindEvents();
window.addEventListener("beforeunload", persistDemoState);
setView(state.currentView, { silent: true });
renderAll();
