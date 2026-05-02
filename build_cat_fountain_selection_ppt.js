const path = require("path");
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.author = "Codex";
pptx.company = "OpenAI";
pptx.subject = "Amazon US 304 Stainless Steel Cat Water Fountain Selection Report";
pptx.title = "亚马逊美国站304不锈钢猫饮水机选品报告";
pptx.lang = "zh-CN";

const OUTPUT = path.resolve(
  __dirname,
  "亚马逊美国站304不锈钢猫饮水机选品报告-可编辑版.pptx"
);

const C = {
  ink: "13343B",
  ink2: "1E4B57",
  teal: "1C8C87",
  aqua: "57BFC0",
  mint: "DDF0EE",
  steel: "7D97A1",
  steel2: "C8D5DB",
  sand: "F4F1E8",
  cream: "FBF9F4",
  coral: "E88963",
  amber: "F0B45E",
  red: "C85D5D",
  olive: "5F8867",
  text: "223238",
  muted: "65757A",
  white: "FFFFFF",
  line: "D9E1E5",
  paleBlue: "EEF6F7",
  paleOrange: "FFF2E8",
  paleGreen: "F0F7F0",
};

const FONT = {
  zh: "Microsoft YaHei",
  en: "Aptos",
};

const keyKeywords = [
  "stainless steel cat water fountain",
  "cat water fountain stainless steel",
  "cat fountain stainless steel",
  "automatic pet water fountain",
  "quiet cat water fountain",
  "dishwasher safe cat fountain",
  "3L cat water fountain",
  "cat water dispenser",
];

const competitorRows = [
  {
    brand: "Veken",
    product: "Stainless Steel Automatic Pet Fountain",
    capacity: "2.8L",
    price: 39.99,
    priceText: "$39.99+",
    angle: "大众入口款",
    point: "不锈钢 / 5重过滤 / LED / 水位可视",
  },
  {
    brand: "PETLIBRO",
    product: "Stainless Steel Fountain",
    capacity: "3.0L",
    price: 39.99,
    priceText: "$39.99",
    angle: "中价基础款",
    point: "3L / 3层过滤 / 可洗碗机清洗",
  },
  {
    brand: "Oneisall",
    product: "Stainless Steel Fountain",
    capacity: "2.0L",
    price: 46.99,
    priceText: "$46.99",
    angle: "结构体验款",
    point: "360°开放水盆 / 多宠适用",
  },
  {
    brand: "Oneisall",
    product: "WW02 Stainless Fountain",
    capacity: "3.5L",
    price: 72.99,
    priceText: "$72.99",
    angle: "大容量升级款",
    point: "304不锈钢 / 水位窗 / 易拆洗",
  },
  {
    brand: "PETLIBRO",
    product: "Dockstream 2 Smart Fountain",
    capacity: "3.0L",
    price: 84.99,
    priceText: "$79.99-$89.99",
    angle: "高价智能款",
    point: "智能提醒 / 低噪音 / 可追踪",
  },
];

const sources = [
  ["Similarweb Pet Supplies", "https://www.similarweb.com/top-amazon-brands/usa/pet-supplies/"],
  ["Amazon Pricing", "https://sell.amazon.com/pricing/"],
  ["Amazon FBA Fees", "https://sell.amazon.com/fulfillment-by-amazon/"],
  ["Jungle Scout Keyword Scout", "https://support.junglescout.com/hc/en-us/articles/360008770253-How-does-Keyword-Scout-work-"],
  ["卖家精灵公开市场调研资料", "https://static.sellersprite.com/docs/202011/sellersprite-market-survey-202101061125.pdf"],
  ["Veken 产品页", "https://vekenus.com/product/stainless-steel-automatic-pet-fountain/"],
  ["PETLIBRO Stainless Steel Fountain", "https://petlibro.com/products/stainless-steel-fountain-for-pet"],
  ["PETLIBRO Dockstream 2 Smart", "https://petlibro.com/products/dockstream-2-smart-fountain"],
  ["Oneisall 2L", "https://oneisallshop.com/products/oneisall-cat-water-fountain-stainless-steel-2l-67oz-multi-pet-water-fountain-dog-water-fountain-with-ultra-quiet-pump-dishwasher-safe-design-automatic-pet-drinking-fountain-5-filters-for-cats"],
  ["Oneisall 3.5L", "https://oneisallshop.com/products/oneisall-ww02-stainless-steel-cat-water-fountain-for-cats-indoor-3-5l-118oz-automatic-pet-water-fountain-quiet-cat-fountains-with-3-sets-of-filters-silver"],
  ["AMZ123 外观专利预警", "https://www.amz123.com/t/nakdsZNx"],
  ["AMZ123 宠物喷泉专利风险", "https://www.amz123.com/t/9oi7E0NY"],
];

function shadow(opacity = 0.12, blur = 2, offset = 1.5) {
  return {
    type: "outer",
    color: "000000",
    blur,
    offset,
    angle: 45,
    opacity,
  };
}

function setBg(slide, dark = false) {
  slide.background = { color: dark ? C.ink : C.cream };

  if (dark) {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 7.25,
      y: -0.45,
      w: 2.9,
      h: 2.9,
      fill: { color: C.teal, transparency: 78 },
      line: { color: C.teal, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.1,
      y: 0.35,
      w: 1.8,
      h: 1.8,
      fill: { color: C.aqua, transparency: 84 },
      line: { color: C.aqua, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 5.35,
      w: 10,
      h: 0.28,
      fill: { color: "0E2A31" },
      line: { color: "0E2A31", transparency: 100 },
    });
  } else {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.16,
      fill: { color: C.teal },
      line: { color: C.teal, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.35,
      y: -0.3,
      w: 1.7,
      h: 1.7,
      fill: { color: C.mint, transparency: 24 },
      line: { color: C.mint, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.9,
      y: 0.22,
      w: 0.92,
      h: 0.92,
      fill: { color: C.aqua, transparency: 45 },
      line: { color: C.aqua, transparency: 100 },
    });
  }
}

