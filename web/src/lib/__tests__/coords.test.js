import { describe, it, expect } from 'vitest';
import { normalizeCoords, denormalizeCoords, normalizePolygon, denormalizePolygon } from '../coords';

describe('Coordinate Normalization', () => {
  it('normalizes pixels to 0-1 range', () => {
    const result = normalizeCoords(100, 200, 1000, 1000);
    expect(result).toEqual({ x: 0.1, y: 0.2 });
  });

  it('handles zero dimensions safely', () => {
    const result = normalizeCoords(100, 100, 0, 0);
    expect(result).toEqual({ x: 0, y: 0 });
  });

  it('denormalizes 0-1 range to pixels', () => {
    const result = denormalizeCoords(0.5, 0.5, 800, 600);
    expect(result).toEqual({ x: 400, y: 300 });
  });

  it('normalizes a polygon', () => {
    const points = [{ x: 0, y: 0 }, { x: 100, y: 100 }];
    const result = normalizePolygon(points, 1000, 1000);
    expect(result).toEqual([{ x: 0, y: 0 }, { x: 0.1, y: 0.1 }]);
  });

  it('denormalizes a polygon', () => {
    const points = [{ x: 0, y: 0 }, { x: 0.1, y: 0.1 }];
    const result = denormalizePolygon(points, 1000, 1000);
    expect(result).toEqual([{ x: 0, y: 0 }, { x: 100, y: 100 }]);
  });
});
