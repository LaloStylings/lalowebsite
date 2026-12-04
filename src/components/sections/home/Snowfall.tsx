"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  /** Radius in CSS px (1 to 2.5, so 2 to 5 px across). */
  r: number;
  alpha: number;
  /** Time to cross the hero, 6 to 14 s (in ms); the speed follows the hero height. */
  duration: number;
  /** Horizontal sway: amplitude (px), angular speed and phase. */
  sway: number;
  swaySpeed: number;
  phase: number;
  soft: boolean;
};

const MAX_DPR = 2;

/** Cream from the design token, as "r g b" for rgba(); falls back to the token's value. */
function creamRgb(): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--color-cream").trim() || "#faf7f2";
  const hex = value.replace("#", "");
  if (hex.length !== 6) return "250 247 242";
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");
}

/** Soft dot sprite (radial fade), drawn once and scaled for every flake. */
function makeSprite(rgb: string, soft: boolean): HTMLCanvasElement {
  const size = 32;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgb(${rgb} / 1)`);
  gradient.addColorStop(soft ? 0.15 : 0.55, `rgb(${rgb} / ${soft ? 0.7 : 1})`);
  gradient.addColorStop(1, `rgb(${rgb} / 0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Light snowfall on one canvas: about 60 small cream dots on desktop and 25 on mobile, falling
 * slowly with a gentle sway; some are softer (out of focus) for depth. The loop pauses while the
 * hero is off screen or the tab is hidden. Decorative: hidden from assistive tech, no pointer events.
 */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const rgb = creamRgb();
    const sprites = { sharp: makeSprite(rgb, false), soft: makeSprite(rgb, true) };
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const newFlake = (randomY: boolean): Flake => {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: 1 + Math.random() * 1.5,
        alpha: 0.3 + Math.random() * 0.5,
        duration: (6 + Math.random() * 8) * 1000,
        sway: 8 + Math.random() * 16,
        swaySpeed: (0.4 + Math.random() * 0.6) / 1000,
        phase: Math.random() * Math.PI * 2,
        soft: Math.random() < 0.35,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 25 : 60;
      flakes = Array.from({ length: count }, (_, i) => flakes[i] ?? newFlake(true));
    };

    const draw = (time: number) => {
      const dt = last ? Math.min(time - last, 50) : 16;
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += ((height + 20) / flake.duration) * dt;
        flake.phase += flake.swaySpeed * dt;
        if (flake.y > height + 10) flakes[i] = newFlake(false);
        const x = flake.x + Math.sin(flake.phase) * flake.sway;
        // Soft flakes are drawn larger and fainter, like dots out of focus.
        const size = flake.r * (flake.soft ? 4 : 2.6);
        ctx.globalAlpha = flake.soft ? flake.alpha * 0.7 : flake.alpha;
        ctx.drawImage(flake.soft ? sprites.soft : sprites.sharp, x - size / 2, flake.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame || !onScreen || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
