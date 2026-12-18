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
 * 多股液团从不同方向生长、漂移并合并，旧界面在焦散光场中退后。
 * 主路径使用软边径向遮罩，避免多边形波前产生齿轮状边缘。
 */
export const liquidSurfaceTransitionCss = `
html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-image-pair(root) {
  background-color: color-mix(
    in srgb,
    var(--star-bg, Canvas) 78%,
    transparent
  );
  background-image:
    radial-gradient(
      ellipse 46% 38% at 12% 20%,
      color-mix(
        in srgb,
        var(--star-glass-scene-1, var(--star-primary)) 54%,
        transparent
      ),
      transparent 68%
    ),
    radial-gradient(
      ellipse 44% 42% at 86% 78%,
      color-mix(
        in srgb,
        var(--star-glass-scene-3, var(--star-info)) 46%,
        transparent
      ),
      transparent 72%
    ),
    repeating-radial-gradient(
      ellipse at 54% 44%,
      color-mix(in srgb, var(--star-primary) 18%, transparent) 0 1px,
      transparent 1px 18px
    ),
    linear-gradient(
      105deg,
      transparent 10%,
      color-mix(in srgb, var(--star-primary) 26%, transparent) 42%,
      color-mix(in srgb, var(--star-info) 18%, transparent) 58%,
      transparent 88%
    );
  background-size: 130% 130%, 124% 124%, 62% 62%, 100% 150%;
  background-position: -16% 100%, 116% -16%, 52% 50%, 100% 100%;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-old(root) {
  z-index: 1;
  will-change: opacity;
  animation: star-surface-liquid-old
    var(--star-surface-transition-duration, 680ms)
    var(--star-surface-transition-easing, cubic-bezier(0.35, 0, 0.2, 1)) both;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-new(root) {
  z-index: 2;
  will-change: mask-position, mask-size, opacity;
  animation: star-surface-liquid-new
    var(--star-surface-transition-duration, 680ms)
    var(--star-surface-transition-easing, cubic-bezier(0.35, 0, 0.2, 1)) both;
}

@keyframes star-surface-liquid-old {
  0%,
  24% {
    opacity: 1;
  }
  100% {
    opacity: 0.14;
  }
}

@keyframes star-surface-liquid-new {
  0% {
    clip-path: polygon(0% 0%, -28% 0%, -28% 20%, -28% 40%, -28% 60%, -28% 80%, -28% 100%, 0% 100%);
  }
  18% {
    clip-path: polygon(0% 0%, 17% 0%, 13.5% 20%, 3% 40%, 12.4% 60%, 14.9% 80%, 3.4% 100%, 0% 100%);
  }
  42% {
    clip-path: polygon(0% 0%, 56.8% 0%, 43.1% 20%, 37.6% 40%, 56% 60%, 45.8% 80%, 36.1% 100%, 0% 100%);
  }
  70% {
    clip-path: polygon(0% 0%, 88.9% 0%, 75.4% 20%, 80.7% 40%, 89.7% 60%, 76.7% 80%, 78.8% 100%, 0% 100%);
  }
  100% {
    clip-path: polygon(0% 0%, 130% 0%, 130% 20%, 130% 40%, 130% 60%, 130% 80%, 130% 100%, 0% 100%);
  }
}

@supports (clip-path: shape(from 0% 0%, line to 100% 0%, close)) {
  html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-new(root) {
    animation-name: star-surface-liquid-new-shape;
  }

  @keyframes star-surface-liquid-new-shape {
    0% {
      clip-path: shape(
        from 0% 0%,
        line to -28% 0%,
        curve to -24% 20% with -34% 7% / -16% 13%,
        curve to -27% 40% with -22% 27% / -35% 33%,
        curve to -21% 60% with -18% 47% / -25% 53%,
        curve to -25% 80% with -20% 67% / -32% 73%,
        curve to -18% 100% with -17% 87% / -23% 93%,
        line to 0% 100%,
        close
      );
    }
    18% {
      clip-path: shape(
        from 0% 0%,
        line to 17% 0%,
        curve to 12% 20% with 21% 7% / 7% 13%,
        curve to 16% 40% with 15% 27% / 20% 33%,
        curve to 9% 60% with 12% 47% / 6% 53%,
        curve to 15% 80% with 13% 67% / 18% 73%,
        curve to 7% 100% with 10% 87% / 4% 93%,
        line to 0% 100%,
        close
      );
    }
    42% {
      clip-path: shape(
        from 0% 0%,
        line to 57% 0%,
        curve to 48% 20% with 64% 7% / 42% 13%,
        curve to 55% 40% with 54% 27% / 61% 33%,
        curve to 45% 60% with 49% 47% / 40% 53%,
        curve to 54% 80% with 50% 67% / 60% 73%,
        curve to 43% 100% with 47% 87% / 39% 93%,
        line to 0% 100%,
        close
      );
    }
    70% {
      clip-path: shape(
        from 0% 0%,
        line to 89% 0%,
        curve to 81% 20% with 96% 7% / 76% 13%,
        curve to 88% 40% with 85% 27% / 94% 33%,
        curve to 79% 60% with 83% 47% / 75% 53%,
        curve to 87% 80% with 84% 67% / 92% 73%,
        curve to 78% 100% with 82% 87% / 74% 93%,
        line to 0% 100%,
        close
      );
    }
    100% {
      clip-path: shape(
        from 0% 0%,
        line to 130% 0%,
        curve to 130% 20% with 130% 7% / 130% 13%,
        curve to 130% 40% with 130% 27% / 130% 33%,
        curve to 130% 60% with 130% 47% / 130% 53%,
        curve to 130% 80% with 130% 67% / 130% 73%,
        curve to 130% 100% with 130% 87% / 130% 93%,
        line to 0% 100%,
        close
      );
    }
  }
}

@supports (mask-image: radial-gradient(circle, rgb(var(--star-shade-rgb)), transparent)) {
  html[data-star-surface-transition="replace"][data-star-surface-effect="liquid"]::view-transition-new(root) {
    animation-name: star-surface-liquid-new-fluid;
  }

  @keyframes star-surface-liquid-new-fluid {
    0% {
      opacity: 0.28;
      mask-image:
        radial-gradient(
          ellipse 54% 42% at 22% 72%,
          rgb(var(--star-shade-rgb)) 0 32%,
          transparent 68%
        ),
        radial-gradient(
          ellipse 48% 46% at 80% 26%,
          rgb(var(--star-shade-rgb)) 0 28%,
          transparent 66%
        ),
        radial-gradient(
          ellipse 40% 58% at 48% 52%,
          rgb(var(--star-shade-rgb)) 0 24%,
          transparent 64%
        );
      mask-size: 0% 0%, 0% 0%, 0% 0%;
      mask-position: 22% 72%, 80% 26%, 48% 52%;
      mask-repeat: no-repeat;
    }
    18% {
      opacity: 0.44;
      mask-size: 42% 38%, 30% 34%, 18% 28%;
      mask-position: 20% 68%, 84% 32%, 50% 48%;
    }
    38% {
      opacity: 0.64;
      mask-size: 82% 72%, 68% 66%, 46% 64%;
      mask-position: 16% 62%, 82% 38%, 50% 54%;
    }
    60% {
      opacity: 0.86;
      mask-size: 126% 112%, 108% 104%, 88% 106%;
      mask-position: 12% 52%, 86% 46%, 52% 50%;
    }
    78% {
      opacity: 0.97;
      mask-size: 164% 148%, 150% 142%, 132% 146%;
      mask-position: 8% 44%, 92% 54%, 50% 48%;
    }
    90% {
      opacity: 1;
      mask-image: linear-gradient(rgb(var(--star-shade-rgb)), rgb(var(--star-shade-rgb)));
      mask-size: 100% 100%;
      mask-position: 0 0;
    }
    100% {
      opacity: 1;
      mask-image: linear-gradient(rgb(var(--star-shade-rgb)), rgb(var(--star-shade-rgb)));
      mask-size: 100% 100%;
      mask-position: 0 0;
    }
  }
}
`;
