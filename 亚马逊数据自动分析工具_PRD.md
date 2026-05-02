# 亚马逊数据自动分析工具 PRD

版本：v0.1  
日期：2026-04-26  
目标用户：亚马逊选品团队、运营负责人、广告投放负责人、供应链/采购负责人  
产品定位：把关键词、ASIN、竞品、广告、利润和报告生成串成一套自动化选品分析工作台。

---

## 1. 背景与问题

当前选品分析主要依赖人工整理截图、Excel、第三方工具导出表和 PPT 报告。以“304 不锈钢猫饮水机”项目为例，分析过程需要手工判断市场需求、价格分布、评论门槛、评分分布、品牌格局、FBA/AMZ 占比、A+ 视频、广告竞价和利润模型。

主要痛点：

- 数据来源分散：Amazon 官方接口、广告后台、卖家精灵/Jungle Scout/Keepa、Google Trends、Excel、人工调研混在一起。
- 口径容易混乱：月搜索量、月购买量、预估销量、首页平均销量、到仓成本、落地总成本、广告占比经常被混用。
- 报告产出慢：每个类目都要重新整理表格、图表和结论话术。
- 结论依赖经验：同样一组数据，不同人对“能不能做”的判断可能不一致。
- 后续追踪弱：选品报告做完后，价格、评分、广告成本、竞品变化没有持续监控。

产品目标是建立一个统一系统：输入关键词或 ASIN，自动采集/导入数据，统一计算指标，生成选品结论和可导出的报告。

---

## 2. 产品目标

### 2.1 MVP 目标

MVP 先解决“从数据导入到自动生成选品分析报告”的闭环。

- 支持创建选品项目，绑定站点、类目、关键词、ASIN 样本。
- 支持导入第三方工具 Excel/CSV，例如关键词数据、市场样本、竞品 ASIN 表。
- 支持手动录入售价、采购价、头程、重量、FBA、广告占比、售后准备金。
- 自动生成市场需求、竞争门槛、卖家格局、内容门槛、利润测算、风险评分。
- 输出 Markdown/Word/PPT 结构化报告，报告风格对齐当前选品调研模板。

### 2.2 V1 目标

- 接入 Amazon SP-API，自动获取目录、价格、费用、销售与流量报表等数据。
- 接入 Amazon Ads API，获取广告花费、CPC、ACOS、关键词表现。
- 支持定时刷新项目数据，生成趋势对比。
- 支持多项目、多用户、多站点管理。

### 2.3 V2 目标

- 建立类目机会库，按机会分、利润分、竞争分自动排序。
- 支持 AI 结论生成和异常解释。
- 支持竞品监控、价格预警、广告预算预警、评论风险预警。
- 支持对接供应链报价、样品测试、采购立项流程。

---

## 3. 用户角色

| 角色 | 核心诉求 | 典型动作 |
|---|---|---|
| 选品负责人 | 快速判断一个方向值不值得继续 | 创建项目、导入关键词和竞品数据、查看综合评分 |
| 亚马逊运营 | 判断竞争门槛和打法 | 查看价格带、评论门槛、FBA/AMZ、A+、视频、品牌集中度 |
| 广告投放负责人 | 估算推广难度和预算 | 查看 PPC、CPC、ACOS、关键词转化、广告占比敏感性 |
| 采购/供应链 | 判断目标成本和配置空间 | 查看成本上限、利润倒推、重量档位、售后准备金 |
| 管理层 | 看结论，不看原始表 | 查看一页式结论、风险等级、是否进入下一阶段 |

---

## 4. 范围定义

### 4.1 MVP 包含

- 项目管理
- 数据导入
- 数据清洗与字段映射
- 指标计算
- 选品评分
- 利润测算
- 报告生成
- 基础权限管理

### 4.2 MVP 不包含

- 自动爬取 Amazon 前台页面
- 自动下单、自动改价、自动改 Listing
- 自动创建或调整广告活动
- 直接替代卖家精灵、Jungle Scout、Keepa 的全部功能
- 保证第三方工具预估销量准确性

### 4.3 合规原则

- 官方可接的数据优先走 Amazon SP-API、Amazon Ads API、Data Kiosk。
- 关键词搜索量、竞品预估销量等官方不完整开放的数据，MVP 以第三方工具导入和人工补录为主。
- 不设计绕过登录、绕过验证码、批量抓取受保护页面的能力。
- 对用户授权数据做最小权限、加密存储和审计。

---

## 5. 数据来源规划

### 5.1 官方数据源

