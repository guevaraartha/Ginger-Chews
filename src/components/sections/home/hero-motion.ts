import type { CSSProperties } from "react";

/**
 * Hero load sequence in plain CSS (spec §6.3 "Hero load", adapted to the photo hero of §8).
 *
 * Why CSS and not motion: the hero is above the fold. CSS keyframes start on the first paint,
 * before hydration, so the h1 and the photo never wait for JavaScript, and the page still
 * animates without JS. Scroll-linked transforms (HeroScene) live on separate wrapper elements,
 * so the two never fight over `transform`.
 *
 * The photo (LCP) never animates opacity: `jgc-kenburns` is transform only.
 * Reduced motion: no animation at all (final state).
 */
export const heroMotionCss = `
@keyframes jgc-rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes jgc-fade-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes jgc-fade{from{opacity:0}to{opacity:1}}
@keyframes jgc-kenburns{from{transform:scale(1.04)}to{transform:none}}
.jgc-rise{animation:jgc-rise .7s cubic-bezier(.22,1,.36,1) var(--d,0s) both}
.jgc-fade-up{animation:jgc-fade-up .6s cubic-bezier(.22,1,.36,1) var(--d,0s) both}
.jgc-fade{animation:jgc-fade .6s cubic-bezier(.22,1,.36,1) var(--d,0s) both}
.jgc-kenburns{animation:jgc-kenburns 1.8s cubic-bezier(.22,1,.36,1) both}
@media (prefers-reduced-motion:reduce){
.jgc-rise,.jgc-fade-up,.jgc-fade,.jgc-kenburns{animation:none}
}
`;

/** `style={delay(0.45)}` → sets the `--d` animation delay used by the classes above. */
export function delay(seconds: number): CSSProperties {
  return { "--d": `${Math.round(seconds * 1000)}ms` } as CSSProperties;
}
