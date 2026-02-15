
/**
 * Normalizes absolute coordinates (pixels) to relative coordinates (0-1).
 * @param {number} x - Absolute X position.
 * @param {number} y - Absolute Y position.
 * @param {number} width - Total width of the image/container.
 * @param {number} height - Total height of the image/container.
 * @returns {object} { x: number, y: number } - Normalized coordinates.
 */
export const normalizeCoords = (x, y, width, height) => {
  if (width === 0 || height === 0) return { x: 0, y: 0 };
  return {
    x: Number((x / width).toFixed(6)),
    y: Number((y / height).toFixed(6))
  };
};

/**
 * Denormalizes relative coordinates (0-1) to absolute coordinates (pixels).
 * @param {number} x - Relative X position.
 * @param {number} y - Relative Y position.
 * @param {number} width - Total width of the image/container.
 * @param {number} height - Total height of the image/container.
 * @returns {object} { x: number, y: number } - Absolute coordinates.
 */
export const denormalizeCoords = (x, y, width, height) => {
  return {
    x: Math.round(x * width),
    y: Math.round(y * height)
  };
};

/**
 * Normalizes an array of points.
 * @param {Array<{x,y}>} points 
 * @param {number} width 
 * @param {number} height 
 */
export const normalizePolygon = (points, width, height) => {
  return points.map(p => normalizeCoords(p.x, p.y, width, height));
};

/**
 * Denormalizes an array of points.
 * @param {Array<{x,y}>} points 
 * @param {number} width 
 * @param {number} height 
 */
export const denormalizePolygon = (points, width, height) => {
  return points.map(p => denormalizeCoords(p.x, p.y, width, height));
};
