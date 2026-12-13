"use client";

import { useEffect, useRef } from "react";
import type { LiquidGlass, GlassConfig } from "@ybouane/liquidglass";
import { useSystem } from "../../context/system-context";
import { useContent } from "../../context/content-context";

type Material = "dock" | "spotlight" | "toolbar";

const materials: Record<Material, Partial<GlassConfig>> = {
  dock: { blurAmount: 0.08, refraction: 0.48, cornerRadius: 26, zRadius: 14 },
  spotlight: {
    blurAmount: 0.32,
    refraction: 0.2,
    cornerRadius: 28,
    zRadius: 10,
  },
  toolbar: { blurAmount: 0.2, refraction: 0.16, cornerRadius: 14, zRadius: 7 },
};

const release = (instance: LiquidGlass) => {
  const context = instance.renderer?.gl;
  instance.destroy();
  context?.getExtension("WEBGL_lose_context")?.loseContext();
};

/** Decorative optics only. Native backdrop-filter continues to blur live windows.
 * Sampling a local wallpaper canvas avoids rasterizing the whole React desktop.
 * Only the Dock, Spotlight, and focused toolbar mount a WebGL renderer.
 */
export default function LiquidGlassLayer({
  material,
  active = true,
}: {
  material: Material;
  active?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const { wallpaper, phase, isDark, power } = useSystem();
  const { wallpapers } = useContent().system;
  const selected =
    wallpaper === "dynamic-tahoe" && phase ? `tahoe-${phase}` : wallpaper;
  const source = (
    wallpapers.find((item) => item.id === selected) ?? wallpapers[0]
  ).src;

  useEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    const glass = glassRef.current;
    if (!root || !scene || !glass || !source || !active || power !== "on")
      return;

    const media = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference) and (prefers-reduced-transparency: no-preference)"
    );
    let instance: LiquidGlass | undefined;
    let disposed = false;
    let generation = 0;
    let frame = 0;
    const image = new window.Image();
    image.src = source;

    const paint = () => {
      if (disposed || !image.complete || !image.naturalWidth) return;
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      scene.width = Math.ceil(rect.width * dpr);
      scene.height = Math.ceil(rect.height * dpr);
      const ctx = scene.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const scale = Math.max(
        window.innerWidth / image.naturalWidth,
        window.innerHeight / image.naturalHeight
      );
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      ctx.drawImage(
        image,
        (window.innerWidth - width) / 2 - rect.left,
        (window.innerHeight - height) / 2 - rect.top,
        width,
        height
      );
      instance?.markChanged(scene);
    };

    const stop = () => {
      generation++;
      if (instance) release(instance);
      instance = undefined;
      delete root.dataset.ready;
    };
    const start = async () => {
      stop();
      if (disposed || !media.matches || document.hidden) return;
      const current = generation;
      try {
        await image.decode();
        await document.fonts.ready;
        if (disposed || current !== generation) return;
        paint();
        const { LiquidGlass } = await import("@ybouane/liquidglass");
        if (disposed || current !== generation) return;
        const next = await LiquidGlass.init({
          root,
          glassElements: [glass],
          defaults: {
            ...materials[material],
            chromAberration: 0.012,
            edgeHighlight: 0.12,
            fresnel: 0.45,
            specular: 0.08,
            brightness: isDark ? -0.12 : 0.06,
            saturation: 0.06,
            shadowOpacity: 0,
            floating: false,
          },
        });
        if (disposed || current !== generation) release(next);
        else {
          instance = next;
          root.dataset.ready = "true";
        }
      } catch {
        // The CSS material is complete on its own, including without WebGL.
        if (!disposed && current === generation) delete root.dataset.ready;
      }
    };
    const queuePaint = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(queuePaint);
    observer.observe(root);
    window.addEventListener("resize", queuePaint);
    window.addEventListener("pointerup", queuePaint);
    media.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    void start();
    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", queuePaint);
      window.removeEventListener("pointerup", queuePaint);
      media.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, [source, active, isDark, material, power]);

  return (
    <div className="mac-glass-optics" aria-hidden="true">
      <div ref={rootRef} className="mac-glass-root" data-material={material}>
        <canvas ref={sceneRef} className="mac-glass-scene" />
        <div ref={glassRef} className="mac-glass-lens" />
      </div>
    </div>
  );
}