| 数据源 | 用途 | 说明 |
|---|---|---|
| SP-API Catalog Items API | ASIN 基础信息、图片、类目、变体关系、sales rank | 可按关键词或 identifier 搜索 catalog item |
| SP-API Product Pricing API | 价格、竞争报价、Featured Offer 相关数据 | 用于竞品价格与 Buy Box/Featured Offer 分析 |
| SP-API Product Fees API | 推荐费、FBA 费用估算 | 用于利润测算的官方费用参考 |
| SP-API Reports API | 订单、库存、退货、FBA、结算、业务报表 | 适合卖家自身经营数据，不等于市场全量竞品数据 |
| SP-API Data Kiosk | GraphQL 查询销售与流量等数据 | Amazon 文档说明其返回 JSONL，并逐步承接部分 Reports 能力 |
| Amazon Ads API | 广告活动、广告报表、CPC、ACOS、预算、投放表现 | 需要申请和授权 |
| Customer Feedback API | ASIN 或 Browse Node 反馈洞察 | 可辅助痛点和质量分析 |

### 5.2 第三方/人工数据源

| 数据源 | MVP 接入方式 | 典型字段 |
|---|---|---|
| 卖家精灵/Jungle Scout/Helium10 | Excel/CSV 导入 | 搜索量、购买量、在线 listing、竞品预估销量、品牌、评分、评论 |
| Keepa | CSV/API 二期接入 | 上架时间、价格历史、BSR 历史、Buy Box 历史 |
| Google Trends | 手动导入或后期 API/半自动 | 趋势指数、季节性 |
| 供应链报价 | 手动录入/Excel 导入 | 采购价、包材、头程、重量、MOQ、交期 |
| 人工调研 | 表单录入 | 痛点、卖点、专利风险、竞品链接 |

---

## 6. 核心功能需求

### 6.1 项目管理

用户故事：

作为选品负责人，我希望创建一个选品项目，并把所有关键词、ASIN、成本和结论都沉淀在同一个项目下。

功能要求：

- 新建项目：项目名、站点、类目、目标产品、目标售价、负责人。
- 支持项目状态：待调研、调研中、待评审、已通过、已否决、持续监控。
- 支持项目复制：用已有项目模板快速创建新类目分析。
- 支持附件：上传 Excel、CSV、截图、PDF、PPT、供应商报价单。

验收标准：

- 用户能在 3 分钟内创建项目并完成基础信息录入。
- 每个项目能独立保存数据源、分析结果、报告版本。

### 6.2 数据导入与字段映射

用户故事：

作为运营，我希望直接上传第三方工具导出的 Excel，系统能识别字段并转换成统一口径。

功能要求：

- 支持 `.xlsx`、`.csv`、`.tsv`。
- 支持导入类型：关键词表、ASIN 样本表、市场分析表、广告报表、成本表。
- 支持字段映射模板，例如“月搜索量”映射到 `monthly_search_volume`。
- 支持导入预览、错误行提示、重复 ASIN 合并。
- 支持数据口径标签：官方、第三方预估、人工录入、计算值。

验收标准：

- 导入失败时明确提示缺失字段。
- 同一项目重复导入时可以选择覆盖、追加、按日期快照保存。

### 6.3 市场需求分析

指标：

- 核心关键词月搜索量
- 月购买量/购买转化参考值
- 在线 listing 数量
- 需求供给比：`月搜索量 / 在线 listing 数量`
- 竞争度：`月搜索量 / 在线 listing 数量 / 30`
- 搜索趋势
- 季节性强度

系统结论示例：

- `需求成立且购买行为明确`
- `泛词大但精准词弱，需要谨慎`
- `核心词流量集中，长尾词不足`
- `旺季明显，需要提前备货`

### 6.4 竞争门槛分析

指标：

- 价格分布
- 评论数分布
- 评分分布
- 上架时间结构
- 新品占比
- Top10/Top20 集中度
- 头部品牌销量份额
- AMZ 自营占比
- FBA/FBM 占比
- A+、视频、新品内容占比

系统结论示例：

- `评论门槛高，属于成熟市场`
- `品牌集中度低，新卖家仍有切入空间`
- `FBA 是入场标配`
- `A+ 与视频已成为新品放量基础配置`

### 6.5 品牌与卖家格局分析

功能要求：

- 统计品牌数量、卖家数量、品牌份额。
- 识别头部品牌：按销量、销售额、评论数、曝光位综合排序。
- 统计卖家所在地分布。
- 统计 FBA、FBM、AMZ 自营结构。
- 输出品牌集中度判断。

关键判断：

