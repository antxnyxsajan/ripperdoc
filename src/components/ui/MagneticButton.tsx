import { useRef, useState } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  strength?: number
}

export function MagneticButton({
  children,
  className = '',
  strength = 5,
  disabled,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e)
    if (disabled) return
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return
    }
    const el = btnRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    setHovering(true)
    setOffset({
      x: Number((relX * strength).toFixed(2)),
      y: Number((relY * strength).toFixed(2)),
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e)
    setHovering(false)
    setOffset({ x: 0, y: 0 })
  }

  return (
    <button
      ref={btnRef}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: hovering
          ? 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1), filter 150ms ease, background-color 150ms ease, border-color 150ms ease, color 150ms ease'
          : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), filter 150ms ease, background-color 150ms ease, border-color 150ms ease, color 150ms ease',
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  )
}
