const path = require("path");
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.author = "Codex";
pptx.company = "OpenAI";
pptx.subject = "Amazon US Pet Supplies Product Selection Analysis";
pptx.title = "亚马逊美国站宠物类选品分析报告";
pptx.lang = "zh-CN";

const OUTPUT = path.resolve(
  __dirname,
  process.argv[2] || "亚马逊美国站宠物类选品分析报告-304不锈钢猫饮水机-可编辑版.pptx"
);

const C = {
  dark: "183A37",
  green: "3E7C59",
  moss: "95B46A",
  cream: "F6F5EF",
  sage: "DCE7D6",
  sand: "EEE7D8",
  orange: "E58E26",
  red: "C96B5A",
  navy: "274C77",
  text: "23312E",
  muted: "66756F",
  white: "FFFFFF",
  line: "D8DDCF",
};

const FONT = {
  zh: "Microsoft YaHei",
  num: "Arial",
};

const competitorRows = [
  {
    brand: "Veken",
    product: "Stainless Steel Automatic Pet Fountain",
    capacity: "2.8L",
    price: "$39.99+",
    position: "基础爆款",
    link: "https://vekenus.com/product/stainless-steel-automatic-pet-fountain/",
  },
  {
    brand: "PETLIBRO",
    product: "Stainless Steel Fountain",
    capacity: "3.0L",
    price: "$39.99",
    position: "中端基础款",
    link: "https://petlibro.com/products/stainless-steel-fountain-for-pet",
  },
  {
    brand: "Oneisall",
    product: "Stainless Steel Fountain",
    capacity: "2.0L",
    price: "$46.99",
    position: "中端材质款",
    link: "https://oneisallshop.com/products/oneisall-cat-water-fountain-stainless-steel-2l-67oz-multi-pet-water-fountain-dog-water-fountain-with-ultra-quiet-pump-dishwasher-safe-design-automatic-pet-drinking-fountain-5-filters-for-cats",
  },
  {
    brand: "Oneisall",
    product: "WW02 Stainless Fountain",
    capacity: "3.5L",
    price: "$72.99",
    position: "容量升级款",
    link: "https://oneisallshop.com/products/oneisall-ww02-stainless-steel-cat-water-fountain-for-cats-indoor-3-5l-118oz-automatic-pet-water-fountain-quiet-cat-fountains-with-3-sets-of-filters-silver",
  },
  {
    brand: "PETLIBRO",
    product: "Dockstream 2 Smart",
    capacity: "3.0L",
    price: "$79.99-$89.99",
    position: "智能高端款",
    link: "https://petlibro.com/products/dockstream-2-smart-fountain",
  },
];

const SOURCE_LEFT = [
  ["Amazon 搜索入口", "https://www.amazon.com/s?k=stainless+steel+cat+water+fountain"],
  ["Similarweb Pet Supplies", "https://www.similarweb.com/top-amazon-brands/usa/pet-supplies/"],
  ["Amazon 如何销售宠物产品", "https://sell.amazon.com/blog/how-to-sell-pet-products-amazon"],
  ["Amazon Product Opportunity Explorer", "https://sell.amazon.com/tools/product-opportunity-explorer"],
  ["Amazon Pricing", "https://sell.amazon.com/pricing/"],
  ["Amazon FBA Fees", "https://sell.amazon.com/fulfillment-by-amazon/"],
  ["Purina 兽医资料", "https://vetcenter.purina.ro/sites/default/files/materials-pdfs/Material%2084_Urinary_Consumer%20Brochure_0.pdf"],
  ["PetMD: Cats & Water", "https://www.petmd.com/cat/behavior/are-there-actually-cats-water"],
];

const SOURCE_RIGHT = [
  ["Veken 官方产品页", "https://vekenus.com/product/stainless-steel-automatic-pet-fountain/"],
  ["PETLIBRO Stainless Steel Fountain", "https://petlibro.com/products/stainless-steel-fountain-for-pet"],
  ["PETLIBRO Dockstream 2 Smart", "https://petlibro.com/products/dockstream-2-smart-fountain"],
  ["PR Newswire: Dockstream 2", "https://www.prnewswire.com/news-releases/petlibro-unveils-dockstream-2-smart-fountain-with-advanced-features-and-styles-302525424.html"],
  ["Oneisall 2L", "https://oneisallshop.com/products/oneisall-cat-water-fountain-stainless-steel-2l-67oz-multi-pet-water-fountain-dog-water-fountain-with-ultra-quiet-pump-dishwasher-safe-design-automatic-pet-drinking-fountain-5-filters-for-cats"],
  ["Oneisall 3.5L", "https://oneisallshop.com/products/oneisall-ww02-stainless-steel-cat-water-fountain-for-cats-indoor-3-5l-118oz-automatic-pet-water-fountain-quiet-cat-fountains-with-3-sets-of-filters-silver"],
  ["Reddit: easy to clean fountains", "https://www.reddit.com/r/CatAdvice/comments/1qfvifh/are_there_any_true_easy_to_clean_cat_fountains/"],
  ["Reddit: Veken filters", "https://www.reddit.com/r/CatAdvice/comments/1n585e4/questions_about_veken_replacement_filters/"],
  ["Reddit: fountains seem like a scam", "https://www.reddit.com/r/Pets/comments/1spbvmb/water_fountains_seem_like_a_scam/"],
];

function addBg(slide, color) {
  slide.background = { color };
}

function addLightDecor(slide) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 10,
    h: 0.18,
    line: { color: C.green, transparency: 100 },
    fill: { color: C.green },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 8.55,
    y: -0.35,
    w: 1.6,
    h: 1.6,
    line: { color: C.sage, transparency: 100 },
    fill: { color: C.sage, transparency: 30 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 8.95,
    y: 0.05,
    w: 0.95,
    h: 0.95,
    line: { color: C.moss, transparency: 100 },
    fill: { color: C.moss, transparency: 45 },
  });
}

