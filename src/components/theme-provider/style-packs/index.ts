export { plainStylePack } from "./plain";
export { sketchStylePack } from "./sketch";
export { techStylePack } from "./tech";
export { pixelStylePack } from "./pixel";
export { brutalStylePack } from "./brutal";
export { neumorphicStylePack } from "./neumorphic";
export { organicStylePack } from "./organic";
export { vintageStylePack } from "./vintage";
export { geometricStylePack } from "./geometric";
export { comicStylePack } from "./comic";
export { celStylePack } from "./cel";
export { clayStylePack } from "./clay";
export { notionStylePack } from "./notion";
export { liquidGlassStylePack } from "./liquid-glass";
export { macosStylePack } from "./macos";

import { brutalStylePack } from "./brutal";
import { celStylePack } from "./cel";
import { clayStylePack } from "./clay";
import { comicStylePack } from "./comic";
import { geometricStylePack } from "./geometric";
import { liquidGlassStylePack } from "./liquid-glass";
import { macosStylePack } from "./macos";
import { neumorphicStylePack } from "./neumorphic";
import { notionStylePack } from "./notion";
import { organicStylePack } from "./organic";
import { pixelStylePack } from "./pixel";
import { plainStylePack } from "./plain";
import { sketchStylePack } from "./sketch";
import { techStylePack } from "./tech";
import { vintageStylePack } from "./vintage";
import type { StarStylePack } from "../style-pack";

/** 内置样式包；预览站与 StylePackProvider 默认全部挂载 */
export const BUILTIN_STYLE_PACKS: StarStylePack[] = [
  plainStylePack,
  sketchStylePack,
  techStylePack,
  pixelStylePack,
  brutalStylePack,
  neumorphicStylePack,
  organicStylePack,
  vintageStylePack,
  geometricStylePack,
  comicStylePack,
  celStylePack,
  clayStylePack,
  notionStylePack,
  liquidGlassStylePack,
  macosStylePack,
];
