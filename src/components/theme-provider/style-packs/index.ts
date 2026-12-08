export { plainStylePack } from "./plain";
export { sketchStylePack } from "./sketch";
export { techStylePack } from "./tech";
export { pixelStylePack } from "./pixel";
export { brutalStylePack } from "./brutal";
export { neumorphicStylePack } from "./neumorphic";
export { organicStylePack } from "./organic";

import { brutalStylePack } from "./brutal";
import { neumorphicStylePack } from "./neumorphic";
import { organicStylePack } from "./organic";
import { pixelStylePack } from "./pixel";
import { plainStylePack } from "./plain";
import { sketchStylePack } from "./sketch";
import { techStylePack } from "./tech";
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
];
