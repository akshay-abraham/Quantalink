import { describe, expect, it } from 'vitest';
import { glassMap, glassOffset } from './optics';

describe('glass optics', () => {
  it('leaves the readable centre and pixels outside the lens unchanged', () => {
    expect(glassOffset(160, 100, 320, 200, 24)).toEqual({ x: 0, y: 0 });
    expect(glassOffset(0, 0, 320, 200, 24)).toEqual({ x: 0, y: 0 });
  });
  it('bends opposite edges inward by symmetric amounts', () => {
    const left = glassOffset(3, 100, 320, 200, 24);
    const right = glassOffset(317, 100, 320, 200, 24);
    expect(left.x).toBeGreaterThan(0);
    expect(right.x).toBeCloseTo(-left.x);
    expect(left.y).toBeCloseTo(0);
    expect(right.y).toBeCloseTo(0);
  });
  it('caps map size and produces opaque, neutral greys in the centre', () => {
    const map = glassMap(2400, 1600, 26);
    expect(map.width).toBeLessThanOrEqual(640);
    expect(map.height).toBeLessThanOrEqual(480);
    const offset =
      (Math.floor(map.height / 2) * map.width + Math.floor(map.width / 2)) * 4;
    expect(Array.from(map.horizontal.slice(offset, offset + 4))).toEqual([
      128, 128, 128, 255,
    ]);
    expect(Array.from(map.vertical.slice(offset, offset + 4))).toEqual([
      128, 128, 128, 255,
    ]);
  });
});
