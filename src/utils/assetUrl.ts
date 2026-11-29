/**
 * Utility to resolve public asset URLs with Vite's BASE_URL (import.meta.env.BASE_URL).
 * Ensures assets resolve correctly both in local development (base: '/')
 * and on GitHub Pages (base: '/digital-learning-hub/').
 */

export function resolveAssetUrl(url?: string | null): string {
  if (!url) return ''

  // Preserve external URLs, protocols, data URIs, and blob URIs
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('demo://') ||
    url.startsWith('data:') ||
    url.startsWith('blob:')
  ) {
    return url
  }

  const rawBase = import.meta.env.BASE_URL || '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

  // Avoid duplicate base prefixes if the URL is already resolved
  if (base !== '/' && url.startsWith(base)) {
    return url
  }

  // Strip leading slash if present to avoid double slashes when prepending base
  const cleanPath = url.startsWith('/') ? url.slice(1) : url
  return `${base}${cleanPath}`
}