function addDarkDecor(slide) {
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.25,
    y: -0.55,
    w: 3.25,
    h: 3.25,
    line: { color: C.moss, transparency: 100 },
    fill: { color: C.moss, transparency: 86 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.95,
    y: 0.15,
    w: 2.15,
    h: 2.15,
    line: { color: C.orange, transparency: 100 },
    fill: { color: C.orange, transparency: 84 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 8.55,
    y: 0.75,
    w: 1.1,
    h: 1.1,
    line: { color: C.white, transparency: 100 },
    fill: { color: C.white, transparency: 90 },
  });
}

function addTitle(slide, title, subtitle = "", opts = {}) {
  const dark = Boolean(opts.dark);
  const titleColor = dark ? C.white : C.text;
  const subtitleColor = dark ? "D6E2D2" : C.muted;
  slide.addText(title, {
    x: 0.65,
    y: 0.42,
    w: 6.9,
    h: 0.75,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: opts.size || 24,
    bold: true,
    color: titleColor,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.66,
      y: 1.08,
      w: 7.0,
      h: 0.35,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: subtitleColor,
    });
  }
}

function addFooter(slide, text, dark = false) {
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65,
    y: 5.08,
    w: 8.7,
    h: 0,
    line: { color: dark ? "5C7A73" : C.line, width: 1 },
  });
  slide.addText(text, {
    x: 0.67,
    y: 5.12,
    w: 8.2,
    h: 0.2,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 8,
    color: dark ? "C8D6D2" : C.muted,
  });
}

function addCard(slide, x, y, w, h, fill, line = null, shadow = true) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    line: line ? { color: line, width: 1 } : { color: fill, transparency: 100 },
    fill: { color: fill },
    shadow: shadow
      ? { type: "outer", color: "000000", blur: 1, offset: 1, angle: 45, opacity: 0.12 }
      : undefined,
  });
}

function addPill(slide, text, x, y, w, fill, color = C.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.28,
    rectRadius: 0.12,
    line: { color: fill, transparency: 100 },
    fill: { color: fill },
  });
  slide.addText(text, {
    x: x + 0.08,
    y: y + 0.05,
    w: w - 0.16,
    h: 0.15,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 8,
    align: "center",
    color,
    bold: true,
  });
}

function addLink(slide, label, url, x, y, w, color = C.green, size = 9, bold = false) {
  slide.addText(label, {
    x,
    y,
    w,
    h: 0.22,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: size,
    color,
    underline: { color },
    bold,
    hyperlink: { url },
  });
}

function wrapUrl(url, maxLen = 52) {
  if (url.length <= maxLen) return url;
  const parts = url.split("/");
  const lines = [];
  let current = parts[0] + "//" + parts[2];
  for (let i = 3; i < parts.length; i += 1) {
    const part = parts[i];
    const next = `${current}/${part}`;
    if (next.length > maxLen && current.length > 0) {
      lines.push(current);
      current = part;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.join("\n");
}

function addSourceDetail(slide, title, url, x, y, w) {
  slide.addText(title, {
    x,
    y,
    w,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 8.5,
    bold: true,
    color: C.text,
  });
  slide.addText(wrapUrl(url, 50), {
    x,
    y: y + 0.14,
    w,
    h: 0.42,
    margin: 0,
    fontFace: FONT.num,
    fontSize: 6.5,
    color: C.green,
    underline: { color: C.green },
    hyperlink: { url },
    breakLine: false,
    fit: "shrink",
  });
}

function addBulletList(slide, items, x, y, w, h, color = C.text, fontSize = 12) {
  const runs = [];
  items.forEach((item, idx) => {
    runs.push({
      text: item,
      options: { bullet: true, breakLine: idx !== items.length - 1 },
    });
  });
  slide.addText(runs, {
    x,
    y,
    w,
    h,
    margin: 0,
    fontFace: FONT.zh,
    fontSize,
    color,
    breakLine: false,
    paraSpaceAfterPt: 8,
  });
}

function addScoreBar(slide, label, score, x, y, width, color) {
  slide.addText(label, {
    x,
    y,
    w: 1.5,
    h: 0.2,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.text,
    bold: true,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 1.65,
    y: y + 0.02,
    w: width,
    h: 0.16,
    rectRadius: 0.08,
    line: { color: C.sage, transparency: 100 },
    fill: { color: C.sage, transparency: 30 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 1.65,
    y: y + 0.02,
    w: Math.max(0.2, width * (score / 5)),
    h: 0.16,
    rectRadius: 0.08,
    line: { color, transparency: 100 },
    fill: { color },
  });
  slide.addText(`${score.toFixed(1)}/5`, {
    x: x + 1.65 + width + 0.12,
    y: y - 0.01,
    w: 0.75,
    h: 0.2,
    margin: 0,
    fontFace: FONT.num,
    fontSize: 10,
    color: C.text,
    bold: true,
  });
}

function addSourceTag(slide, text, x, y, dark = false) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: 0.88,
    h: 0.22,
    rectRadius: 0.1,
    line: { color: dark ? "5C7A73" : C.line, width: 1 },
    fill: { color: dark ? "254B47" : C.white },
  });
  slide.addText(text, {
    x,
    y: y + 0.03,
    w: 0.88,
    h: 0.14,
    margin: 0,
    fontFace: FONT.num,
    fontSize: 7,
    align: "center",
    color: dark ? C.white : C.muted,
  });
}

