'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { glassMap } from './optics';

type Maps = { x: string; y: string; width: number; height: number };
const cache = new Map<string, Maps>();

function encode(width: number, height: number, data: Uint8ClampedArray) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const pixels = context.createImageData(width, height);
  pixels.data.set(data);
  context.putImageData(pixels, 0, 0);
  return canvas.toDataURL('image/png');
}

/** Decorative material only: the host retains its semantics, layout and events. */
export default function GlassSurface({
  variant = 'regular',
}: {
  variant?: 'clear' | 'regular' | 'window';
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const id = `glass-${useId().replace(/:/g, '')}`;
  const [maps, setMaps] = useState<Maps | null>(null);
  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!host || !layer) return;
    if (
      !window.matchMedia ||
      !window.ResizeObserver ||
      !window.IntersectionObserver
    )
      return;
    const position = host.style.position;
    const zIndex = host.style.zIndex;
    const computed = getComputedStyle(host);
    if (computed.position === 'static') host.style.position = 'relative';
    if (computed.zIndex === 'auto') host.style.zIndex = '0';
    host.classList.add('liquid-glass-host');
    const reduced = matchMedia('(prefers-reduced-transparency: reduce)');
    const contrast = matchMedia('(prefers-contrast: more)');
    const forced = matchMedia('(forced-colors: active)');
    // CSS.supports alone accepts url() syntax even when a browser cannot render it.
    const chromium =
      /Chrome|Chromium|Edg\//.test(navigator.userAgent) &&
      !/Firefox|iPhone|iPad/.test(navigator.userAgent);
    let timer: ReturnType<typeof setTimeout>;
    let disposed = false;
    let visible = false;
    const update = () => {
      if (disposed) return;
      if (
        !chromium ||
        reduced.matches ||
        contrast.matches ||
        forced.matches ||
        !visible
      ) {
        host.removeAttribute('data-glass-refraction');
        setMaps(null);
        return;
      }
      const width = Math.round(host.clientWidth);
      const height = Math.round(host.clientHeight);
      if (!width || !height) return;
      const radius =
        parseFloat(getComputedStyle(host).borderTopLeftRadius) || 20;
      const key = `${width}/${height}/${radius}`;
      try {
        let next = cache.get(key);
        if (!next) {
          const map = glassMap(width, height, radius);
          next = {
            x: encode(map.width, map.height, map.horizontal),
            y: encode(map.width, map.height, map.vertical),
            width,
            height,
          };
          if (!next.x || !next.y) return;
          if (cache.size >= 16) cache.delete(cache.keys().next().value!);
          cache.set(key, next);
        }
        setMaps(next);
      } catch {
        setMaps(null);
      }
    };
    const queue = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    };
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        queue();
      },
      { rootMargin: '120px' }
    );
    const resize = new ResizeObserver(queue);
    intersection.observe(host);
    resize.observe(host);
    reduced.addEventListener('change', queue);
    contrast.addEventListener('change', queue);
    forced.addEventListener('change', queue);
    return () => {
      disposed = true;
      clearTimeout(timer);
      intersection.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', queue);
      contrast.removeEventListener('change', queue);
      forced.removeEventListener('change', queue);
      host.classList.remove('liquid-glass-host');
      host.style.position = position;
      host.style.zIndex = zIndex;
      host.removeAttribute('data-glass-refraction');
    };
  }, []);
  // Keep the existing frosted material until the map's images have decoded.
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || !maps) return;
    let cancelled = false;
    const images = [maps.x, maps.y].map((src) => {
      const image = new window.Image();
      image.src = src;
      return image.decode();
    });
    Promise.all(images)
      .then(() => {
        if (!cancelled) host.dataset.glassRefraction = 'ready';
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      host.removeAttribute('data-glass-refraction');
    };
  }, [maps]);
  const style = {
    '--glass-filter': maps ? `url(#${id})` : 'none',
  } as CSSProperties;
  return (
    <span
      ref={ref}
      className={`liquid-glass-optics liquid-glass-optics--${variant}`}
      aria-hidden="true"
      style={style}
    >
      {maps && (
        <svg className="glass-defs" width="0" height="0" focusable="false">
          <defs>
            <filter
              id={id}
              x="0"
              y="0"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={maps.x}
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="map-x"
              />
              <feImage
                href={maps.y}
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="map-y"
              />
              <feColorMatrix
                in="map-y"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0"
                result="y-alpha"
              />
              <feComposite
                in="map-x"
                in2="y-alpha"
                operator="in"
                result="packed"
              />
              <feColorMatrix
                in="packed"
                type="matrix"
                values="1 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1"
                result="displacement"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacement"
                scale="39.4"
                xChannelSelector="R"
                yChannelSelector="G"
                result="red"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacement"
                scale="40"
                xChannelSelector="R"
                yChannelSelector="G"
                result="green"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacement"
                scale="40.6"
                xChannelSelector="R"
                yChannelSelector="G"
                result="blue"
              />
              <feColorMatrix
                in="red"
                type="matrix"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="r"
              />
              <feColorMatrix
                in="green"
                type="matrix"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="g"
              />
              <feColorMatrix
                in="blue"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                result="b"
              />
              <feBlend in="r" in2="g" mode="screen" result="rg" />
              <feBlend in="rg" in2="b" mode="screen" />
            </filter>
          </defs>
        </svg>
      )}
      <span className="glass-rim" />
    </span>
  );
}