function addTitle(slide, title, subtitle = "", dark = false) {
  slide.addText(title, {
    x: 0.62,
    y: 0.38,
    w: 7.6,
    h: 0.44,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 24,
    bold: true,
    color: dark ? C.white : C.text,
  });

  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.64,
      y: 0.86,
      w: 7.75,
      h: 0.22,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: dark ? "C8DADF" : C.muted,
    });
  }
}

function addFooter(slide, text, dark = false) {
  slide.addShape(pptx.ShapeType.line, {
    x: 0.62,
    y: 5.05,
    w: 8.76,
    h: 0,
    line: { color: dark ? "45626B" : C.line, width: 1 },
  });
  slide.addText(text, {
    x: 0.64,
    y: 5.11,
    w: 8.6,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 8,
    color: dark ? "C7D6DA" : C.muted,
  });
}

function addCard(slide, x, y, w, h, fill = C.white, line = C.line, dark = false) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: line, width: line === fill ? 0 : 1 },
    shadow: dark ? undefined : shadow(),
  });
}

function addPill(slide, text, x, y, w, fill, color = C.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.28,
    rectRadius: 0.12,
    fill: { color: fill },
    line: { color: fill, transparency: 100 },
  });
  slide.addText(text, {
    x: x + 0.07,
    y: y + 0.06,
    w: w - 0.14,
    h: 0.12,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 8,
    align: "center",
    bold: true,
    color,
  });
}

function addTextBlock(slide, text, x, y, w, h, size = 10, color = C.text, bold = false, align = "left", options = {}) {
  slide.addText(text, {
    x,
    y,
    w,
    h,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: size,
    color,
    bold,
    align,
    valign: "mid",
    ...options,
  });
}

function addBullets(slide, items, x, y, w, h, size = 10, color = C.text) {
  const runs = items.map((item, idx) => ({
    text: item,
    options: { bullet: true, breakLine: idx !== items.length - 1 },
  }));
  slide.addText(runs, {
    x,
    y,
    w,
    h,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: size,
    color,
    paraSpaceAfterPt: 6,
  });
}

function addScore(slide, label, score, x, y, color) {
  addTextBlock(slide, label, x, y, 1.4, 0.16, 10, C.text, true);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 1.55,
    y: y + 0.02,
    w: 1.85,
    h: 0.16,
    rectRadius: 0.08,
    fill: { color: C.steel2, transparency: 30 },
    line: { color: C.steel2, transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 1.55,
    y: y + 0.02,
    w: 1.85 * (score / 5),
    h: 0.16,
    rectRadius: 0.08,
    fill: { color },
    line: { color, transparency: 100 },
  });
  addTextBlock(slide, `${score.toFixed(1)}/5`, x + 3.5, y - 0.01, 0.6, 0.18, 10, C.text, true, "right");
}

function addSourceTag(slide, text, x, y, dark = false) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: 0.86,
    h: 0.22,
    rectRadius: 0.1,
    fill: { color: dark ? "23444B" : C.white },
    line: { color: dark ? "48636B" : C.line, width: 1 },
  });
  addTextBlock(slide, text, x, y + 0.035, 0.86, 0.1, 7, dark ? C.white : C.muted, false, "center");
}

function addLink(slide, label, url, x, y, w, size = 8.5) {
  slide.addText(label, {
    x,
    y,
    w,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: size,
    color: C.teal,
    underline: { color: C.teal },
    hyperlink: { url },
    fit: "shrink",
  });
}

function statCard(slide, x, y, w, value, label, source, fill = C.white, valueColor = C.teal) {
  addCard(slide, x, y, w, 0.92, fill, C.line);
  addTextBlock(slide, value, x + 0.16, y + 0.16, w - 0.32, 0.22, 18, valueColor, true);
  addTextBlock(slide, label, x + 0.16, y + 0.47, w - 0.32, 0.16, 8, C.text, false);
  if (source) addSourceTag(slide, source, x + 0.16, y + 0.66);
}

function keywordPill(slide, text, x, y, w) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.3,
    rectRadius: 0.14,
    fill: { color: C.white },
    line: { color: C.steel2, width: 1 },
  });
  addTextBlock(slide, text, x + 0.08, y + 0.08, w - 0.16, 0.12, 7.8, C.text, false, "center");
}

function sectionMarker(slide, num, title, x, y, dark = false) {
  slide.addShape(pptx.ShapeType.ellipse, {
    x,
    y,
    w: 0.34,
    h: 0.34,
    fill: { color: dark ? C.aqua : C.teal },
    line: { color: dark ? C.aqua : C.teal, transparency: 100 },
  });
  addTextBlock(slide, num, x, y + 0.1, 0.34, 0.1, 8, C.white, true, "center");
  addTextBlock(slide, title, x + 0.44, y + 0.05, 1.6, 0.16, 10, dark ? C.white : C.text, true);
}