function slideCover() {
  const slide = pptx.addSlide();
  addBg(slide, C.dark);
  addDarkDecor(slide);

  slide.addText("Amazon US | Pet Supplies | Product Selection", {
    x: 0.7,
    y: 0.55,
    w: 4.0,
    h: 0.22,
    margin: 0,
    fontFace: FONT.num,
    fontSize: 9,
    color: "D7E3DF",
    charSpacing: 1.2,
  });

  slide.addText("亚马逊美国站宠物类\n选品分析报告", {
    x: 0.7,
    y: 1.05,
    w: 4.9,
    h: 1.3,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 24,
    bold: true,
    color: C.white,
    breakLine: false,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 2.48,
    w: 3.8,
    h: 0.42,
    rectRadius: 0.1,
    line: { color: C.orange, transparency: 100 },
    fill: { color: C.orange, transparency: 12 },
  });
  slide.addText("分析对象：304不锈钢猫饮水机（3L左右）", {
    x: 0.88,
    y: 2.59,
    w: 3.45,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    color: C.white,
    bold: true,
  });

  addPill(slide, "结论：谨慎做", 0.7, 3.08, 1.45, C.orange, C.white);
  slide.addText("需求真实，竞争不低，利润可以做，但对泵体、滤芯和售后稳定性要求明显高于普通宠物轻小件。", {
    x: 0.7,
    y: 3.45,
    w: 4.65,
    h: 0.68,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    color: "E2ECE8",
    breakLine: false,
  });

  const statY = 4.42;
  [
    ["目标站点", "Amazon US"],
    ["类目", "Pet Supplies"],
    ["日期", "2026-04-21"],
  ].forEach((entry, idx) => {
    const x = 0.7 + idx * 1.92;
    addCard(slide, x, statY, 1.72, 0.68, "234944", null, false);
    slide.addText(entry[0], {
      x: x + 0.14,
      y: statY + 0.13,
      w: 1.4,
      h: 0.12,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 8,
      color: "BFD0CB",
    });
    slide.addText(entry[1], {
      x: x + 0.14,
      y: statY + 0.32,
      w: 1.4,
      h: 0.16,
      margin: 0,
      fontFace: entry[1].includes("2026") ? FONT.num : FONT.zh,
      fontSize: 13,
      bold: true,
      color: C.white,
    });
  });

  slide.addText("Demand", { x: 7.2, y: 3.3, w: 1.3, h: 0.2, fontFace: FONT.num, fontSize: 12, bold: true, color: C.white, margin: 0 });
  slide.addText("Price", { x: 8.05, y: 4.0, w: 1.3, h: 0.2, fontFace: FONT.num, fontSize: 12, bold: true, color: C.white, margin: 0 });
  slide.addText("Risk", { x: 8.85, y: 4.7, w: 1.3, h: 0.2, fontFace: FONT.num, fontSize: 12, bold: true, color: C.white, margin: 0 });
  slide.addShape(pptx.ShapeType.line, { x: 7.18, y: 3.48, w: 0.9, h: 0.55, line: { color: "BFD0CB", width: 1.4 } });
  slide.addShape(pptx.ShapeType.line, { x: 8.03, y: 4.18, w: 0.92, h: 0.55, line: { color: "BFD0CB", width: 1.4 } });

  addFooter(slide, "报告用途：用于选品判断与汇报，不等同于打样开发结论。");
}

