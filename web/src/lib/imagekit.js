
/**
 * Generates an ImageKit URL for a given path and transformation options.
 * @param {string} filePath - The path of the image in the bucket (e.g., "maps/my-map.jpg").
 * @param {object} options - Transformation options.
 * @param {number} [options.width] - Width in pixels.
 * @param {number} [options.height] - Height in pixels.
 * @param {string} [options.format] - Output format (e.g., "webp", "jpg").
 * @param {string} [options.fit] - Fit mode (e.g., "cover", "contain").
 * @returns {string} The complete ImageKit URL.
 */
export const getImageKitUrl = (filePath, options = {}) => {
  const urlEndpoint = import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT;
  
  if (!urlEndpoint) {
    console.warn('VITE_IMAGEKIT_URL_ENDPOINT is not defined');
    return filePath;
  }

  // Remove leading slash if present
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  
  const transforms = [];
  
  if (options.width) transforms.push(`w-${options.width}`);
  if (options.height) transforms.push(`h-${options.height}`);
  if (options.format) transforms.push(`f-${options.format}`);
  if (options.fit) transforms.push(`c-${options.fit}`); // c-maintain_ratio is default, c-force, etc.

  const tr = transforms.length > 0 ? `tr:${transforms.join(',')}` : '';
  
  // Construct URL: https://ik.imagekit.io/your_id/tr:w-300,h-300/image_path.jpg
  // Note: ImageKit URL structure might vary based on config (path vs query param)
  // Assuming standard path-based transformation
  
  return `${urlEndpoint}/${tr ? tr + '/' : ''}${cleanPath}`;
};
