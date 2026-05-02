import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, PresentationFile } from "file:///C:/Users/47761/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";

const inputPath = "D:/XUQIUFENXI/亚马逊美国站304不锈钢猫饮水机选品报告-可编辑版.pptx";
const outputDir = "D:/XUQIUFENXI/outputs/ppt_data_tables_20260421";
const outputPath = path.join(outputDir, "亚马逊美国站304不锈钢猫饮水机选品报告-可编辑版-数据落实版.pptx");

const COLORS = {
  navy: "#18324B",
  orange: "#F28C28",
  orangeLight: "#FFF2E2",
  text: "#1F2937",
  muted: "#667085",
  line: "#D7DFEA",
  bg: "#FFFFFF",
  bgSoft: "#F8FAFC",
  green: "#2E7D32",
};

const FONT = {
  title: "Microsoft YaHei",
  body: "Microsoft YaHei",
};

const keywordRows = [
  ["cat water fountain stainless steel", "131,007", "2,040", "6,315", "2.14"],
  ["stainless steel cat water fountain", "98,697", "2,049", "4,787", "1.61"],
  ["cat fountain stainless steel", "28,704", "2,063", "4,857", "0.46"],
  ["stainless steel water fountain for cats", "21,970", "2,073", "1,046", "0.35"],
  ["stainless steel cat fountain", "13,314", "2,081", "616", "0.21"],
];

const marketOverviewRows = [
  ["样本商品数", "59"],
  ["样本品牌 / 卖家", "41 / 40"],
  ["平均月销量", "4,741"],
  ["平均月销售额", "$147,949"],
  ["平均价格", "$33.54"],
  ["平均评分数 / 星级", "5,722 / 4.4"],
  ["平均月评分增长", "604"],
  ["平均毛利率", "60.19%"],
];

const competitionRows = [
  ["指标", "59样本整体", "高销量前10", "近6个月新品"],
  ["平均月销量", "4,741", "19,290", "638"],
  ["平均月销售额", "$147,949", "$617,169", "$24,625"],
  ["平均价格", "$33.54", "$35.45", "$41.24"],
  ["平均评分数", "5,722", "11,345", "65"],
  ["平均星级", "4.4", "4.4", "4.6"],
  ["估算销量份额", "-", "68.96%", "3.42%"],
  ["估算销售额份额", "-", "70.70%", "4.23%"],
];

const concentrationRows = [
  ["产品集中度", "69.0%"],
  ["品牌集中度", "83.3%"],
  ["卖家集中度", "83.5%"],
  ["新品占比", "25.42%"],
  ["新品均价溢价", "22.96%"],
];

const priceDistRows = [
  ["价格区间", "产品数", "占比"],
  ["10-20", "20", "33.90%"],
  ["20-30", "13", "22.03%"],
  ["30-40", "12", "20.34%"],
  ["40-50", "4", "6.78%"],
  ["50-60", "5", "8.47%"],
  ["60-70", "3", "5.08%"],
  ["70+", "2", "3.39%"],
];

const reviewDistRows = [
  ["评分数区间", "产品数", "占比"],
  ["1-50", "9", "15.25%"],
  ["50-100", "3", "5.08%"],
  ["100-200", "5", "8.47%"],
  ["200-300", "2", "3.39%"],
  ["500+", "40", "67.80%"],
];

const ratingDistRows = [
  ["评分值区间", "产品数", "占比"],
  ["4.0-4.3", "6", "10.17%"],
  ["4.3-4.5", "38", "64.41%"],
  ["4.5+", "15", "25.42%"],
];

const launchRows = [
  ["上架结构", "产品数", "占比"],
  ["2025", "27", "45.76%"],
  ["2026", "11", "18.64%"],
  ["1年", "17", "28.81%"],
  ["1年半", "8", "13.56%"],
  ["3年以上", "7", "11.86%"],
];

const brandRows = [
  ["品牌", "月销量", "月销售额", "均价", "份额"],
  ["Veken", "68,155", "$1,634,697.68", "$23.99", "57.05%"],
  ["PETLIBRO", "44,315", "$3,138,240.58", "$70.82", "37.10%"],
  ["KittySpout", "4,413", "$308,689.35", "$69.95", "3.69%"],
  ["Cheerble", "1,256", "$87,907.44", "$69.99", "1.05%"],
];

