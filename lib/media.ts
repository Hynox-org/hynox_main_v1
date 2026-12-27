const DEFAULT_MEDIA_BASE_URL =
  'https://cyfiomuqbmgdoajjlxkx.supabase.co/storage/v1/object/public/hynox_main'

/**
 * Resolves a relative media asset path against the configured Supabase public bucket URL.
 * External URLs (http/https) are returned as-is.
 */
export function mediaUrl(path: string): string {
  if (!path) return path
  if (/^https?:\/\//i.test(path)) return path

  const base = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || DEFAULT_MEDIA_BASE_URL).replace(/\/+$/, '')
  const cleanPath = path.replace(/^\/+/, '')
  return base ? `${base}/${cleanPath}` : `/${cleanPath}`
}

/** Returns the origin of the configured media host for preconnect hints, or null if relative/invalid. */
export function mediaOrigin(): string | null {
  const base = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || DEFAULT_MEDIA_BASE_URL).trim()
  try {
    return /^https?:\/\//i.test(base) ? new URL(base).origin : null
  } catch {
    return null
  }
}