function slideCover() {
  const slide = pptx.addSlide();
  setBg(slide, true);

  slide.addText("Amazon US | Pet Supplies | Product Selection Report", {
    x: 0.7,
    y: 0.6,
    w: 4.6,
    h: 0.18,
    margin: 0,
    fontFace: FONT.en,
    fontSize: 10,
    color: "C7D8DB",
    charSpacing: 1.2,
  });

  slide.addText("亚马逊美国站\n304不锈钢猫饮水机选品报告", {
    x: 0.7,
    y: 1.0,
    w: 5.15,
    h: 1.25,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 25,
    color: C.white,
    bold: true,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 2.42,
    w: 4.15,
    h: 0.44,
    rectRadius: 0.1,
    fill: { color: C.teal, transparency: 18 },
    line: { color: C.teal, transparency: 100 },
  });
  addTextBlock(
    slide,
    "基于改进版分析稿，融合“选品调研模板”与“产品开发报告”两份补充材料",
    0.9,
    2.58,
    3.78,
    0.12,
    11,
    C.white,
    false
  );

  addPill(slide, "结论：谨慎做", 0.7, 3.06, 1.5, C.coral);
  addBullets(
    slide,
    [
      "需求真实，且消费教育已经完成。",
      "中价带有空间，但成熟竞品已较多。",
      "真正的胜负手在清洗体验、泵稳定性与滤芯体系。",
      "智能功能可做为升级版，不建议无边界地堆功能。",
    ],
    0.72,
    3.42,
    4.7,
    1.14,
    11,
    "E5EEF0"
  );

  [["站点", "Amazon US"], ["类目", "Pet Supplies"], ["日期", "2026-04-21"]].forEach((item, idx) => {
    const x = 0.7 + idx * 1.62;
    addCard(slide, x, 4.5, 1.42, 0.64, "1D474E", "1D474E", true);
    addTextBlock(slide, item[0], x + 0.12, 4.64, 0.42, 0.1, 8, "BFD3D7");
    addTextBlock(slide, item[1], x + 0.12, 4.84, 1.15, 0.12, item[0] === "日期" ? 11 : 12, C.white, true);
  });

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 6.45,
    y: 1.05,
    w: 2.85,
    h: 2.85,
    fill: { color: "183E47", transparency: 0 },
    line: { color: C.aqua, width: 1.5, transparency: 45 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 6.95,
    y: 1.55,
    w: 1.85,
    h: 1.85,
    fill: { color: C.teal, transparency: 65 },
    line: { color: C.aqua, width: 1.2, transparency: 25 },
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: 7.22,
    y: 1.82,
    w: 1.3,
    h: 1.3,
    line: { color: C.white, width: 2.2 },
    adjustPoint: 0.2,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 7.87,
    y: 2.15,
    w: 0.0,
    h: 0.82,
    line: { color: C.white, width: 2.2 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 7.34,
    y: 2.97,
    w: 1.06,
    h: 0,
    line: { color: C.white, width: 2.2 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 7.87,
    y: 2.97,
    w: 0.0,
    h: 0.32,
    line: { color: C.white, width: 2.2 },
  });

  addTextBlock(slide, "Demand", 7.02, 4.14, 1.0, 0.12, 11, C.white, true, "center");
  addTextBlock(slide, "Risk", 8.27, 4.36, 1.0, 0.12, 11, C.white, true, "center");
  addTextBlock(slide, "Margin", 7.56, 4.78, 1.0, 0.12, 11, C.white, true, "center");
  slide.addShape(pptx.ShapeType.line, {
    x: 7.5,
    y: 4.26,
    w: 0.78,
    h: 0.18,
    line: { color: "A8C8CD", width: 1.2 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 7.72,
    y: 4.48,
    w: 0.38,
    h: 0.32,
    line: { color: "A8C8CD", width: 1.2 },
  });

  addFooter(slide, "主数据来源为改进版分析稿；结构参考选品模板，开发建议融合补充 DOCX。", true);
}

function slideFramework() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "研究框架与执行结论",
    "本页沿用 PDF 中的选品调研思路，并把 DOCX 里的开发建议作为“可行方向”纳入，而不是直接当成已验证事实。"
  );

  addCard(slide, 0.7, 1.45, 4.55, 3.35);
  addTextBlock(slide, "报告框架", 0.98, 1.74, 1.1, 0.16, 12, C.text, true);

  const blocks = [
    ["01", "市场需求", "关键词、生命周期、季节性"],
    ["02", "市场竞争", "体量、新品占比、价格结构"],
    ["03", "卖家格局", "品牌、卖家类型、进入难度"],
    ["04", "产品痛点", "清洗、噪音、滤芯、结构"],
    ["05", "利润与开发", "成本测算、SKU与风险"],
  ];

  blocks.forEach((item, idx) => {
    const x = idx < 3 ? 0.96 + idx * 1.38 : 1.66 + (idx - 3) * 1.92;
    const y = idx < 3 ? 2.15 : 3.43;
    addCard(slide, x, y, idx < 3 ? 1.18 : 1.72, 0.86, idx === 0 ? C.paleBlue : idx === 1 ? C.paleGreen : idx === 2 ? "F7F4ED" : idx === 3 ? C.paleOrange : "F3F7F9", C.line);
    addPill(slide, item[0], x + 0.12, y + 0.12, 0.36, C.teal);
    addTextBlock(slide, item[1], x + 0.12, y + 0.44, idx < 3 ? 0.92 : 1.35, 0.12, 10, C.text, true);
    addTextBlock(slide, item[2], x + 0.12, y + 0.63, idx < 3 ? 0.92 : 1.4, 0.14, 7.6, C.muted);
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.55,
    y: 3.02,
    w: 2.25,
    h: 0,
    line: { color: C.steel2, width: 1.2, dash: "dash" },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 2.54,
    y: 3.02,
    w: 0.52,
    h: 0.42,
    line: { color: C.steel2, width: 1.2, dash: "dash" },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 3.9,
    y: 3.02,
    w: 0.65,
    h: 0.42,
    line: { color: C.steel2, width: 1.2, dash: "dash" },
  });

  addCard(slide, 5.48, 1.45, 3.82, 3.35, C.white, C.line);
  addTextBlock(slide, "执行结论", 5.75, 1.74, 1.1, 0.16, 12, C.text, true);
  addTextBlock(slide, "谨慎做", 5.75, 2.06, 1.25, 0.24, 24, C.ink2, true);
  addBullets(
    slide,
    [
      "更适合列入“重点研究池”，不适合因宠物赛道热直接拍板。",
      "优先研究中价带基础升级，不建议首发就走低价或极重智能。",
      "决定成败的不是“有没有需求”，而是 1-2 周后体验会不会变差。",
      "开发方向应以“健康、易清洗、稳定”三条主线为先。",
    ],
    5.8,
    2.46,
    3.05,
    1.08,
    10.5
  );

  addScore(slide, "需求强度", 4.2, 5.82, 3.72, C.teal);
  addScore(slide, "竞争压力", 4.0, 5.82, 4.02, C.coral);
  addScore(slide, "利润弹性", 3.2, 5.82, 4.32, C.olive);
  addScore(slide, "售后复杂", 3.8, 5.82, 4.62, C.red);

  addFooter(slide, "研究结构来自 PDF 选品模板；最终判断仍以改进版 Markdown 中的公开数据和结论为主。");
}