const sellerRows = [
  ["卖家所属地", "产品数", "占比"],
  ["中国", "36", "61.02%"],
  ["美国", "15", "25.42%"],
  ["中国香港", "7", "11.86%"],
  ["加拿大", "1", "1.69%"],
];

const shipRows = [
  ["维度", "结果"],
  ["FBA 数量占比", "70.0%"],
  ["AMZ 数量占比", "30.0%"],
  ["FBA 月销量占比", "62.9%"],
  ["AMZ 月销量占比", "37.1%"],
  ["FBM 前10样本", "0.0%"],
];

const contentRows = [
  ["内容门槛", "结果"],
  ["A+视频占比", "83.05%"],
  ["A+视频销量占比", "79.56%"],
  ["新品A+视频占比", "86.67%"],
  ["新品A+视频销量占比", "99.41%"],
];

const barrierRows = [
  ["流量 / 投放门槛", "观察结论"],
  ["ABA 点击总占比", "约 28%-38%"],
  ["ABA 转化总占比", "约 16%-25%"],
  ["PPC 建议竞价", "约 $0.9-$3.4"],
  ["PPC 最大值高点", "约 $4.2-$4.5"],
];

const profitRows = [
  ["假设售价", "推荐费15%", "参考FBA费", "扣平台+FBA后剩余", "广告15%后剩余", "净利10%时成本上限", "净利15%时成本上限"],
  ["$39.99", "$6.00", "$7.32", "$26.67", "$20.67", "$16.67", "$14.67"],
  ["$44.99", "$6.75", "$7.32", "$30.92", "$24.17", "$19.67", "$17.42"],
  ["$49.99", "$7.50", "$7.32", "$35.17", "$27.67", "$22.67", "$20.17"],
];

function styleText(shape, { fontSize, bold = false, color = COLORS.text, typeface = FONT.body, alignment = "left" } = {}) {
  shape.text.fontSize = fontSize;
  shape.text.bold = bold;
  shape.text.color = color;
  shape.text.typeface = typeface;
  shape.text.alignment = alignment;
  shape.text.verticalAlignment = "middle";
}

function addHeader(slide, title, subtitle, tag) {
  const tagShape = slide.shapes.add({
    geometry: "roundRect",
    position: { left: 54, top: 34, width: 152, height: 34 },
    fill: COLORS.orangeLight,
    line: { width: 0, fill: COLORS.orangeLight },
    adjustmentList: [{ name: "adj", formula: "val 25000" }],
  });
  tagShape.text = tag;
  styleText(tagShape, { fontSize: 15, bold: true, color: COLORS.orange, alignment: "center" });

  const titleShape = slide.shapes.add({
    geometry: "rect",
    position: { left: 54, top: 80, width: 780, height: 48 },
    fill: COLORS.bg,
    line: { width: 0, fill: COLORS.bg },
  });
  titleShape.text = title;
  styleText(titleShape, { fontSize: 28, bold: true, color: COLORS.navy, typeface: FONT.title });

  const subShape = slide.shapes.add({
    geometry: "rect",
    position: { left: 54, top: 126, width: 860, height: 28 },
    fill: COLORS.bg,
    line: { width: 0, fill: COLORS.bg },
  });
  subShape.text = subtitle;
  styleText(subShape, { fontSize: 14, color: COLORS.muted });

  slide.shapes.add({
    geometry: "rect",
    position: { left: 54, top: 168, width: 1170, height: 2 },
    fill: COLORS.line,
    line: { width: 0, fill: COLORS.line },
  });
}

function addFootnote(slide, text) {
  const note = slide.shapes.add({
    geometry: "rect",
    position: { left: 54, top: 680, width: 1170, height: 22 },
    fill: COLORS.bg,
    line: { width: 0, fill: COLORS.bg },
  });
  note.text = text;
  styleText(note, { fontSize: 11, color: COLORS.muted });
}