function slideSummary() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "执行摘要", "把这款产品放在“能研究、能做，但不适合盲目首发”的位置判断。");

  addCard(slide, 0.68, 1.55, 2.55, 2.7, C.white, C.line);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.68,
    y: 1.55,
    w: 2.55,
    h: 0.22,
    line: { color: C.orange, transparency: 100 },
    fill: { color: C.orange },
  });
  slide.addText("结论标签", {
    x: 0.88,
    y: 1.92,
    w: 1.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.muted,
  });
  slide.addText("谨慎做", {
    x: 0.88,
    y: 2.16,
    w: 1.8,
    h: 0.34,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 24,
    bold: true,
    color: C.text,
  });
  addBulletList(slide, [
    "需求真实，用户补水诉求与流动水偏好成立。",
    "基础款已拥挤，中高端靠材质与清洁体验拉开价差。",
    "利润敏感，价格掉到 $29.99 附近后容错明显下降。",
  ], 0.9, 2.72, 2.05, 1.22, C.text, 11);

  addCard(slide, 3.55, 1.55, 5.75, 2.7, C.white, C.line);
  slide.addText("综合判断维度", {
    x: 3.8,
    y: 1.85,
    w: 2.2,
    h: 0.2,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  addScoreBar(slide, "需求强度", 4.2, 3.82, 2.28, 2.35, C.green);
  addScoreBar(slide, "竞争压力", 4.0, 3.82, 2.62, 2.35, C.orange);
  addScoreBar(slide, "利润弹性", 3.2, 3.82, 2.96, 2.35, C.moss);
  addScoreBar(slide, "售后复杂度", 3.7, 3.82, 3.30, 2.35, C.red);
  slide.addText("这里的评分用于选品优先级判断，不代表销量预测。竞争压力和售后复杂度越高，越不适合无硬件经验的新手直接首发。", {
    x: 3.82,
    y: 3.68,
    w: 5.0,
    h: 0.38,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 9,
    color: C.muted,
  });

  addCard(slide, 0.68, 4.42, 4.28, 0.86, "EDF4E9", C.line, false);
  addCard(slide, 5.02, 4.42, 4.28, 0.86, "F8EEE2", C.line, false);
  slide.addText("更适合", {
    x: 0.92,
    y: 4.64,
    w: 0.9,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.green,
  });
  slide.addText("有稳定供应链、能控泵和滤芯质量、愿意做中价带差异化的团队。", {
    x: 1.72,
    y: 4.63,
    w: 2.95,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.text,
  });
  slide.addText("不适合", {
    x: 5.26,
    y: 4.64,
    w: 0.9,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.orange,
  });
  slide.addText("预算偏低、只能打低价、没有硬件品控经验、不能承受售后波动的卖家。", {
    x: 6.06,
    y: 4.63,
    w: 2.95,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.text,
  });

  addFooter(slide, "判断口径：选品优先级，而不是新品开发方案。");
}

function slideProductDemand() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "产品、站点与用户需求", "对应报告结构：产品名称与链接、目标站点与类目、用户需求分析。");

  addCard(slide, 0.68, 1.56, 3.35, 2.2, C.white, C.line);
  slide.addText("分析对象", {
    x: 0.95,
    y: 1.86,
    w: 0.95,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.muted,
  });
  slide.addText("304不锈钢猫饮水机（3L左右）", {
    x: 0.95,
    y: 2.12,
    w: 2.7,
    h: 0.28,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 18,
    bold: true,
    color: C.text,
  });
  slide.addText("目标站点：Amazon US\n目标类目：Pet Supplies > Feeding & Watering Supplies", {
    x: 0.95,
    y: 2.52,
    w: 2.68,
    h: 0.52,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    color: C.text,
  });
  addLink(slide, "亚马逊搜索入口", "https://www.amazon.com/s?k=stainless+steel+cat+water+fountain", 0.95, 3.23, 1.2, C.green, 9, true);

  addCard(slide, 4.23, 1.56, 1.6, 0.92, "EDF4E9", C.line, false);
  addCard(slide, 5.96, 1.56, 1.6, 0.92, "F3F0E4", C.line, false);
  addCard(slide, 7.69, 1.56, 1.6, 0.92, "F8EEE2", C.line, false);
  const statCards = [
    ["$1.7B", "Pet Supplies 收入", "Similarweb"],
    ["367.6K", "Veken 产品浏览", "Similarweb"],
    ["15%", "Pet Supplies 推荐费", "Amazon"],
  ];
  statCards.forEach((entry, idx) => {
    const x = 4.23 + idx * 1.73;
    slide.addText(entry[0], {
      x: x + 0.16,
      y: 1.82,
      w: 1.1,
      h: 0.2,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 18,
      bold: true,
      color: idx === 2 ? C.orange : C.green,
    });
    slide.addText(entry[1], {
      x: x + 0.16,
      y: 2.1,
      w: 1.15,
      h: 0.14,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 8,
      color: C.text,
    });
    addSourceTag(slide, entry[2], x + 0.16, 2.3);
  });

  addCard(slide, 4.23, 2.68, 5.06, 1.08, C.white, C.line);
  slide.addText("为什么这个需求成立", {
    x: 4.48,
    y: 2.94,
    w: 1.8,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  addBulletList(slide, [
    "补水动机：猫饮水不足与泌尿问题之间存在长期教育认知，饮水机常被用来提升饮水意愿。",
    "流动水偏好：公开兽医科普和宠物媒体都提到，部分猫对流动水更敏感、更愿意靠近。",
    "卫生感知：不锈钢材质被用户视为比纯塑料更易清洗、更少异味。"
  ], 4.48, 3.22, 4.4, 0.44, C.text, 10);

  const y = 4.12;
  [
    ["补水动机", "“让猫多喝水” 是最稳定的购买理由。", C.green],
    ["流动水偏好", "用户对 fountain / running water 的搜索表达明确。", C.navy],
    ["卫生感知", "材质升级和易清洗是中价带常见加价理由。", C.orange],
  ].forEach((entry, idx) => {
    const x = 0.68 + idx * 3.06;
    addCard(slide, x, y, 2.84, 0.84, idx === 1 ? "EEF2F8" : idx === 2 ? "F8EEE2" : "EDF4E9", C.line, false);
    slide.addText(entry[0], {
      x: x + 0.18,
      y: y + 0.18,
      w: 1.15,
      h: 0.16,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 11,
      bold: true,
      color: entry[2],
    });
    slide.addText(entry[1], {
      x: x + 0.18,
      y: y + 0.39,
      w: 2.48,
      h: 0.22,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: C.text,
    });
  });

  addFooter(slide, "核心来源：Similarweb、Amazon 卖家官方说明、Purina 兽医资料、PetMD。");
}

function slideKeywords() {
  const slide = pptx.addSlide();
  addBg(slide, C.dark);
  addDarkDecor(slide);
  addTitle(slide, "核心关键词", "对应报告结构：核心关键词。以下为选品阶段可直接使用的关键词框架，而非 Seller Central 精确搜索量。", { dark: true });

  addCard(slide, 0.7, 1.55, 4.45, 3.16, "234944", null, false);
  slide.addText("关键词簇", {
    x: 0.96,
    y: 1.82,
    w: 1.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.white,
  });

  const pills = [
    ["stainless steel cat water fountain", 0.96, 2.2, 2.45, C.moss],
    ["cat water fountain stainless steel", 1.14, 2.62, 2.22, C.green],
    ["cat fountain stainless steel", 1.75, 3.04, 1.7, C.orange],
    ["automatic pet water fountain", 0.96, 3.46, 1.94, C.navy],
    ["quiet cat water fountain", 2.38, 3.46, 1.8, C.moss],
    ["dishwasher safe cat fountain", 1.18, 3.88, 2.14, C.green],
    ["3L cat water fountain", 3.1, 2.18, 1.38, C.orange],
    ["pet water fountain", 3.05, 2.6, 1.3, C.sage],
    ["cat water dispenser", 3.05, 3.02, 1.32, C.sage],
    ["dog water fountain", 3.05, 3.44, 1.2, C.sage],
  ];
  pills.forEach((pill) => addPill(slide, pill[0], pill[1], pill[2], pill[3], pill[4], pill[4] === C.sage ? C.text : C.white));

  addCard(slide, 5.38, 1.55, 3.92, 3.16, "234944", null, false);
  slide.addText("拆词逻辑", {
    x: 5.65,
    y: 1.82,
    w: 1.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.white,
  });
  [
    ["核心主词", "cat water fountain / pet water fountain", C.green],
    ["材质修饰", "stainless steel / dishwasher safe", C.moss],
    ["使用体验", "quiet / easy to clean / filter", C.orange],
    ["规格修饰", "3L / 108oz / multi-cat / dog", C.navy],
  ].forEach((entry, idx) => {
    const y = 2.22 + idx * 0.6;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.65,
      y,
      w: 0.9,
      h: 0.28,
      rectRadius: 0.12,
      line: { color: entry[2], transparency: 100 },
      fill: { color: entry[2] },
    });
    slide.addText(entry[0], {
      x: 5.84,
      y: y + 0.06,
      w: 0.55,
      h: 0.14,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 8,
      color: C.white,
      bold: true,
      align: "center",
    });
    slide.addText(entry[1], {
      x: 6.72,
      y: y + 0.03,
      w: 2.1,
      h: 0.2,
      margin: 0,
      fontFace: idx === 0 ? FONT.num : FONT.num,
      fontSize: 9,
      color: "DDE8E4",
    });
  });

  slide.addText("结论：关键词不是只盯“饮水机”本体，还要把材质、静音、易清洗和容量一起带进去，才更接近真实购买意图。", {
    x: 0.95,
    y: 4.98,
    w: 7.9,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: "D9E5E1",
  });

  addFooter(slide, "关键词来自公开商品标题与产品页高频表达归纳，不代表精确月搜索量。", true);
}

