import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const cwd = "C:/Users/wcc03/Documents/New project";
const outputDir = path.join(cwd, "outputs");
const outputPath = path.join(outputDir, "24-html-effects-index.xlsx");
const screenshotDir = path.join(outputDir, "effect-previews");

const rows = [
  ["庆祝/胜利", "victory-pop-sticker", "celebration-effects/victory-pop-sticker.html", "胜利贴纸式文字从中心弹出，搭配奖杯与轻量闪光，表达游戏获胜、精彩操作后的高光庆祝感。", "胜利, 庆祝, 奖杯, 高光, pop, sticker"],
  ["庆祝/胜利", "crown-cannon-burst", "celebration-effects/crown-cannon-burst.html", "皇冠与礼炮式爆发元素形成奖励感，整体以金色、上扬动势表现通关、夺冠、成功达成目标的节目效果。", "皇冠, 礼炮, 胜利, 奖励, 金色, burst"],
  ["庆祝/胜利", "gg-hype-danmaku", "celebration-effects/gg-hype-danmaku.html", "以醒目的 GG! 作为主体，配合轻量 emoji 与半透明辅助文字，表现比赛结束后的夸赞、热场和胜利反馈。", "GG, nice play, 胜利, 热场, emoji, hype"],
  ["悲伤/失落", "broken-heart-drop", "emotion-effects/sad/broken-heart-drop.html", "巨大破碎爱心伴随泪滴和沉重下坠感，表达失败、心碎、委屈和带一点自嘲的失落氛围。", "破碎爱心, 悲伤, 失落, 泪滴, ouch, fail"],
  ["悲伤/失落", "rainy-sad-cloud", "emotion-effects/sad/rainy-sad-cloud.html", "灰蓝色乌云缓慢漂浮并落下稀疏雨滴，云朵表情低落，营造失败后的沮丧、低气压和可怜感。", "乌云, 下雨, 悲伤, 沮丧, 低气压, sad"],
  ["悲伤/失落", "falling-nooo-text", "emotion-effects/sad/falling-nooo-text.html", "NOOO! 文字以坠落和晃动表现崩溃瞬间，搭配哭脸 emoji，适合失误、失败或被反杀时触发。", "NOOO, 崩溃, 失败, 哭脸, 下坠, dramatic"],
  ["尴尬/无语", "sweat-gloom-lines", "emotion-effects/awkward/sweat-gloom-lines.html", "阴郁竖线与一滴大汗组成冷场符号，表达压力山大、语塞、尴尬和无语的直播停顿感。", "汗滴, 阴郁线, 尴尬, 无语, 冷场, awkward"],
  ["尴尬/无语", "awkward-sweat-sticker", "emotion-effects/awkward/awkward-sweat-sticker.html", "AWKWARD 文字贴纸搭配右上角汗滴和省略号，适合失误、冷场或话题突然卡住的场景。", "AWKWARD, 汗滴, 省略号, 尴尬, 语塞, sticker"],
  ["尴尬/无语", "crow-ellipsis-flyby", "emotion-effects/awkward/crow-ellipsis-flyby.html", "乌鸦扑翼横穿画面并拖出粗描边省略号，复刻“冷场飞过”的经典尴尬氛围。", "乌鸦, 飞过, 省略号, 冷场, 尴尬, flyby"],
  ["得意/搞笑", "hahaha-mouth-sticker", "emotion-effects/funny/hahaha-mouth-sticker.html", "HAHAHA 字母弹跳，辅以开口大笑造型和笑哭 emoji，表达爆笑、起哄和喜剧化反馈。", "HAHAHA, 大笑, 搞笑, 开口, 笑哭, comedy"],
  ["得意/搞笑", "smug-sunglasses-pop", "emotion-effects/funny/smug-sunglasses-pop.html", "墨镜表情居中弹出并显示 too easy 标签，表达主播操作成功后的得意、嘚瑟和装酷。", "墨镜, 得意, too easy, 嘚瑟, pop, smug"],
  ["得意/搞笑", "ohhh-mini-danmaku", "emotion-effects/funny/ohhh-mini-danmaku.html", "中心 LOL! 文字贴纸弹出，并以轻量横向欢呼弹幕表现观众起哄、看热闹和搞笑反应。", "LOL, OHHHH, HAHA, 弹幕, 起哄, funny"],
  ["惊讶/震惊", "omg-shock-pop", "emotion-effects/surprised/omg-shock-pop.html", "OMG! 文字从中心弹出，背后搭配尖刺爆炸贴纸和跳动感叹号，强调突然反转和不可置信。", "OMG, 震惊, 惊讶, 感叹号, 爆炸贴纸, shock"],
  ["惊讶/震惊", "no-way-impact", "emotion-effects/surprised/no-way-impact.html", "NO WAY! 以撞击式入场出现，外圈放射线轻微呼吸，适合表达离谱操作、极限翻盘和强冲击感。", "NO WAY, 离谱, 冲击, 放射线, 翻盘, impact"],
  ["惊讶/震惊", "shock-emoji-bounce", "emotion-effects/surprised/shock-emoji-bounce.html", "巨大震惊 emoji 作为主体，配合小型感叹号和问号浮动，画面简单但情绪直接。", "震惊脸, 惊讶, 突发, 高能, emoji, bounce"],
  ["愤怒/破防", "rage-vein-pop", "emotion-effects/angry/rage-vein-pop.html", "红色暴起青筋符号快速抖动，下方 RAGE! 标签跟随脉冲，表达上头、急眼和破防边缘。", "RAGE, 青筋, 愤怒, 上头, 红色脉冲, anger"],
  ["愤怒/破防", "broken-defense-stamp", "emotion-effects/angry/broken-defense-stamp.html", "TILTED! 以印章式重击落下，文字中间带裂纹，右上角火焰跳动，适合心态爆炸时触发。", "TILTED, 破防, 火焰, 裂纹, 重击, rage"],
  ["愤怒/破防", "red-alert-pulse", "emotion-effects/angry/red-alert-pulse.html", "巨大红色感叹号配合双层警报脉冲环和 RAGE UP 小字，形成简洁的危险提示感。", "RAGE UP, 感叹号, 警报, 怒气, 红色, pulse"],
  ["温馨/治愈", "soft-heart-pulse", "emotion-effects/healing/soft-heart-pulse.html", "柔和粉色爱心缓慢心跳，周围低透明光晕呼吸，下方 WARM UP 表达感谢、安慰和温柔互动。", "WARM UP, 爱心, 治愈, 温馨, 心跳, glow"],
  ["温馨/治愈", "good-vibes-glow", "emotion-effects/healing/good-vibes-glow.html", "YOU GOT THIS 文字在柔和黄绿光晕中轻微呼吸，两侧少量星光闪烁，表达鼓励和正向能量。", "YOU GOT THIS, 鼓励, 正能量, 星光, 柔光, healing"],
  ["温馨/治愈", "tiny-sun-hug", "emotion-effects/healing/tiny-sun-hug.html", "太阳 emoji 轻轻漂浮，搭配小爱心和 HUG 文字，营造温暖、可爱、安抚情绪的直播氛围。", "HUG, 太阳, 温暖, 安慰, 爱心, cute"],
  ["疑惑/懵逼", "what-question-bounce", "emotion-effects/confused/what-question-bounce.html", "WHAT? 文字贴纸左右摇摆，周围问号错位弹跳，表达没看懂、突然懵住和对局离谱。", "WHAT, 问号, 疑惑, 懵逼, 没看懂, confused"],
  ["疑惑/懵逼", "loading-brain-freeze", "emotion-effects/confused/loading-brain-freeze.html", "晕眩 emoji 停在中心缓慢晃动，上方 LOADING... 和下方加载点依次跳动，表现大脑宕机。", "LOADING, 加载, 懵, 宕机, 晕, brain freeze"],
  ["疑惑/懵逼", "question-mark-rain", "emotion-effects/confused/question-mark-rain.html", "巨大问号居中轻摇，五个不同大小的小问号从周围错落下落，形成轻量问号雨。", "问号, 问号雨, 疑惑, 懵逼, 不理解, rain"],
];

