export interface OriginPoint {
  x: number
  y: number
}

export function getElementOrigin(el: HTMLElement | null): OriginPoint | null {
  if (!el) return null
  const rect = el.getBoundingClientRect()
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  }
}

export function computeModalTransformOrigin(
  origin: OriginPoint | null,
  modalEl: HTMLElement | null,
): string {
  if (!origin || !modalEl) return 'center center'
  const rect = modalEl.getBoundingClientRect()
  const relX = origin.x - rect.left
  const relY = origin.y - rect.top
  return `${Math.round(relX)}px ${Math.round(relY)}px`
}