- 如果 Top3 品牌份额过高，标记为“品牌集中风险”。
- 如果 AMZ 自营销量占比较高，标记为“平台自营压力”。
- 如果中国卖家占比较高，标记为“供应链与价格竞争激烈”。

### 6.6 利润测算

基础公式：

```text
推荐费 = 售价 * 类目推荐费率
广告成本 = 售价 * 目标广告占比
剩余利润 = 售价 - 落地总成本 - 推荐费 - FBA费 - 广告成本 - 售后准备金
净利率 = 剩余利润 / 售价
```

成本口径：

```text
落地总成本 = 采购价 + 包材 + 头程 + 关税/清关 + 入仓前损耗
成本上限 = 售价 - 推荐费 - FBA费 - 广告成本 - 售后准备金 - 目标净利
```

功能要求：

- 支持按售价带倒推成本上限。
- 支持按重量档位模拟 FBA 变化。
- 支持广告占比敏感性分析。
- 支持售后准备金敏感性分析。
- 支持毛利率、净利率、盈亏平衡点展示。

验收标准：

- 用户输入售价、落地成本、广告占比后，系统即时给出利润和风险提示。
- 所有费用字段必须带口径说明，避免“到仓成本”和“产品成本”混淆。

### 6.7 选品综合评分

评分维度建议：

| 维度 | 权重 | 指标 |
|---|---:|---|
| 需求空间 | 25% | 搜索量、购买量、趋势、季节性 |
| 竞争强度 | 25% | 评论门槛、品牌集中度、头部份额、AMZ 占比 |
| 利润空间 | 25% | 净利率、成本上限、广告敏感性、FBA 敏感性 |
| 差异化机会 | 15% | 差评痛点、功能空白、内容缺口、价格带空白 |
| 风险控制 | 10% | 专利、售后、认证、供应链复杂度 |

输出结果：

- `80-100`：建议进入供应链验证
- `65-79`：建议继续深挖，需要明确差异化
- `50-64`：谨慎观察，需补关键数据
- `<50`：不建议立项

### 6.8 报告生成

报告结构：

1. 项目概览
2. 市场需求
3. 生命周期与季节性
4. 市场体量
5. 新品占比
6. 价格分布
7. 评论与评分门槛
8. 品牌与卖家格局
9. 内容门槛
10. 广告门槛
11. 产品痛点
12. 利润测算
13. 风险清单
14. 最终建议

导出格式：

- MVP：Markdown、Excel
- V1：Word、PPT
- V2：在线分享链接、项目评审页

报告生成原则：

- 每个结论都要绑定数据来源。
- 第三方预估数据必须标记为“预估”。
- 人工录入数据必须保留录入人和录入时间。
- 不足以支撑结论的数据要显示“缺数据”，不能硬写结论。

---

## 7. 系统架构

```mermaid
flowchart TB
  U["用户层：选品/运营/广告/采购"] --> FE["前端 Web 工作台"]
  FE --> API["后端 API 网关"]
  API --> AUTH["认证与权限"]
  API --> PROJECT["项目服务"]
  API --> IMPORT["数据导入服务"]
  API --> ANALYSIS["分析引擎"]
  API --> REPORT["报告生成服务"]

  IMPORT --> QUEUE["任务队列"]
  QUEUE --> CONNECTORS["数据连接器"]
  CONNECTORS --> SPAPI["Amazon SP-API"]
  CONNECTORS --> ADS["Amazon Ads API"]
  CONNECTORS --> THIRD["第三方 Excel/API"]
  CONNECTORS --> MANUAL["人工录入"]

  CONNECTORS --> RAW["原始数据湖/对象存储"]
  RAW --> ETL["清洗与标准化"]
  ETL --> DB["PostgreSQL 业务库"]
  ETL --> WAREHOUSE["分析仓库 ClickHouse/DuckDB"]

  ANALYSIS --> DB
  ANALYSIS --> WAREHOUSE
  REPORT --> DB
  REPORT --> EXPORT["Markdown/Excel/Word/PPT"]

  API --> LOG["审计日志与任务日志"]
```

### 7.1 技术栈建议

| 层级 | 建议技术 | 说明 |
|---|---|---|
| 前端 | Next.js 或 React + Ant Design Pro | 偏后台工作台，重表格、筛选、图表 |
| 后端 | Python FastAPI | 适合数据分析、报表和异步任务 |
| 任务队列 | Celery + Redis 或 BullMQ + Redis | 导入、同步、报告生成异步化 |
| 主库 | PostgreSQL | 项目、用户、配置、指标结果 |
| 分析 | DuckDB 起步，后期 ClickHouse | 批量样本、历史快照、趋势计算 |
| 文件存储 | 本地 MinIO/S3/对象存储 | 保存 Excel、原始报告、导出文件 |
| 数据处理 | pandas / polars | 清洗 Excel、CSV、JSONL |
| 报告 | Markdown + python-docx + python-pptx | MVP 先 Markdown/Excel，后续 Word/PPT |
| AI 结论 | LLM + 规则模板 | 先规则生成，再让模型润色 |