const workbook = Workbook.create();
const sheet = workbook.worksheets.add("HTML Effects");

await fs.mkdir(screenshotDir, { recursive: true });

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[ch]));
}

const previewStyles = {
  "victory-pop-sticker": { label: "WIN!", sub: "TROPHY", symbol: "★", a: "#FFD84D", b: "#2CD7FF", c: "#29305E" },
  "crown-cannon-burst": { label: "CROWN", sub: "BURST", symbol: "♛", a: "#FFD15C", b: "#FF5F75", c: "#32204E" },
  "gg-hype-danmaku": { label: "GG!", sub: "NICE PLAY", symbol: "✦", a: "#FFF26A", b: "#00D9FF", c: "#1D2A63" },
  "broken-heart-drop": { label: "OUCH", sub: "BROKEN", symbol: "♥", a: "#FF5A82", b: "#69C9FF", c: "#351D4F" },
  "rainy-sad-cloud": { label: "SAD", sub: "RAIN", symbol: "☁", a: "#8FA7C8", b: "#54B9FF", c: "#23304D" },
  "falling-nooo-text": { label: "NOOO!", sub: "FALL", symbol: "!", a: "#BFD9FF", b: "#6E8FD8", c: "#253055" },
  "sweat-gloom-lines": { label: "SWEAT", sub: "GLOOM", symbol: "▮", a: "#6ED1FF", b: "#1F2A38", c: "#14233A" },
  "awkward-sweat-sticker": { label: "AWKWARD", sub: "...", symbol: "◖", a: "#EAF4FF", b: "#62CFFF", c: "#22304A" },
  "crow-ellipsis-flyby": { label: "...", sub: "CROW", symbol: "➤", a: "#F2F6FF", b: "#111827", c: "#0B101B" },
  "hahaha-mouth-sticker": { label: "HAHAHA", sub: "LOL", symbol: "◠", a: "#FFE66D", b: "#FF6EA8", c: "#3B2455" },
  "smug-sunglasses-pop": { label: "TOO EASY", sub: "SMUG", symbol: "◆", a: "#FFF06A", b: "#111827", c: "#274260" },
  "ohhh-mini-danmaku": { label: "LOL!", sub: "OHHHH", symbol: "✧", a: "#FFFFFF", b: "#43D6FF", c: "#27345B" },
  "omg-shock-pop": { label: "OMG!", sub: "SHOCK", symbol: "!", a: "#FFF06B", b: "#FF3E7B", c: "#281C58" },
  "no-way-impact": { label: "NO WAY!", sub: "IMPACT", symbol: "※", a: "#F9FBFF", b: "#14D6FF", c: "#111C3A" },
  "shock-emoji-bounce": { label: "SHOCK", sub: "BOUNCE", symbol: "!", a: "#FFE66F", b: "#8DEBFF", c: "#1F2B60" },
  "rage-vein-pop": { label: "RAGE!", sub: "VEIN", symbol: "╋", a: "#FF273D", b: "#FF703E", c: "#5D0710" },
  "broken-defense-stamp": { label: "TILTED!", sub: "CRACK", symbol: "🔥", a: "#FFF0E8", b: "#FF3A24", c: "#731017" },
  "red-alert-pulse": { label: "RAGE UP", sub: "ALERT", symbol: "!", a: "#FF3345", b: "#FFF2DF", c: "#861018" },
  "soft-heart-pulse": { label: "WARM UP", sub: "HEART", symbol: "♥", a: "#FFF4FB", b: "#FF8FC1", c: "#8B426A" },
  "good-vibes-glow": { label: "YOU GOT THIS", sub: "GOOD VIBES", symbol: "✦", a: "#FFFDF4", b: "#9BE7D2", c: "#4B8F80" },
  "tiny-sun-hug": { label: "HUG", sub: "SUN", symbol: "☀", a: "#FFF7D3", b: "#FFC85A", c: "#9A6329" },
  "what-question-bounce": { label: "WHAT?", sub: "CONFUSED", symbol: "?", a: "#F8FBFF", b: "#7FD9FF", c: "#243451" },
  "loading-brain-freeze": { label: "LOADING...", sub: "FREEZE", symbol: "○", a: "#F7FBFF", b: "#7FD9FF", c: "#304464" },
  "question-mark-rain": { label: "?", sub: "QUESTION RAIN", symbol: "?", a: "#FFF8BC", b: "#73D8FF", c: "#223350" },
};