function slideCompetitors() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "竞品对比表", "对应报告结构：竞品对比表、产品名称与链接。品牌名均可点击跳转对应页面。");

  addCard(slide, 0.68, 1.55, 5.65, 3.46, C.white, C.line);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.68,
    y: 1.55,
    w: 5.65,
    h: 0.34,
    line: { color: C.dark, transparency: 100 },
    fill: { color: C.dark },
  });
  const colX = [0.9, 2.48, 3.78, 4.56, 5.25];
  ["品牌 / 产品", "容量", "价格", "定位", "备注"].forEach((head, idx) => {
    slide.addText(head, {
      x: colX[idx],
      y: 1.66,
      w: idx === 0 ? 1.4 : 0.6,
      h: 0.12,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 8,
      bold: true,
      color: C.white,
    });
  });

  competitorRows.forEach((row, idx) => {
    const y = 1.95 + idx * 0.57;
    const fill = idx % 2 === 0 ? C.white : "F9FBF8";
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.68,
      y,
      w: 5.65,
      h: 0.54,
      line: { color: C.line, width: 1 },
      fill: { color: fill },
    });
    addLink(slide, row.brand, row.link, 0.9, y + 0.08, 1.1, C.green, 10, true);
    slide.addText(row.product, {
      x: 0.9,
      y: y + 0.26,
      w: 1.45,
      h: 0.14,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 7,
      color: C.muted,
    });
    slide.addText(row.capacity, {
      x: 2.48,
      y: y + 0.19,
      w: 0.5,
      h: 0.14,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 10,
      color: C.text,
      bold: true,
    });
    slide.addText(row.price, {
      x: 3.78,
      y: y + 0.19,
      w: 0.65,
      h: 0.14,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 10,
      color: idx === 4 ? C.orange : C.text,
      bold: true,
    });
    slide.addText(row.position, {
      x: 4.56,
      y: y + 0.19,
      w: 0.66,
      h: 0.14,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: C.text,
    });
    slide.addText(
      idx === 0 ? "大众化入口" :
      idx === 1 ? "品牌基础款" :
      idx === 2 ? "材质感强化" :
      idx === 3 ? "大容量拉价" :
      "智能溢价明显",
      {
        x: 5.25,
        y: y + 0.19,
        w: 0.9,
        h: 0.14,
        margin: 0,
        fontFace: FONT.zh,
        fontSize: 8,
        color: C.muted,
      }
    );
  });

  addCard(slide, 6.55, 1.55, 2.75, 3.46, C.white, C.line);
  slide.addText("价格阶梯", {
    x: 6.83,
    y: 1.86,
    w: 1.1,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  slide.addChart(pptx.ChartType.bar, [{
    name: "Price",
    labels: ["Veken", "PETLIBRO", "Oneisall 2L", "Oneisall 3.5L", "Smart"],
    values: [39.99, 39.99, 46.99, 72.99, 84.99],
  }], {
    x: 6.75,
    y: 2.15,
    w: 2.35,
    h: 2.0,
    barDir: "col",
    catAxisLabelFontFace: FONT.num,
    catAxisLabelFontSize: 8,
    valAxisLabelFontFace: FONT.num,
    valAxisLabelFontSize: 8,
    valAxisMinVal: 0,
    valAxisMaxVal: 100,
    valAxisMajorUnit: 20,
    chartColors: [C.green],
    chartArea: { fill: { color: C.white }, roundedCorners: true },
    showLegend: false,
    showTitle: false,
    showValue: true,
    showCategoryName: false,
    valGridLine: { color: "E5E8E0", size: 1, style: "dash" },
    catGridLine: { style: "none" },
  });
  slide.addText("观察：$40 左右是基础款密集区，$70+ 开始转向大容量或智能卖点。", {
    x: 6.83,
    y: 4.38,
    w: 2.08,
    h: 0.28,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 9,
    color: C.muted,
  });

  addFooter(slide, "价格与产品信息来自品牌官网或公开新闻稿，按 2026-04-21 可见信息整理。");
}

function slidePriceBands() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "价格带分析", "对应报告结构：价格带分析。重点不是“最低价”，而是“哪一档最容易讲清价值”。");

  const bands = [
    {
      x: 0.72,
      color: "EDF4E9",
      title: "低价带",
      range: "$25-$35",
      bullets: ["泛品集中", "靠大容量/滤芯赠送", "利润更薄，容错更低"],
      note: "适合清库存式竞争，不适合需要广告冷启动的新链接。",
      titleColor: C.green,
    },
    {
      x: 3.42,
      color: "F5F1E5",
      title: "中价带",
      range: "$39-$49",
      bullets: ["品牌基础款主战场", "304不锈钢/易清洗/静音", "最容易做材质与体验升级"],
      note: "如果做这类产品，优先研究这档的内容表达和评论结构。",
      titleColor: C.orange,
    },
    {
      x: 6.12,
      color: "EEF2F8",
      title: "高价带",
      range: "$70-$90",
      bullets: ["智能/无线/饮水监测", "客单价高", "售后复杂度明显增加"],
      note: "智能不是纯加分项，掉线、耗材和固件都会带来差评。",
      titleColor: C.navy,
    },
  ];
  bands.forEach((band, idx) => {
    addCard(slide, band.x, 1.7, 2.45, 2.8, band.color, C.line);
    if (idx === 1) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: band.x + 1.62,
        y: 1.5,
        w: 0.62,
        h: 0.28,
        rectRadius: 0.12,
        line: { color: C.orange, transparency: 100 },
        fill: { color: C.orange },
      });
      slide.addText("重点观察", {
        x: band.x + 1.66,
        y: 1.56,
        w: 0.52,
        h: 0.12,
        margin: 0,
        fontFace: FONT.zh,
        fontSize: 7,
        color: C.white,
        bold: true,
      });
    }
    slide.addText(band.title, {
      x: band.x + 0.22,
      y: 2.02,
      w: 0.85,
      h: 0.18,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 12,
      bold: true,
      color: band.titleColor,
    });
    slide.addText(band.range, {
      x: band.x + 0.22,
      y: 2.28,
      w: 1.1,
      h: 0.22,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 18,
      bold: true,
      color: C.text,
    });
    addBulletList(slide, band.bullets, band.x + 0.22, 2.68, 1.95, 0.82, C.text, 10);
    slide.addText(band.note, {
      x: band.x + 0.22,
      y: 3.88,
      w: 2.0,
      h: 0.36,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: C.muted,
    });
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.95,
    y: 4.83,
    w: 6.15,
    h: 0,
    line: { color: C.green, width: 2 },
  });
  slide.addText("结论：中价带最值得分析。它既没有低价带那么薄，也不像高价带那样被智能功能拉高售后难度。", {
    x: 1.28,
    y: 4.94,
    w: 7.45,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.text,
    bold: true,
    align: "center",
  });

  addFooter(slide, "价格带用于判断“切入位置”，不是单纯判断高客单或低客单谁更好。");
}

