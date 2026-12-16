/**
 * Resolves local public/ asset paths against Vite's BASE_URL so both
 * root localhost dev and subpath deployments (e.g. GitHub Pages) work.
 */
export function resolvePublicAsset(path: string): string {
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path
  }
  const clean = path.replace(/^(\.\/|\/)+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
