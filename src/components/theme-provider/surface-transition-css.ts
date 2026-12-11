/**
 * 内置材质共享的私有转场 CSS。
 * 这些规则仍属于材质包层，由包通过 `transition.css` 显式引用；核心只输出
 * 稳定钩子与时长变量，不登记效果名称。
 */

/** 从上向下展开新材质，供纸张与自然类材质复用。 */
export const revealSurfaceTransitionCss = `
html[data-star-surface-transition="replace"][data-star-surface-effect="reveal"]::view-transition-old(root) {
  animation: none;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="reveal"]::view-transition-new(root) {
  animation: star-surface-reveal
    var(--star-surface-transition-duration, 320ms)
    var(--star-surface-transition-easing, var(--star-ease-standard)) both;
}

@keyframes star-surface-reveal {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0);
  }
}
`;

/**
 * 波状液面前沿从左侧扫过，旧 UI 在被覆盖的过程中轻微失焦。
 * 多边形顶点数量固定，浏览器才能在各关键帧之间连续插值。
 */
export const liquidSurfaceTransitionCss = `
html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-old(root) {
  z-index: 1;
  animation: star-surface-liquid-old
    var(--star-surface-transition-duration, 760ms)
    var(--star-surface-transition-easing, cubic-bezier(0.35, 0, 0.2, 1)) both;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-new(root) {
  z-index: 2;
  animation: star-surface-liquid-new
    var(--star-surface-transition-duration, 760ms)
    var(--star-surface-transition-easing, cubic-bezier(0.35, 0, 0.2, 1)) both;
}

@keyframes star-surface-liquid-old {
  0%,
  58% {
    opacity: 1;
    filter: blur(0) saturate(1);
    transform: scale(1);
  }
  100% {
    opacity: 0;
    filter: blur(7px) saturate(1.25);
    transform: scale(1.018);
  }
}

@keyframes star-surface-liquid-new {
  0% {
    clip-path: polygon(0% 0%, -28% 0%, -28% 10%, -28% 20%, -28% 30%, -28% 40%, -28% 50%, -28% 60%, -28% 70%, -28% 80%, -28% 90%, -28% 100%, 0% 100%);
    filter: blur(5px) saturate(1.32) brightness(1.08);
  }
  18% {
    clip-path: polygon(0% 0%, 14% 0%, 17% 10%, 13.5% 20%, 6.8% 30%, 3% 40%, 5.7% 50%, 12.4% 60%, 16.8% 70%, 14.9% 80%, 8.5% 90%, 3.4% 100%, 0% 100%);
    filter: blur(4px) saturate(1.3) brightness(1.07);
  }
  42% {
    clip-path: polygon(0% 0%, 56.8% 0%, 53.4% 10%, 43.1% 20%, 35.5% 30%, 37.6% 40%, 47.6% 50%, 56% 60%, 55.2% 70%, 45.8% 80%, 36.6% 90%, 36.1% 100%, 0% 100%);
    filter: blur(2.5px) saturate(1.22) brightness(1.05);
  }
  70% {
    clip-path: polygon(0% 0%, 88.9% 0%, 82.3% 10%, 75.4% 20%, 74.6% 30%, 80.7% 40%, 88% 50%, 89.7% 60%, 84.3% 70%, 76.7% 80%, 74.1% 90%, 78.8% 100%, 0% 100%);
    filter: blur(1px) saturate(1.12) brightness(1.02);
  }
  100% {
    clip-path: polygon(0% 0%, 130% 0%, 130% 10%, 130% 20%, 130% 30%, 130% 40%, 130% 50%, 130% 60%, 130% 70%, 130% 80%, 130% 90%, 130% 100%, 0% 100%);
    filter: blur(0) saturate(1) brightness(1);
  }
}
`;