function slideDemand() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "市场需求与关键词判断",
    "对应 PDF 模板中的“市场需求 / 生命周期 / 季节性”模块。当前能明确支持的是“稳定需求”，而不是短期爆发型机会。"
  );

  statCard(slide, 0.72, 1.45, 1.78, "$1.7B", "Amazon US 宠物类最近一个月收入", "Similarweb");
  statCard(slide, 2.7, 1.45, 1.78, "367.6K", "Veken 3.2L 产品公开浏览量", "Similarweb", C.paleBlue, C.ink2);
  statCard(slide, 4.68, 1.45, 1.78, "8", "建议重点追踪的核心关键词", "报告");

  addCard(slide, 6.68, 1.45, 2.58, 1.04, C.white, C.line);
  addTextBlock(slide, "需求判断", 6.93, 1.72, 0.9, 0.14, 11, C.text, true);
  addPill(slide, "长期稳定词", 6.93, 2.01, 0.88, C.teal);
  addPill(slide, "非节庆型", 7.88, 2.01, 0.72, C.steel);
  addPill(slide, "教育完成", 8.05, 1.63, 0.86, C.coral);

  addCard(slide, 0.72, 2.78, 3.55, 1.88);
  addTextBlock(slide, "为什么说需求真实", 0.98, 3.07, 1.4, 0.16, 12, C.text, true);
  addBullets(
    slide,
    [
      "消费者不是在被教育“什么是饮水机”，而是在比较“哪一款更卫生、更安静、更好洗”。",
      "公开品牌页中的卖点高度一致，说明买家需求已明确聚焦到材质、过滤、静音和清洗。",
      "从选品角度看，这是成熟需求，不是临时风口。",
    ],
    1.0,
    3.35,
    2.95,
    1.05,
    10.2
  );

  addCard(slide, 4.48, 2.78, 4.78, 1.88);
  addTextBlock(slide, "关键词簇", 4.76, 3.07, 0.9, 0.16, 12, C.text, true);
  const positions = [
    [4.8, 3.38, 1.45],
    [6.35, 3.38, 1.4],
    [7.82, 3.38, 1.15],
    [5.05, 3.79, 1.35],
    [6.5, 3.79, 1.18],
    [7.78, 3.79, 1.27],
    [5.27, 4.18, 1.15],
    [6.7, 4.18, 1.3],
  ];
  keyKeywords.forEach((kw, idx) => keywordPill(slide, kw, positions[idx][0], positions[idx][1], positions[idx][2]));

  addTextBlock(slide, "工具上真正该补的不是“某一个词有多高”，而是 30/90 天趋势、历史搜索量和竞品反查流量词。", 4.76, 4.54, 4.1, 0.16, 8.5, C.muted);

  addFooter(slide, "这里引用的是公开可验证样本；真正立项前仍应补齐卖家精灵 / Jungle Scout 的趋势与流量词数据。");
}