function previewSvg(name) {
  const s = previewStyles[name] ?? { label: name, sub: "", symbol: "✦", a: "#FFFFFF", b: "#80D7FF", c: "#26334F" };
  const labelSize = s.label.length > 11 ? 27 : s.label.length > 7 ? 38 : 54;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
    <defs>
      <radialGradient id="bg" cx="50%" cy="45%" r="70%">
        <stop offset="0" stop-color="${s.c}" stop-opacity=".95"/>
        <stop offset="1" stop-color="#07090f"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="5" dy="7" stdDeviation="0" flood-color="${s.b}" flood-opacity=".82"/>
        <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="${s.a}" flood-opacity=".35"/>
      </filter>
    </defs>
    <rect width="320" height="220" rx="18" fill="url(#bg)"/>
    <circle cx="160" cy="110" r="76" fill="${s.b}" opacity=".12"/>
    <text x="46" y="72" font-family="Arial Black, Impact, sans-serif" font-size="44" fill="${s.b}" opacity=".9">${escapeXml(s.symbol)}</text>
    <text x="273" y="166" font-family="Arial Black, Impact, sans-serif" font-size="38" fill="${s.b}" opacity=".72" text-anchor="middle">${escapeXml(s.symbol)}</text>
    <text x="160" y="116" text-anchor="middle" dominant-baseline="middle" font-family="Arial Black, Impact, sans-serif" font-size="${labelSize}" font-weight="900" fill="${s.a}" stroke="${s.c}" stroke-width="7" paint-order="stroke fill" filter="url(#shadow)">${escapeXml(s.label)}</text>
    <text x="160" y="166" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="18" font-weight="900" fill="${s.b}" letter-spacing="1.2">${escapeXml(s.sub)}</text>
  </svg>`;
}

const previewDataUrls = [];
for (const row of rows) {
  const [category, name, htmlPath] = row;
  const svg = previewSvg(name);
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  const pngPath = path.join(screenshotDir, `${category.replace(/[\/\\]/g, "-")}-${name}.png`);
  await fs.writeFile(pngPath, png);
  previewDataUrls.push(`data:image/png;base64,${png.toString("base64")}`);
}

const header = ["情绪分类", "特效名称", "HTML 文件", "描述", "关键词", "示意图"];
sheet.getRange("A1:F1").values = [header];
sheet.getRange(`A2:F${rows.length + 1}`).values = rows.map((row) => [...row, ""]);

sheet.getRange("A1:F1").format = {
  font: { bold: true, color: "#FFFFFF" },
  fill: { color: "#23436B" },
  horizontalAlignment: "center",
  verticalAlignment: "middle",
};

sheet.getRange(`A2:F${rows.length + 1}`).format = {
  verticalAlignment: "top",
  wrapText: true,
};

sheet.getRange("A:A").columnWidthPx = 120;
sheet.getRange("B:B").columnWidthPx = 190;
sheet.getRange("C:C").columnWidthPx = 360;
sheet.getRange("D:D").columnWidthPx = 520;
sheet.getRange("E:E").columnWidthPx = 280;
sheet.getRange("F:F").columnWidthPx = 176;
sheet.getRange("1:1").rowHeightPx = 34;

for (let r = 2; r <= rows.length + 1; r++) {
  sheet.getRange(`A${r}:F${r}`).rowHeightPx = 126;
  if (r % 2 === 0) {
    sheet.getRange(`A${r}:F${r}`).format = { fill: { color: "#F6F9FC" }, verticalAlignment: "top", wrapText: true };
  }
  sheet.images.add({
    dataUrl: previewDataUrls[r - 2],
    anchor: {
      from: { row: r - 1, col: 5, rowOffsetPx: 10, colOffsetPx: 10 },
      extent: { widthPx: 150, heightPx: 106 },
    },
  });
}

const used = sheet.getRange(`A1:F${rows.length + 1}`);
used.border = {
  top: { style: "thin", color: "#D7DEE8" },
  bottom: { style: "thin", color: "#D7DEE8" },
  left: { style: "thin", color: "#D7DEE8" },
  right: { style: "thin", color: "#D7DEE8" },
  insideHorizontal: { style: "thin", color: "#D7DEE8" },
  insideVertical: { style: "thin", color: "#D7DEE8" },
};

await fs.mkdir(outputDir, { recursive: true });
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