function addPanel(slide, left, top, width, height, title) {
  slide.shapes.add({
    geometry: "roundRect",
    position: { left, top, width, height },
    fill: COLORS.bgSoft,
    line: { width: 1, fill: COLORS.line },
    adjustmentList: [{ name: "adj", formula: "val 14000" }],
  });
  const titleShape = slide.shapes.add({
    geometry: "rect",
    position: { left: left + 18, top: top + 14, width: width - 36, height: 22 },
    fill: COLORS.bgSoft,
    line: { width: 0, fill: COLORS.bgSoft },
  });
  titleShape.text = title;
  styleText(titleShape, { fontSize: 15, bold: true, color: COLORS.navy });
}

function addTable(slide, rows, opts) {
  const { left, top, width, height, fontSize = 13, headerFill = COLORS.navy, headerColor = "#FFFFFF", stripeFill = "#F9FBFD" } = opts;
  const table = slide.tables.add({ rows: rows.length, columns: rows[0].length, left, top, width, height, values: rows });
  table.style = "TableStyleMedium2";
  for (let c = 0; c < rows[0].length; c += 1) {
    const cell = table.getCell(0, c);
    cell.fill = headerFill;
    cell.text.color = headerColor;
    cell.text.bold = true;
    cell.text.fontSize = fontSize;
    cell.text.typeface = FONT.body;
  }
  for (let r = 1; r < rows.length; r += 1) {
    for (let c = 0; c < rows[0].length; c += 1) {
      const cell = table.getCell(r, c);
      cell.text.fontSize = fontSize - 1;
      cell.text.typeface = FONT.body;
      cell.text.color = COLORS.text;
      if (r % 2 === 1) cell.fill = stripeFill;
    }
  }
  return table;
}

function addMetricCard(slide, { left, top, width, height, label, value, valueColor = COLORS.navy }) {
  slide.shapes.add({
    geometry: "roundRect",
    position: { left, top, width, height },
    fill: "#FFFFFF",
    line: { width: 1, fill: COLORS.line },
    adjustmentList: [{ name: "adj", formula: "val 16000" }],
  });
  const l = slide.shapes.add({
    geometry: "rect",
    position: { left: left + 14, top: top + 10, width: width - 28, height: 20 },
    fill: "#FFFFFF",
    line: { width: 0, fill: "#FFFFFF" },
  });
  l.text = label;
  styleText(l, { fontSize: 12, color: COLORS.muted });
  const v = slide.shapes.add({
    geometry: "rect",
    position: { left: left + 14, top: top + 30, width: width - 28, height: 26 },
    fill: "#FFFFFF",
    line: { width: 0, fill: "#FFFFFF" },
  });
  v.text = value;
  styleText(v, { fontSize: 22, bold: true, color: valueColor });
}

function setWhiteBackground(slide) {
  slide.background.fill = COLORS.bg;
}

function makeDemandSlide(presentation, afterSlide) {
  const { slide } = presentation.slides.insert({ after: afterSlide });
  setWhiteBackground(slide);
  addHeader(slide, "数据补充 | 市场需求", "按模板第一部分：主关键词需求与市场样本概览", "数据表 01");
  addPanel(slide, 54, 194, 760, 432, "304 不锈钢方向核心关键词数据");
  addTable(slide, [["主关键词", "月预估搜索量", "在线listing", "月购买量", "竞争度"], ...keywordRows], {
    left: 72, top: 232, width: 724, height: 360, fontSize: 12,
  });
  addPanel(slide, 842, 194, 382, 432, "泛类目市场样本概览（59样本）");
  addTable(slide, [["指标", "数值"], ...marketOverviewRows], {
    left: 860, top: 232, width: 346, height: 282, fontSize: 12,
  });
  addMetricCard(slide, { left: 860, top: 530, width: 104, height: 80, label: "样本商品数", value: "59" });
  addMetricCard(slide, { left: 976, top: 530, width: 104, height: 80, label: "品牌/卖家", value: "41/40" });
  addMetricCard(slide, { left: 1092, top: 530, width: 114, height: 80, label: "平均星级", value: "4.4" });
  addFootnote(slide, "数据来源：卖家精灵关键词截图、cat water fountain 市场分析报告；竞争度=搜索量/listing/30。");
  return slide;
}