---

## 8. 数据模型草案

### 8.1 核心表

| 表名 | 说明 |
|---|---|
| `users` | 用户 |
| `organizations` | 团队/公司 |
| `projects` | 选品项目 |
| `data_sources` | 数据源记录 |
| `import_jobs` | 导入任务 |
| `keywords` | 关键词主表 |
| `keyword_snapshots` | 关键词指标快照 |
| `asins` | ASIN 主表 |
| `asin_snapshots` | ASIN 指标快照 |
| `brands` | 品牌 |
| `sellers` | 卖家 |
| `price_bands` | 价格分布 |
| `review_bands` | 评论分布 |
| `rating_bands` | 评分分布 |
| `cost_models` | 成本模型 |
| `profit_scenarios` | 利润测算场景 |
| `analysis_results` | 分析结果 |
| `report_versions` | 报告版本 |
| `audit_logs` | 审计日志 |

### 8.2 关键字段示例

`projects`

- `id`
- `name`
- `marketplace`
- `category`
- `target_product`
- `target_price`
- `status`
- `owner_id`
- `created_at`
- `updated_at`

`keyword_snapshots`

- `project_id`
- `keyword`
- `monthly_search_volume`
- `monthly_purchase_count`
- `online_listing_count`
- `demand_supply_ratio`
- `competition_index`
- `source_type`
- `snapshot_date`

`asin_snapshots`

- `asin`
- `title`
- `brand`
- `seller`
- `price`
- `monthly_sales_estimate`
- `monthly_revenue_estimate`
- `rating`
- `review_count`
- `launch_date`
- `fulfillment_type`
- `has_a_plus`
- `has_video`
- `source_type`
- `snapshot_date`

`profit_scenarios`

- `project_id`
- `sale_price`
- `landed_cost`
- `referral_fee`
- `fba_fee`
- `ad_cost`
- `aftersales_reserve`
- `net_profit`
- `net_margin`
- `scenario_name`

---

## 9. API 草案

| 方法 | 路径 | 说明 |
|---|---|---|
| `POST` | `/api/projects` | 创建项目 |
| `GET` | `/api/projects` | 项目列表 |
| `GET` | `/api/projects/{id}` | 项目详情 |
| `POST` | `/api/projects/{id}/imports` | 上传并创建导入任务 |
| `GET` | `/api/imports/{job_id}` | 查看导入状态 |
| `POST` | `/api/projects/{id}/analyze` | 触发分析 |
| `GET` | `/api/projects/{id}/analysis` | 获取分析结果 |
| `POST` | `/api/projects/{id}/profit-scenarios` | 创建利润测算 |
| `GET` | `/api/projects/{id}/report` | 获取报告预览 |
| `POST` | `/api/projects/{id}/exports` | 导出报告 |
| `GET` | `/api/connectors` | 查看可用数据连接器 |
| `POST` | `/api/connectors/sp-api/auth` | 发起 SP-API 授权 |
| `POST` | `/api/connectors/ads/auth` | 发起 Ads API 授权 |

---

## 10. 权限与安全

权限模型：

- `owner`：管理团队、授权、删除项目。
- `manager`：创建项目、导入数据、生成报告。
- `analyst`：查看和分析项目，不能改授权。
- `viewer`：只读查看报告。

安全要求：

- API token、OAuth refresh token 必须加密存储。
- 数据导入文件保留原始版本，便于追溯。
- 所有报告结论保留生成时间和数据快照 ID。
- 所有导出动作写审计日志。
- 删除项目采用软删除。
- 默认不采集买家 PII；如后续接订单 PII，必须单独做权限与合规评审。

---

## 11. 关键页面

### 11.1 项目列表页

显示：

- 项目名称
- 站点
- 类目
- 状态
- 综合评分
- 最近更新时间
- 负责人

操作：

- 新建项目
- 复制项目
- 导出报告
- 进入详情

### 11.2 项目驾驶舱

模块：

- 一句话结论
- 综合评分卡
- 市场需求卡
- 竞争门槛卡
- 利润空间卡
- 风险提示卡
- 数据完整度

### 11.3 数据导入页

模块：

- 上传文件
- 选择导入类型
- 字段映射
- 数据预览
- 错误提示
- 导入历史

