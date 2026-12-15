/**
 * 分享相关 demo 的确定性占位素材。
 * 用固定公式画 SVG data URL，不依赖远程图片，也不引入额外依赖。
 */
import type { Language } from "../../i18n";

/** 21×21 的二维码占位图（含三个定位角与 2 模块静区） */
export function qrArt(): string {
  const size = 21;
  const quiet = 2;
  const view = size + quiet * 2;
  const modules: string[] = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const inFinder = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
      if (inFinder) continue;
      // 定位角外留一圈空白，避免数据模块紧贴定位图案
      const nearFinder =
        (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
      if (nearFinder) continue;
      if ((x * 3 + y * 5) % 7 < 3) {
        modules.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
      }
    }
  }

  const finders = [
    [0, 0],
    [size - 7, 0],
    [0, size - 7],
  ]
    .map(
      ([x, y]) =>
        `<rect x="${x}" y="${y}" width="7" height="7"/>` +
        `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/>` +
        `<rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`,
    )
    .join("");

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${view} ${view}" shape-rendering="crispEdges">` +
    `<rect width="${view}" height="${view}" fill="#fff"/>` +
    `<g fill="#141817" transform="translate(${quiet} ${quiet})">${finders}${modules.join("")}</g></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * 4:5 海报占位图
 * @param lang 语言，决定图内副标题文案；默认中文
 */
export function posterArt(lang: Language = "zh"): string {
  const subtitle = lang === "en" ? "Share poster · 4:5" : "分享海报 · 4:5";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#20343a"/><stop offset="1" stop-color="#0f1a1d"/>` +
    `</linearGradient></defs>` +
    `<rect width="800" height="1000" fill="url(#bg)"/>` +
    `<circle cx="640" cy="220" r="180" fill="#00857c" opacity="0.55"/>` +
    `<circle cx="180" cy="780" r="220" fill="#0b7aab" opacity="0.35"/>` +
    `<rect x="80" y="120" width="120" height="6" rx="3" fill="#3ae8d8"/>` +
    `<text x="80" y="260" fill="#f4f8f7" font-family="Inter, sans-serif" font-size="56" font-weight="700">StarUI</text>` +
    `<text x="80" y="320" fill="#b9c6c2" font-family="Inter, sans-serif" font-size="28">${subtitle}</text>` +
    `<text x="80" y="900" fill="#8ba09a" font-family="Inter, sans-serif" font-size="22">example.com</text>` +
    `</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