function slideCompetition() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "类目成熟度与竞争判断",
    "从公开竞品、品牌结构与价格带来看，这不是空白市场，更像是“需求稳定但门槛中等偏高”的成熟细分。"
  );

  addCard(slide, 0.72, 1.48, 3.18, 3.28);
  addTextBlock(slide, "成熟市场的四个信号", 1.0, 1.78, 1.7, 0.16, 12, C.text, true);
  addBullets(
    slide,
    [
      "首页已有稳定老链接，品牌认知清晰。",
      "低中高价带都已有代表性选手。",
      "评论门槛不算低，卖点同质化明显。",
      "基础功能已经跑通，普通款很难只靠外观差异赢。",
    ],
    1.02,
    2.12,
    2.55,
    1.22,
    10.2
  );
  addTextBlock(slide, "判断：高需求，不等于低竞争。", 1.02, 4.18, 2.55, 0.16, 10, C.coral, true);

  addCard(slide, 4.1, 1.48, 5.18, 3.28);
  addTextBlock(slide, "竞争位置示意", 4.38, 1.78, 1.2, 0.16, 12, C.text, true);
  slide.addShape(pptx.ShapeType.line, {
    x: 4.8,
    y: 4.16,
    w: 3.92,
    h: 0,
    line: { color: C.steel, width: 1.2 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 5.08,
    y: 2.2,
    w: 0,
    h: 2.18,
    line: { color: C.steel, width: 1.2 },
  });
  addTextBlock(slide, "竞争强度", 8.18, 4.18, 0.9, 0.12, 8.5, C.muted, false, "center");
  addTextBlock(slide, "需求强度", 4.22, 2.02, 0.9, 0.12, 8.5, C.muted, false, "center");
  addTextBlock(slide, "低", 4.7, 4.2, 0.24, 0.12, 8, C.muted);
  addTextBlock(slide, "高", 8.48, 4.2, 0.24, 0.12, 8, C.muted);
  addTextBlock(slide, "低", 4.84, 4.26, 0.24, 0.12, 8, C.muted);
  addTextBlock(slide, "高", 4.84, 2.2, 0.24, 0.12, 8, C.muted);

  addCard(slide, 5.52, 2.18, 2.68, 1.42, C.paleOrange, C.line);
  addTextBlock(slide, "304不锈钢猫饮水机", 5.8, 2.55, 1.9, 0.16, 13, C.text, true);
  addTextBlock(slide, "位置：高需求 / 高竞争", 5.8, 2.86, 1.65, 0.14, 9.2, C.coral, true);
  addTextBlock(slide, "切入方式要靠结构、清洗体验和稳定性，而不是单纯跟款。", 5.8, 3.12, 1.98, 0.22, 8.5, C.muted);

  addTextBlock(slide, "这意味着什么", 8.28, 1.78, 0.86, 0.16, 11, C.text, true, "center");
  addTextBlock(slide, "低价款薄利\n普通基础款难出头\n智能款售后更重", 8.04, 2.28, 1.08, 0.88, 9.5, C.text, false, "center");

  addFooter(slide, "本页不是销量预测，而是帮助判断“值不值得立项、适不适合当前团队去做”。");
}

function slideCompetitors() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "竞品样本与公开价格分布",
    "样本来自公开品牌页面，用来理解价格带和产品定位，不等同于工具后台的 Top100 全量样本。"
  );

  addCard(slide, 0.72, 1.48, 5.45, 3.28);
  addTextBlock(slide, "公开竞品样本", 1.0, 1.78, 1.2, 0.16, 12, C.text, true);

  competitorRows.forEach((row, idx) => {
    const y = 2.1 + idx * 0.52;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.96,
      y,
      w: 4.95,
      h: 0.42,
      rectRadius: 0.04,
      fill: { color: idx % 2 === 0 ? "FDFDFC" : "F5F8F8" },
      line: { color: C.line, width: 1 },
    });
    addTextBlock(slide, row.brand, 1.1, y + 0.11, 0.82, 0.12, 9.5, C.ink2, true);
    addTextBlock(slide, row.capacity, 1.9, y + 0.11, 0.54, 0.12, 8.5, C.muted, true);
    addTextBlock(slide, row.product, 2.47, y + 0.11, 1.72, 0.12, 8.3, C.text);
    addTextBlock(slide, row.point, 4.14, y + 0.11, 1.04, 0.12, 7.5, C.muted);
    addTextBlock(slide, row.priceText, 5.22, y + 0.1, 0.58, 0.12, 8.7, C.teal, true, "right", { fit: "shrink", fontFace: FONT.en });
  });

  addCard(slide, 6.36, 1.48, 2.92, 3.28);
  addTextBlock(slide, "价格可视化", 6.64, 1.78, 1.0, 0.16, 12, C.text, true);
  addTextBlock(slide, "样本均值约 $56.99\n但主流基础款集中在 $39.99-$49.99", 6.64, 2.08, 2.1, 0.34, 10, C.muted, false);

  const maxPrice = 90;
  competitorRows.forEach((row, idx) => {
    const y = 2.55 + idx * 0.43;
    const barW = (row.price / maxPrice) * 1.95;
    addTextBlock(slide, row.brand, 6.64, y, 0.72, 0.12, 8.5, C.text, true);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.38,
      y: y + 0.02,
      w: 1.95,
      h: 0.14,
      rectRadius: 0.07,
      fill: { color: C.steel2, transparency: 35 },
      line: { color: C.steel2, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.38,
      y: y + 0.02,
      w: barW,
      h: 0.14,
      rectRadius: 0.07,
      fill: { color: idx < 3 ? C.teal : idx === 3 ? C.amber : C.coral },
      line: { color: idx < 3 ? C.teal : idx === 3 ? C.amber : C.coral, transparency: 100 },
    });
    addTextBlock(slide, row.priceText, 8.76, y - 0.01, 0.46, 0.14, 8.0, C.text, true, "right", { fit: "shrink", fontFace: FONT.en });
  });

  addPill(slide, "基础不锈钢款集中区", 7.04, 4.48, 1.5, C.teal);
  addPill(slide, "大容量 / 智能升级区", 8.15, 4.48, 1.2, C.coral);

  addFooter(slide, "公开样本显示：价格带已经较为清晰，空间更多来自“做得更好”，不是“做得更便宜”。");
}