function slidePainPoints() {
  const slide = pptx.addSlide();
  addBg(slide, C.dark);
  addDarkDecor(slide);
  addTitle(slide, "评论痛点分析", "对应报告结构：评论痛点分析。这里关注的是高频触发差评的结构性问题。", { dark: true });

  const cards = [
    ["01", "清洁麻烦", "泵仓、细缝和滤芯位容易积 slime / biofilm，用户觉得“洗不干净”。", "Reddit", 0.72, 1.72, 2.72, 1.28],
    ["02", "滤芯争议", "滤芯兼容、发霉、掉渣、替换成本，都是高频抱怨来源。", "Reddit", 3.64, 1.72, 2.72, 1.28],
    ["03", "泵寿命 / 异响", "断流、噪音、突然停机，往往直接转化成 1-3 星差评。", "Reddit", 6.56, 1.72, 2.72, 1.28],
    ["04", "智能款连接问题", "Wi-Fi、固件和提醒逻辑会把“高端功能”变成售后负担。", "Reddit", 2.18, 3.23, 2.72, 1.28],
    ["05", "维护频率高于预期", "品牌 FAQ 常建议 5-7 天清洗一次，实际维护成本高于新手买家想象。", "Brand FAQ", 5.1, 3.23, 2.72, 1.28],
  ];

  cards.forEach((card) => {
    addCard(slide, card[4], card[5], card[6], card[7], "234944", null, false);
    slide.addShape(pptx.ShapeType.ellipse, {
      x: card[4] + 0.18,
      y: card[5] + 0.18,
      w: 0.38,
      h: 0.38,
      line: { color: C.orange, transparency: 100 },
      fill: { color: C.orange },
    });
    slide.addText(card[0], {
      x: card[4] + 0.18,
      y: card[5] + 0.28,
      w: 0.38,
      h: 0.1,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 8,
      bold: true,
      color: C.white,
      align: "center",
    });
    slide.addText(card[1], {
      x: card[4] + 0.68,
      y: card[5] + 0.2,
      w: 1.5,
      h: 0.18,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 11,
      bold: true,
      color: C.white,
    });
    slide.addText(card[2], {
      x: card[4] + 0.18,
      y: card[5] + 0.64,
      w: 2.25,
      h: 0.38,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: "D9E5E1",
    });
    addSourceTag(slide, card[3], card[4] + 1.92, card[5] + 0.92, true);
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 0.95,
    y: 4.88,
    w: 7.9,
    h: 0,
    line: { color: "5C7A73", width: 1 },
  });
  slide.addText("结论：这个品类的真正难点不是有没有需求，而是用户对“清洗、耗材、稳定性”的容忍度很低，评价体系对结构细节极其敏感。", {
    x: 0.98,
    y: 4.97,
    w: 7.78,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.white,
  });

  addFooter(slide, "评论线索主要来自 Reddit 公开讨论与品牌 FAQ，适合做痛点归纳，不代表精确占比。", true);
}

