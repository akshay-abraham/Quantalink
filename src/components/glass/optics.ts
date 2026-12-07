/** Rounded glass geometry in CSS pixels. Only the curved bezel bends the view. */
export function glassOffset(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.max(1, Math.min(radius, width / 2, height / 2));
  const px = x - width / 2;
  const py = y - height / 2;
  const qx = Math.abs(px) - (width / 2 - r);
  const qy = Math.abs(py) - (height / 2 - r);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const corner = Math.hypot(ox, oy);
  const distance = -(corner + Math.min(Math.max(qx, qy), 0) - r);
  const bezel = Math.min(14, r * 0.7, width / 4, height / 4);
  if (distance < 0 || distance >= bezel) return { x: 0, y: 0 };
  const nx = corner > 0 ? ox / corner : qx > qy ? 1 : 0;
  const ny = corner > 0 ? oy / corner : qx > qy ? 0 : 1;
  const t = Math.max(0, Math.min(1, distance / bezel));
  const heightAt = Math.sqrt(Math.max(0.025, 1 - (1 - t) ** 2));
  const slope = ((8 / bezel) * (1 - t)) / heightAt;
  const incidence = Math.atan(slope);
  // Snell's law, from air (n=1) to glass (n=1.5).
  const bend = incidence - Math.asin(Math.sin(incidence) / 1.5);
  const shift = Math.min(20, Math.tan(bend) * (4 + 8 * heightAt));
  return { x: -Math.sign(px) * nx * shift, y: -Math.sign(py) * ny * shift };
}

export function glassMap(width: number, height: number, radius: number) {
  const ratio = Math.min(1, 640 / width, 480 / height);
  const w = Math.max(1, Math.round(width * ratio));
  const h = Math.max(1, Math.round(height * ratio));
  const horizontal = new Uint8ClampedArray(w * h * 4);
  const vertical = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const offset = glassOffset(
        (x + 0.5) / ratio,
        (y + 0.5) / ratio,
        width,
        height,
        radius
      );
      const i = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        horizontal[i + c] = 128 + (offset.x / 40) * 255;
        vertical[i + c] = 128 + (offset.y / 40) * 255;
      }
      horizontal[i + 3] = vertical[i + 3] = 255;
    }
  return { width: w, height: h, horizontal, vertical };
}