function slideBands() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "价格带与推荐切入位",
    "价格分析沿用 PDF 模板逻辑，但这里更关注“该从哪里切入”，而不是单纯判断高客单还是低客单。"
  );

  const bands = [
    {
      x: 0.72,
      fill: C.paleBlue,
      title: "低价带",
      price: "$20-$29.99",
      color: C.steel,
      bullets: ["历史爆款存在", "利润薄，容易卷低价", "更像老链接玩法"],
      note: "不建议新入局团队以此切入",
    },
    {
      x: 3.42,
      fill: C.paleGreen,
      title: "中价带",
      price: "$39.99-$49.99",
      color: C.teal,
      bullets: ["基础不锈钢主战场", "最适合讲材质升级", "可承载易清洗与静音"],
      note: "最值得研究的切入位",
    },
    {
      x: 6.12,
      fill: C.paleOrange,
      title: "高价带",
      price: "$72.99-$89.99",
      color: C.coral,
      bullets: ["靠智能或更大容量", "单价高但售后更重", "功能越多，风险越多"],
      note: "更适合二次升级，而非首发",
    },
  ];

  bands.forEach((band, idx) => {
    addCard(slide, band.x, 1.68, 2.18, 2.92, band.fill, C.line);
    if (idx === 1) addPill(slide, "建议优先", band.x + 1.32, 1.5, 0.68, C.coral);
    addTextBlock(slide, band.title, band.x + 0.22, 2.02, 0.8, 0.16, 12, band.color, true);
    addTextBlock(slide, band.price, band.x + 0.22, 2.32, 1.28, 0.2, 18, C.text, true);
    addBullets(slide, band.bullets, band.x + 0.22, 2.72, 1.7, 0.85, 9.8);
    addTextBlock(slide, band.note, band.x + 0.22, 4.15, 1.72, 0.16, 8.7, C.muted, true);
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.36,
    y: 4.88,
    w: 7.12,
    h: 0,
    line: { color: C.teal, width: 2.2 },
  });
  addTextBlock(
    slide,
    "切入建议：先做“中价带基础升级版”，把 304材质、易拆洗、低噪音和明确滤芯体系做扎实，再评估是否追加 Pro 智能版。",
    1.18,
    4.94,
    7.55,
    0.18,
    10.2,
    C.text,
    true,
    "center"
  );

  addFooter(slide, "价格带判断的核心不是“哪里最贵”，而是“哪里最容易把看得见的改进讲清楚并留出利润”。");
}

function slidePainPoints() {
  const slide = pptx.addSlide();
  setBg(slide, true);
  addTitle(
    slide,
    "用户痛点与差异化空间",
    "Markdown 给出了高频差评线索，DOCX 则补充了开发方向。本页把两者合并成“痛点 -> 改进点”的产品语言。",
    true
  );

  const rows = [
    ["清洗频率高、缝隙藏污", "模块化快拆、减少死角、支持洗碗机或可视化拆洗步骤"],
    ["泵易脏堵、断流、变吵", "更稳的泵体与防干转逻辑，把静音和稳定当核心而非附属"],
    ["滤芯需要反复买且容易买错", "明确滤芯型号、替换周期、兼容范围，首发就配备替换方案"],
    ["“不锈钢”只是盖板，卫生感不够强", "把核心接触面做成 304 不锈钢，让“更干净”被用户直观看见"],
    ["多猫 / 外出场景下不够省心", "3L 以上容量、水位窗、断电后仍可饮用的结构都值得强化"],
  ];

  rows.forEach((row, idx) => {
    const y = 1.6 + idx * 0.63;
    addCard(slide, 0.8, y, 3.62, 0.48, "23464D", "23464D", true);
    addCard(slide, 5.02, y, 4.08, 0.48, "1E4046", "1E4046", true);
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 4.58,
      y: y + 0.08,
      w: 0.3,
      h: 0.3,
      fill: { color: idx === 1 ? C.coral : C.teal },
      line: { color: idx === 1 ? C.coral : C.teal, transparency: 100 },
    });
    addTextBlock(slide, `${idx + 1}`, 4.58, y + 0.18, 0.3, 0.08, 7, C.white, true, "center");
    addTextBlock(slide, row[0], 1.0, y + 0.16, 3.1, 0.14, 10, C.white, true);
    addTextBlock(slide, row[1], 5.22, y + 0.12, 3.54, 0.22, 9.2, "D6E3E6");
  });

  addCard(slide, 0.8, 4.86, 8.3, 0.34, "1D343A", "45626B", true);
  addTextBlock(
    slide,
    "核心洞察：这个品类真正的竞争点，不是参数堆多少，而是用户使用一周、两周后，体验会不会明显变差。",
    1.0,
    4.98,
    7.9,
    0.12,
    9.5,
    C.white,
    true,
    "center"
  );

  addFooter(slide, "高频痛点来自公开品牌 FAQ、竞品卖点与社区讨论归纳，用于识别差异化方向，不代表精确占比。", true);
}

function slideProduct() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "产品定义、功能优先级与 SKU 规划",
    "本页主要吸收 DOCX 的产品开发思路，但按照选品逻辑重新分成“必须做”和“谨慎追加”两层。"
  );

  addCard(slide, 0.72, 1.48, 3.05, 3.28);
  addTextBlock(slide, "建议中的目标产品", 0.98, 1.78, 1.45, 0.16, 12, C.text, true);
  addBullets(
    slide,
    [
      "容量：3L 左右，适配多猫家庭或小型犬。",
      "材质：核心水路接触面使用 304 不锈钢。",
      "结构：自动循环过滤，强调低噪音与易拆洗。",
      "安全：水电分离，预留 ETL / FCC 等认证要求。",
    ],
    1.0,
    2.12,
    2.42,
    1.25,
    10.2
  );
  addTextBlock(slide, "定位建议：中高端、健康感强、结构表达清晰。", 1.0, 4.24, 2.4, 0.16, 9.4, C.teal, true);

  addCard(slide, 3.96, 1.48, 2.36, 3.28, C.paleGreen, C.line);
  addTextBlock(slide, "必须做", 4.22, 1.78, 0.8, 0.16, 12, C.olive, true);
  addBullets(
    slide,
    [
      "304 材质可感知",
      "无死角快拆清洗",
      "低噪音与断流稳定",
      "水位可视",
      "滤芯型号与周期清晰",
    ],
    4.2,
    2.12,
    1.72,
    1.38,
    10
  );

  addCard(slide, 6.52, 1.48, 2.76, 3.28, C.paleOrange, C.line);
  addTextBlock(slide, "谨慎追加", 6.78, 1.78, 0.92, 0.16, 12, C.coral, true);
  addBullets(
    slide,
    [
      "无线续航",
      "App 远程查看与提醒",
      "宠物靠近感应出水",
      "饮水数据记录",
      "更多模式与联动",
    ],
    6.78,
    2.12,
    1.84,
    1.38,
    10
  );
  addTextBlock(slide, "每增加一层智能功能，通常也同步增加售后复杂度。", 6.78, 4.08, 1.88, 0.22, 8.8, C.muted, true);

  addPill(slide, "Base", 4.32, 4.42, 0.5, C.teal);
  addTextBlock(slide, "304 + 三重过滤 + 3种出水模式", 4.88, 4.47, 1.7, 0.12, 8.8, C.text);
  addPill(slide, "Pro", 6.38, 4.42, 0.46, C.coral);
  addTextBlock(slide, "在 Base 基础上追加无线与提醒", 6.92, 4.47, 1.74, 0.12, 8.8, C.text);
  addTextBlock(slide, "配件：滤芯 / 清洗刷 / 备用泵", 7.58, 4.78, 1.32, 0.12, 7.6, C.muted, true, "right");

  addFooter(slide, "开发报告中的“智能化”适合作为方向参考，但不能跳过工程验证、售后测算与首发版本边界管理。");
}