function makeCompetitionSlide(presentation, afterSlide) {
  const { slide } = presentation.slides.insert({ after: afterSlide });
  setWhiteBackground(slide);
  addHeader(slide, "数据补充 | 市场竞争核心数据", "按模板第二部分：市场体量、新品占比、集中度", "数据表 02");
  addPanel(slide, 54, 194, 760, 360, "59 样本 / 高销量前10 / 近6个月新品对比");
  addTable(slide, competitionRows, {
    left: 72, top: 232, width: 724, height: 304, fontSize: 12,
  });
  addPanel(slide, 842, 194, 382, 170, "市场集中度");
  addTable(slide, [["指标", "结果"], ...concentrationRows], {
    left: 860, top: 232, width: 346, height: 114, fontSize: 12,
  });
  addPanel(slide, 842, 384, 382, 170, "估算体量");
  addTable(slide, [
    ["指标", "估算值"],
    ["样本总月销量", "279,719"],
    ["样本总月销售额", "$8,728,991"],
    ["高销量前10合计月销量", "192,900"],
    ["高销量前10合计月销售额", "$6,171,690"],
  ], { left: 860, top: 422, width: 346, height: 114, fontSize: 12 });
  addPanel(slide, 54, 572, 1170, 82, "结论");
  const note = slide.shapes.add({
    geometry: "rect",
    position: { left: 72, top: 608, width: 1134, height: 32 },
    fill: COLORS.bgSoft,
    line: { width: 0, fill: COLORS.bgSoft },
  });
  note.text = "赛道体量足够大，但头部高销量商品拿走了约 69%-71% 的销量/销售额；新品能进场，但短期放量能力明显弱于头部老链接。";
  styleText(note, { fontSize: 14, color: COLORS.text });
  addFootnote(slide, "说明：样本总量和份额为“均值 × 样本数”的估算值，用于判断量级，不作财务口径。");
  return slide;
}

function makeDistributionSlide(presentation, afterSlide) {
  const { slide } = presentation.slides.insert({ after: afterSlide });
  setWhiteBackground(slide);
  addHeader(slide, "数据补充 | 分布与门槛", "价格、评论、评分与上架结构，决定进入门槛与切入带", "数据表 03");
  addPanel(slide, 54, 194, 360, 430, "价格分布（59样本）");
  addTable(slide, priceDistRows, { left: 72, top: 232, width: 324, height: 350, fontSize: 12 });
  addPanel(slide, 434, 194, 360, 430, "评论门槛（59样本）");
  addTable(slide, reviewDistRows, { left: 452, top: 232, width: 324, height: 278, fontSize: 12 });
  addPanel(slide, 814, 194, 410, 210, "评分分布（59样本）");
  addTable(slide, ratingDistRows, { left: 832, top: 232, width: 374, height: 136, fontSize: 12 });
  addPanel(slide, 814, 418, 410, 206, "上架时间结构摘要");
  addTable(slide, launchRows, { left: 832, top: 454, width: 374, height: 150, fontSize: 12 });
  addFootnote(slide, "关键信息：500+评论样本占 67.80%，评分主要集中在 4.3-4.5；有效竞争带明显高于泛市场最低价带。");
  return slide;
}

function makeSellerBarrierSlide(presentation, afterSlide) {
  const { slide } = presentation.slides.insert({ after: afterSlide });
  setWhiteBackground(slide);
  addHeader(slide, "数据补充 | 卖家格局与进入门槛", "按模板第三部分：卖家性质、品牌分布、流量与广告门槛", "数据表 04");
  addPanel(slide, 54, 194, 610, 228, "搜索前10样本品牌份额");
  addTable(slide, brandRows, { left: 72, top: 232, width: 574, height: 154, fontSize: 12 });
  addPanel(slide, 684, 194, 540, 228, "卖家所属地分布（59样本）");
  addTable(slide, sellerRows, { left: 702, top: 232, width: 504, height: 154, fontSize: 12 });
  addPanel(slide, 54, 438, 286, 188, "履约结构");
  addTable(slide, shipRows, { left: 72, top: 476, width: 250, height: 132, fontSize: 12 });
  addPanel(slide, 360, 438, 286, 188, "内容门槛");
  addTable(slide, contentRows, { left: 378, top: 476, width: 250, height: 132, fontSize: 12 });
  addPanel(slide, 666, 438, 558, 188, "ABA / PPC 门槛");
  addTable(slide, barrierRows, { left: 684, top: 476, width: 522, height: 132, fontSize: 12 });
  addFootnote(slide, "结论：Veken + PETLIBRO 已主导高流量位；FBA 是默认门槛；A+视频几乎是新品放量的必选项。");
  return slide;
}