function slideCostProfit() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "成本与利润测算", "对应报告结构：成本与利润测算。以下为选品阶段估算，不代表工厂最终报价。");

  addCard(slide, 0.68, 1.58, 4.15, 3.3, C.white, C.line);
  slide.addText("售价 $34.99 的成本拆分", {
    x: 0.95,
    y: 1.88,
    w: 2.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  slide.addChart(pptx.ChartType.doughnut, [{
    name: "Breakdown",
    labels: ["落地成本", "推荐费", "FBA", "PPC", "售后准备金", "剩余利润"],
    values: [11.0, 5.25, 4.6, 4.2, 1.5, 8.44],
  }], {
    x: 0.95,
    y: 2.2,
    w: 2.45,
    h: 2.1,
    showTitle: false,
    showLegend: true,
    legendPos: "b",
    chartColors: [C.green, C.orange, C.navy, C.moss, C.red, "7A9E7E"],
    chartArea: { fill: { color: C.white }, roundedCorners: true },
    showPercent: true,
    dataLabelPosition: "bestFit",
    holeSize: 62,
  });
  slide.addText("净利率约 24%\n但对价格和广告都很敏感。", {
    x: 3.55,
    y: 2.48,
    w: 0.95,
    h: 0.58,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.text,
    align: "center",
  });

  addCard(slide, 5.05, 1.58, 4.24, 3.3, C.white, C.line);
  slide.addText("测算口径", {
    x: 5.32,
    y: 1.88,
    w: 1.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  const metrics = [
    ["预估售价", "$34.99", C.green],
    ["落地总成本", "$11.00", C.text],
    ["Amazon 推荐费", "$5.25", C.text],
    ["FBA 配送费", "$4.60", C.text],
    ["PPC 预算", "$4.20", C.text],
    ["售后准备金", "$1.50", C.text],
    ["单件剩余利润", "$8.44", C.orange],
  ];
  metrics.forEach((m, idx) => {
    const y = 2.18 + idx * 0.34;
    slide.addText(m[0], {
      x: 5.34,
      y,
      w: 1.25,
      h: 0.14,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 10,
      color: C.text,
    });
    slide.addShape(pptx.ShapeType.line, {
      x: 6.45,
      y: y + 0.08,
      w: 1.28,
      h: 0,
      line: { color: C.line, width: 1, dash: "dot" },
    });
    slide.addText(m[1], {
      x: 7.83,
      y: y - 0.01,
      w: 0.9,
      h: 0.16,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 11,
      bold: true,
      color: m[2],
      align: "right",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 5.34,
    y: 4.16,
    w: 3.62,
    h: 0.48,
    rectRadius: 0.08,
    line: { color: C.orange, transparency: 100 },
    fill: { color: "F8EEE2" },
  });
  slide.addText("敏感性提示：如果售价掉到 $29.99，净利率大约会压到 15%-16%。", {
    x: 5.56,
    y: 4.3,
    w: 3.15,
    h: 0.14,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 9,
    bold: true,
    color: C.orange,
  });

  addFooter(slide, "费用依据：Amazon Pricing / FBA Fees 公开页；成本与 PPC 为选品阶段估算。");
}

function slideRiskDiff() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "风险点与差异化方案", "对应报告结构：风险点、差异化方案。");

  addCard(slide, 0.68, 1.55, 4.2, 3.42, C.white, C.line);
  addCard(slide, 5.1, 1.55, 4.2, 3.42, C.white, C.line);
  slide.addText("主要风险点", {
    x: 0.96,
    y: 1.86,
    w: 1.3,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });
  slide.addText("可行差异化方向", {
    x: 5.38,
    y: 1.86,
    w: 1.6,
    h: 0.18,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    bold: true,
    color: C.text,
  });

  [
    ["竞争风险", "基础款不蓝海，低价泛品与品牌基础款都很多。 ", C.orange],
    ["售后风险", "水 + 电 + 泵 + 滤芯组合，故障点高于普通宠物玩具。", C.red],
    ["耗材风险", "滤芯兼容和复购体验会决定长期评价走势。", C.navy],
    ["合规 / 安全风险", "虽低于宠物食品，但安全认证、标签和材质描述仍要谨慎。", C.green],
  ].forEach((entry, idx) => {
    const y = 2.18 + idx * 0.62;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.95,
      y,
      w: 3.65,
      h: 0.46,
      rectRadius: 0.06,
      line: { color: entry[2], transparency: 100 },
      fill: { color: idx % 2 === 0 ? "FBFBF7" : "F6F7F1" },
    });
    slide.addText(entry[0], {
      x: 1.12,
      y: y + 0.12,
      w: 0.95,
      h: 0.14,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 10,
      bold: true,
      color: entry[2],
    });
    slide.addText(entry[1], {
      x: 2.03,
      y: y + 0.11,
      w: 2.25,
      h: 0.16,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 9,
      color: C.text,
    });
  });

  [
    "把“更易清洗”做成最直观的首页表达",
    "让滤芯型号、替换周期和兼容范围说清楚",
    "减少塑料接触面，提升真实卫生感知",
    "稳定静音，不要靠夸张智能卖点抬价",
    "水位可视化 + 赠送清洁刷/滤芯，降低维护门槛",
  ].forEach((text, idx) => {
    const y = 2.18 + idx * 0.52;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 5.38,
      y: y + 0.03,
      w: 0.3,
      h: 0.3,
      line: { color: idx === 1 ? C.orange : C.green, transparency: 100 },
      fill: { color: idx === 1 ? C.orange : C.green },
    });
    slide.addText(`${idx + 1}`, {
      x: 5.38,
      y: y + 0.11,
      w: 0.3,
      h: 0.08,
      margin: 0,
      fontFace: FONT.num,
      fontSize: 7,
      color: C.white,
      bold: true,
      align: "center",
    });
    slide.addText(text, {
      x: 5.78,
      y: y + 0.08,
      w: 3.1,
      h: 0.16,
      margin: 0,
      fontFace: FONT.zh,
      fontSize: 10,
      color: C.text,
    });
  });

  addFooter(slide, "差异化方案仍属于选品层建议，真正能不能做，要再看供应链与开发可行性。");
}