function slideProfit() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "成本与利润测算",
    "本页延续 PDF 模板中的利润估算逻辑，按选品阶段粗算，用来判断是否有继续深挖的价值。"
  );

  addCard(slide, 0.72, 1.48, 5.02, 3.28);
  addTextBlock(slide, "单件售价 $34.99 的成本拆解", 0.98, 1.78, 2.1, 0.16, 12, C.text, true);

  const parts = [
    ["到仓成本", 11.0, C.teal],
    ["推荐费", 5.25, C.coral],
    ["FBA", 4.99, C.steel],
    ["广告", 4.2, C.amber],
    ["售后准备", 1.5, C.red],
    ["剩余利润", 8.05, C.olive],
  ];
  let currentX = 1.02;
  const totalWidth = 4.3;
  parts.forEach((part) => {
    const w = (part[1] / 34.99) * totalWidth;
    slide.addShape(pptx.ShapeType.rect, {
      x: currentX,
      y: 2.52,
      w,
      h: 0.52,
      fill: { color: part[2] },
      line: { color: part[2], transparency: 100 },
    });
    currentX += w;
  });

  let legendY = 3.36;
  parts.forEach((part, idx) => {
    const col = idx < 3 ? 0.98 : 3.02;
    const y = legendY + (idx % 3) * 0.34;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: col,
      y,
      w: 0.14,
      h: 0.14,
      fill: { color: part[2] },
      line: { color: part[2], transparency: 100 },
    });
    addTextBlock(slide, `${part[0]} ${part[1].toFixed(2)}`, col + 0.2, y - 0.01, 1.55, 0.16, 9.2, C.text, idx === 5);
  });

  addTextBlock(slide, "净利率约 23%", 4.16, 2.18, 1.2, 0.18, 16, C.ink2, true, "center");
  addTextBlock(slide, "但它对广告占比和重量档位都比较敏感。", 3.82, 2.92, 1.9, 0.16, 8.8, C.muted, false, "center");

  addCard(slide, 5.98, 1.48, 3.3, 3.28);
  addTextBlock(slide, "敏感项提醒", 6.24, 1.78, 1.0, 0.16, 12, C.text, true);
  addBullets(
    slide,
    [
      "如果发货重量落到更高档位，FBA 费用会继续抬升。",
      "如果广告占比超过 15%，利润空间会被显著压缩。",
      "泵和滤芯的售后波动，可能把账面利润吃回去。",
      "价格一旦下探到 $29.99 附近，容错就明显变差。",
    ],
    6.26,
    2.12,
    2.58,
    1.18,
    10.2
  );
  addPill(slide, "利润结论：能做，但绝不是随便做都赚钱", 6.26, 4.18, 2.52, C.coral);

  addFooter(slide, "测算口径基于报告中的公开费用和假设，不含货损、人工和复杂促销费用。");
}

function slideRisk() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "风险评估与适配卖家画像",
    "风险判断来自改进版分析稿；这里把竞争、专利、售后和合规放在同一页，帮助做立项边界判断。"
  );

  addCard(slide, 0.72, 1.48, 4.86, 3.28);
  addTextBlock(slide, "主要风险", 0.98, 1.78, 0.9, 0.16, 12, C.text, true);

  const risks = [
    ["竞争风险", "成熟品牌与清晰价格带已经形成，普通跟款胜率低。", C.coral],
    ["侵权风险", "宠物饮水机与喷泉存在外观专利历史，不能忽视专利筛查。", C.red],
    ["售后风险", "有泵、有水、有滤芯，故障点与投诉点显著多于轻小件。", C.amber],
    ["合规风险", "材质、用电安全、认证与文案表达都需要更严谨。", C.teal],
  ];
  risks.forEach((risk, idx) => {
    const y = 2.1 + idx * 0.57;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.98,
      y,
      w: 4.32,
      h: 0.42,
      rectRadius: 0.04,
      fill: { color: idx % 2 === 0 ? "FCFCFB" : "F6F8F8" },
      line: { color: C.line, width: 1 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.98,
      y,
      w: 0.06,
      h: 0.42,
      fill: { color: risk[2] },
      line: { color: risk[2], transparency: 100 },
    });
    addTextBlock(slide, risk[0], 1.16, y + 0.11, 0.72, 0.12, 10, risk[2], true);
    addTextBlock(slide, risk[1], 1.92, y + 0.1, 3.12, 0.14, 8.9, C.text);
  });

  addCard(slide, 5.78, 1.48, 3.5, 1.48, C.paleGreen, C.line);
  addTextBlock(slide, "更适合谁做", 6.04, 1.78, 0.9, 0.16, 12, C.olive, true);
  addBullets(
    slide,
    [
      "有供应链基础和硬件品控能力",
      "能管理泵体与滤芯质量",
      "愿意做中价带升级而非极低价冲量",
    ],
    6.06,
    2.1,
    2.7,
    0.66,
    9.6
  );

  addCard(slide, 5.78, 3.12, 3.5, 1.64, C.paleOrange, C.line);
  addTextBlock(slide, "不太适合谁做", 6.04, 3.42, 1.0, 0.16, 12, C.coral, true);
  addBullets(
    slide,
    [
      "预算很低、只想打价格战",
      "没有硬件售后与品控经验",
      "只能做外观微改，无法改动使用体验",
    ],
    6.06,
    3.74,
    2.7,
    0.72,
    9.6
  );

  addFooter(slide, "风险不意味着不能做，而是意味着必须先定义清楚“我们准备靠什么赢、又能承受什么代价”。");
}

