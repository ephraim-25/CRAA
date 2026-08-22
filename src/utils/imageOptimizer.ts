/**
 * Helper to ensure Unsplash and remote images request modern WebP format
 * with responsive width and quality compression.
 */
export function getOptimizedImageUrl(
  url: string,
  options?: { width?: number; quality?: number; format?: 'webp' | 'auto' }
): string {
  if (!url) return '';
  const { width = 800, quality = 80, format = 'webp' } = options || {};

  // Optimize Unsplash images by injecting format=webp and requested dimensions
  if (url.includes('images.unsplash.com')) {
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('fm', format);
      urlObj.searchParams.set('q', quality.toString());
      if (width) {
        urlObj.searchParams.set('w', width.toString());
      }
      urlObj.searchParams.set('fit', 'crop');
      urlObj.searchParams.set('auto', 'format');
      return urlObj.toString();
    } catch {
      return url;
    }
  }

  return url;
}