function slideConclusion() {
  const slide = pptx.addSlide();
  addBg(slide, C.dark);
  addDarkDecor(slide);
  addTitle(slide, "最终结论", "对应报告结构：建议做 / 谨慎做 / 不建议做。", { dark: true });

  slide.addText("谨慎做", {
    x: 0.72,
    y: 1.72,
    w: 2.0,
    h: 0.42,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 28,
    bold: true,
    color: C.white,
  });
  slide.addText("它有真实需求，也有足够多的可研究痛点；但竞争已不低，且硬件稳定性、滤芯体验和售后复杂度会直接影响成败。", {
    x: 0.74,
    y: 2.24,
    w: 4.38,
    h: 0.48,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 12,
    color: "E1EBE7",
  });

  addCard(slide, 0.74, 3.0, 4.12, 1.58, "234944", null, false);
  slide.addText("为什么不是“建议做”", {
    x: 1.02,
    y: 3.25,
    w: 1.35,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.white,
  });
  addBulletList(slide, [
    "基础款拥挤，低价带没有太大容错。",
    "售后问题比看上去更重，泵和滤芯都可能把评分拖下来。",
    "如果只能做外观微改，差异化会非常弱。"
  ], 1.02, 3.58, 3.35, 0.72, "E1EBE7", 10);

  addCard(slide, 5.15, 1.7, 1.95, 1.42, "234944", null, false);
  addCard(slide, 7.25, 1.7, 1.95, 1.42, "234944", null, false);
  slide.addText("建议做的前提", {
    x: 5.42,
    y: 1.96,
    w: 1.1,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.moss,
  });
  slide.addText("有稳定工厂\n能控泵和滤芯\n能打中价带", {
    x: 5.42,
    y: 2.26,
    w: 1.1,
    h: 0.54,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.white,
    align: "center",
  });
  slide.addText("不建议做的情况", {
    x: 7.52,
    y: 1.96,
    w: 1.1,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.orange,
  });
  slide.addText("只能打低价\n预算太低\n无法承受售后波动", {
    x: 7.52,
    y: 2.26,
    w: 1.1,
    h: 0.54,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 10,
    color: C.white,
    align: "center",
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 5.18,
    y: 3.56,
    w: 3.98,
    h: 0,
    line: { color: "5C7A73", width: 1 },
  });
  slide.addText("建议后续动作", {
    x: 5.42,
    y: 3.78,
    w: 1.15,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.white,
  });
  addBulletList(slide, [
    "进一步锁定 3-5 个真实竞品 ASIN 做评论拆解。",
    "向供应商验证泵体、滤芯和包装后的重量区间。",
    "把“易清洗 / 滤芯体系 / 低噪音”做成同一套判断框架。"
  ], 5.42, 4.06, 3.28, 0.76, "E1EBE7", 10);

  addFooter(slide, "最终建议：谨慎做。更适合列入重点研究池，而不是零准备直接立项。", true);
}

function slideSources() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "参考来源", "报告内用到的主要公开来源，均整理为可点击链接。数据和价格口径截至 2026-04-21。");

  addCard(slide, 0.68, 1.55, 4.1, 3.55, C.white, C.line);
  addCard(slide, 5.0, 1.55, 4.3, 3.55, C.white, C.line);
  slide.addText("市场与平台口径", {
    x: 0.96,
    y: 1.86,
    w: 1.45,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.text,
  });
  slide.addText("竞品与用户反馈", {
    x: 5.28,
    y: 1.86,
    w: 1.45,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.text,
  });

  SOURCE_LEFT.forEach((entry, idx) => {
    addLink(slide, entry[0], entry[1], 0.96, 2.18 + idx * 0.34, 3.1, C.green, 9, false);
  });
  SOURCE_RIGHT.forEach((entry, idx) => {
    addLink(slide, entry[0], entry[1], 5.28, 2.18 + idx * 0.3, 3.45, C.green, 9, false);
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.96,
    y: 4.58,
    w: 8.1,
    h: 0.34,
    rectRadius: 0.08,
    line: { color: C.line, width: 1 },
    fill: { color: "F9FBF8" },
  });
  slide.addText("说明：成本与 PPC 为选品阶段估算；关键词为公开产品页高频表达归纳；价格和产品信息按 2026-04-21 可见页面整理。", {
    x: 1.18,
    y: 4.69,
    w: 7.65,
    h: 0.12,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 9,
    color: C.muted,
  });

  addFooter(slide, "这页保留在可编辑版中，方便后续你继续补 ASIN、评论截图和自有报价。");
}

function addSourceDetailWide(slide, title, url, x, y, w, maxLen = 112) {
  slide.addText(title, {
    x,
    y,
    w,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 9,
    bold: true,
    color: C.text,
  });
  slide.addText(wrapUrl(url, maxLen), {
    x,
    y: y + 0.14,
    w,
    h: 0.22,
    margin: 0,
    fontFace: FONT.num,
    fontSize: 7,
    color: C.green,
    underline: { color: C.green },
    hyperlink: { url },
    fit: "shrink",
  });
}

function slideSourceLinksMarket() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "参考来源（真实链接 1/2）", "市场与平台口径。以下为报告内引用的真实 URL 明文展示，便于打印或转发时直接查看。");

  addCard(slide, 0.68, 1.55, 8.62, 3.62, C.white, C.line);
  slide.addText("市场与平台口径", {
    x: 0.96,
    y: 1.86,
    w: 1.45,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.text,
  });
  SOURCE_LEFT.forEach((entry, idx) => {
    addSourceDetailWide(slide, entry[0], entry[1], 0.96, 2.16 + idx * 0.36, 7.95, 108);
  });

  addFooter(slide, "真实链接已明文展示，同时保留点击跳转。长链接为保证可读性做了自动换行。");
}

function slideSourceLinksProducts() {
  const slide = pptx.addSlide();
  addBg(slide, C.cream);
  addLightDecor(slide);
  addTitle(slide, "参考来源（真实链接 2/2）", "竞品与用户反馈。以下为报告内引用的真实 URL 明文展示，便于打印或转发时直接查看。");

  addCard(slide, 0.68, 1.55, 8.62, 3.62, C.white, C.line);
  slide.addText("竞品与用户反馈", {
    x: 0.96,
    y: 1.86,
    w: 1.45,
    h: 0.16,
    margin: 0,
    fontFace: FONT.zh,
    fontSize: 11,
    bold: true,
    color: C.text,
  });

  SOURCE_RIGHT.forEach((entry, idx) => {
    addSourceDetailWide(slide, entry[0], entry[1], 0.96, 2.16 + idx * 0.31, 7.95, 108);
  });

  addFooter(slide, "真实链接已明文展示，同时保留点击跳转。长链接为保证可读性做了自动换行。");
}

async function main() {
  slideCover();
  slideSummary();
  slideProductDemand();
  slideKeywords();
  slideCompetitors();
  slidePriceBands();
  slidePainPoints();
  slideCostProfit();
  slideRiskDiff();
  slideConclusion();
  slideSources();
  slideSourceLinksMarket();
  slideSourceLinksProducts();

  await pptx.writeFile({ fileName: OUTPUT });
  console.log(`Generated: ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