function slideConclusion() {
  const slide = pptx.addSlide();
  setBg(slide, true);
  addTitle(
    slide,
    "最终结论与后续动作",
    "把这款产品放进“重点研究池”，优先做更扎实的数据补全和样品验证，再决定是否正式立项。",
    true
  );

  addTextBlock(slide, "谨慎做", 0.74, 1.72, 1.8, 0.3, 28, C.white, true);
  addTextBlock(
    slide,
    "需求真实、类目够大、价格带清晰，但竞争已经成熟。\n如果要做，胜负手会落在结构体验、稳定性与售后控制，而不是简单换壳。",
    0.76,
    2.18,
    4.35,
    0.56,
    12,
    "E3ECEF"
  );

  addCard(slide, 0.76, 3.0, 4.18, 1.54, "1E4046", "1E4046", true);
  addTextBlock(slide, "一句话判断", 1.02, 3.24, 0.95, 0.16, 11, C.aqua, true);
  addBullets(
    slide,
    [
      "适合继续深挖，不适合零准备直接上架。",
      "首发建议是“中价带基础升级版”，不是极重智能版。",
      "把“易清洗 + 稳定 + 明确滤芯体系”做扎实，胜率才会明显提升。",
    ],
    1.02,
    3.55,
    3.4,
    0.72,
    10.2,
    "E3ECEF"
  );

  addCard(slide, 5.2, 1.72, 3.98, 2.82, "1E4046", "1E4046", true);
  addTextBlock(slide, "建议的 4 个下一步", 5.46, 2.0, 1.3, 0.16, 11, C.white, true);
  const nextSteps = [
    "补齐卖家精灵 / Jungle Scout 的关键词与趋势数据",
    "锁定 3-5 个核心 ASIN，做评论与卖点拆解",
    "先做专利筛查，再决定结构方案和外观方向",
    "打样验证泵体、滤芯、清洗体验和最终包装重量",
  ];
  nextSteps.forEach((step, idx) => {
    const y = 2.34 + idx * 0.48;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 5.48,
      y,
      w: 0.26,
      h: 0.26,
      fill: { color: idx === 2 ? C.coral : C.teal },
      line: { color: idx === 2 ? C.coral : C.teal, transparency: 100 },
    });
    addTextBlock(slide, `${idx + 1}`, 5.48, y + 0.085, 0.26, 0.08, 7, C.white, true, "center");
    addTextBlock(slide, step, 5.84, y + 0.05, 2.9, 0.14, 9.6, "E3ECEF");
  });

  addFooter(slide, "结论标签：谨慎做。更适合严肃研究和验证，不适合因为赛道热度而直接立项。", true);
}

function slideSources() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(
    slide,
    "参考来源",
    "核心公开来源与品牌页面。PPT 中未直接展示的完整来源清单，已包含在原始 Markdown 分析稿中。"
  );

  addCard(slide, 0.72, 1.48, 4.22, 3.3);
  addCard(slide, 5.08, 1.48, 4.22, 3.3);
  addTextBlock(slide, "市场 / 平台 / 工具", 0.98, 1.78, 1.2, 0.16, 11, C.text, true);
  addTextBlock(slide, "竞品 / 风险 / 品牌页", 5.34, 1.78, 1.4, 0.16, 11, C.text, true);

  sources.slice(0, 5).forEach((src, idx) => addLink(slide, src[0], src[1], 0.98, 2.12 + idx * 0.44, 3.45, 8.8));
  sources.slice(5).forEach((src, idx) => addLink(slide, src[0], src[1], 5.34, 2.12 + idx * 0.34, 3.45, 8.6));

  addTextBlock(
    slide,
    "说明：DOCX 中的开发建议用于“方向补充”，不是替代工程验证；PPT 的选品结论仍以改进版 Markdown 的公开数据与判断为主。",
    1.0,
    4.74,
    7.95,
    0.12,
    8.4,
    C.muted
  );

  addFooter(slide, "如果你要继续做成可立项版本，建议在下一版里补齐关键词量级、ASIN 样本、评论门槛、品牌集中度与专利检索结果。");
}

function main() {
  slideCover();
  slideFramework();
  slideDemand();
  slideCompetition();
  slideCompetitors();
  slideBands();
  slidePainPoints();
  slideProduct();
  slideProfit();
  slideRisk();
  slideConclusion();
  slideSources();

  pptx.writeFile({ fileName: OUTPUT }).then(() => {
    console.log(`Generated: ${OUTPUT}`);
  });
}

main();