function makeProfitSlide(presentation, afterSlide) {
  const { slide } = presentation.slides.insert({ after: afterSlide });
  setWhiteBackground(slide);
  addHeader(slide, "数据补充 | 利润测算倒推表", "按模板第五部分：不同售价带的平台费用与可承受成本上限", "数据表 05");
  addPanel(slide, 54, 194, 1170, 370, "不同售价带的费用空间倒推");
  addTable(slide, profitRows, { left: 72, top: 232, width: 1134, height: 286, fontSize: 12 });
  addPanel(slide, 54, 584, 1170, 74, "结论");
  const text = slide.shapes.add({
    geometry: "rect",
    position: { left: 72, top: 604, width: 1134, height: 30 },
    fill: COLORS.bgSoft,
    line: { width: 0, fill: COLORS.bgSoft },
  });
  text.text = "如果要做更高配置的 304 不锈钢升级款，售价最好站上 $39.99-$49.99；一旦价格下探或广告占比失控，利润容错会明显收窄。";
  styleText(text, { fontSize: 14, color: COLORS.text });
  addFootnote(slide, "说明：表内“成本上限”指采购 + 包材 + 头程 + 到仓 + 售后准备金的合计上限，不含人工与机会成本。");
  return slide;
}

async function renderSlides(presentation, slideList) {
  const previewDir = path.join(outputDir, "tmp", "slides");
  await fs.mkdir(previewDir, { recursive: true });
  for (const [name, slide] of slideList) {
    const png = await presentation.export({ slide, format: "png", scale: 1 });
    const savePath = path.join(previewDir, `${name}.png`);
    if (png && typeof png.save === "function") {
      await png.save(savePath);
    } else if (png instanceof Uint8Array) {
      await fs.writeFile(savePath, png);
    } else if (png instanceof ArrayBuffer) {
      await fs.writeFile(savePath, Buffer.from(png));
    } else if (png?.arrayBuffer && typeof png.arrayBuffer === "function") {
      await fs.writeFile(savePath, Buffer.from(await png.arrayBuffer()));
    } else {
      throw new Error(`无法保存预览图：${name}`);
    }
  }
}

async function main() {
  await fs.mkdir(path.join(outputDir, "tmp", "slides"), { recursive: true });

  const input = await FileBlob.load(inputPath);
  const presentation = await PresentationFile.importPptx(input);
  const originalSlides = [...presentation.slides.items];
  const demandAnchor = originalSlides[2];
  const priceAnchor = originalSlides[5];
  const costAnchor = originalSlides[8];

  if (!demandAnchor || !priceAnchor || !costAnchor) {
    throw new Error("现有PPT页数不足，无法按既定位置插入数据页。");
  }

  const demandSlide = makeDemandSlide(presentation, demandAnchor);
  const competitionSlide = makeCompetitionSlide(presentation, priceAnchor);
  const distributionSlide = makeDistributionSlide(presentation, competitionSlide);
  const sellerBarrierSlide = makeSellerBarrierSlide(presentation, distributionSlide);
  const profitSlide = makeProfitSlide(presentation, costAnchor);

  await renderSlides(presentation, [
    ["data01_demand", demandSlide],
    ["data02_competition", competitionSlide],
    ["data03_distribution", distributionSlide],
    ["data04_seller", sellerBarrierSlide],
    ["data05_profit", profitSlide],
  ]);

  const output = await PresentationFile.exportPptx(presentation);
  await output.save(outputPath);
  console.log(outputPath);
}

await main();