### 11.4 分析详情页

标签页：

- 市场需求
- 价格与评论
- 品牌/卖家
- 广告门槛
- 利润测算
- 痛点与差异化
- 风险清单

### 11.5 报告页

功能：

- 自动生成报告大纲
- 支持编辑结论文字
- 支持插入/隐藏图表
- 支持导出 Markdown/Excel/Word/PPT

---

## 12. 分析规则示例

### 12.1 市场需求判断

| 条件 | 结论 |
|---|---|
| 核心精准词搜索量高、购买量高 | 需求明确 |
| 搜索量高但购买量低 | 可能是泛流量或低转化词 |
| 精准词搜索量低、泛词高 | 细分方向需谨慎 |
| Google Trends 长期上升 | 长期需求向好 |
| 单月峰值明显且多年重复 | 强季节性 |

### 12.2 竞争门槛判断

| 条件 | 结论 |
|---|---|
| 500+ 评论产品占比高 | 评论壁垒明显 |
| 评分集中在 4.3+ | 用户质量预期高 |
| 近一年新品有销量 | 新品仍有机会 |
| Top10 销量份额高 | 头部集中度高 |
| AMZ 自营份额高 | 平台自营压力 |

### 12.3 利润风险判断

| 条件 | 结论 |
|---|---|
| 净利率低于 10% | 不建议立项 |
| 净利率 10%-15% | 容错低 |
| 净利率 15%-25% | 可继续验证 |
| 广告占比超过 15% 后亏损 | 对广告敏感 |
| 重量上升一个 FBA 档位后亏损 | 对重量敏感 |

---

## 13. MVP 开发排期

### 第 1 阶段：基础框架，2 周

- 项目管理
- 用户和权限
- 文件上传
- 数据导入任务
- PostgreSQL 基础表
- Excel/CSV 解析

### 第 2 阶段：分析引擎，2-3 周

- 关键词分析
- ASIN 样本分析
- 价格/评论/评分分布
- 品牌/卖家格局
- 利润测算
- 综合评分

### 第 3 阶段：报告生成，2 周

- Markdown 报告
- Excel 数据包导出
- 结论模板
- 报告版本管理
- 数据完整度提示

### 第 4 阶段：官方 API 接入，3-5 周

- SP-API OAuth
- Catalog Items
- Product Pricing
- Product Fees
- Reports/Data Kiosk
- Ads API 授权与广告报表

---

## 14. 成功指标

产品效率指标：

- 单个选品项目从建档到初版报告：从 4-8 小时降低到 30 分钟以内。
- Excel/CSV 导入成功率：> 95%。
- 报告中自动生成结论覆盖率：> 80%。
- 关键指标口径错误率：< 2%。

业务判断指标：

- 每周可评估项目数提升 3 倍。
- 进入供应链验证的项目均有完整利润测算。
- 被否决项目能明确记录否决原因。
- 项目复盘时能追溯当时的数据快照。

---

## 15. 风险与待确认问题

### 15.1 风险

- 关键词搜索量、竞品预估销量并非 Amazon 官方完整开放数据，需要第三方工具或人工导入。
- Amazon Ads API 需要申请和授权，不一定能立即接入。
- SP-API 权限、角色、速率限制会影响实时性。
- 不同第三方工具字段名和口径差异很大，需要维护导入模板。
- AI 生成结论必须基于结构化指标，不能凭空补数据。

### 15.2 待确认

- 第一版是否只服务内部团队，还是未来做多租户 SaaS。
- 是否已有 SP-API 开发者账号和 Amazon Ads API 访问权限。
- 第三方数据主要来自卖家精灵、Jungle Scout、Helium10、Keepa 中的哪几个。
- 第一版报告优先导出 PPT 还是 Word。
- 是否需要支持中文和英文双语报告。
- 是否接入供应链报价和样品测试流程。

---

## 16. 官方资料参考

- [Amazon SP-API Catalog Items API](https://developer-docs.amazon.com/sp-api/docs/catalog-items-api-v2022-04-01-reference)
- [Amazon SP-API Product Fees API](https://developer-docs.amazon.com/sp-api/reference/product-fees-v0)
- [Amazon SP-API Reports API](https://developer-docs.amazon.com/sp-api/reference/reports-v2021-06-30)
- [Amazon SP-API Data Kiosk API](https://developer-docs.amazon.com/sp-api/docs/data-kiosk-api)
- [Amazon Ads API](https://advertising.amazon.com/API)
- [Amazon Ads API Policies](https://advertising.amazon.com/resources/ad-policy/api)

