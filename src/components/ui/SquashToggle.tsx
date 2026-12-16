import { useEffect, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface SquashToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean
  children: ReactNode
}

export function SquashToggle({
  active,
  children,
  className = '',
  onClick,
  ...rest
}: SquashToggleProps) {
  const [squashing, setSquashing] = useState(false)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    setSquashing(true)
    const timer = window.setTimeout(() => setSquashing(false), 260)
    return () => window.clearTimeout(timer)
  }, [active])

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={(e) => {
        setSquashing(true)
        window.setTimeout(() => setSquashing(false), 260)
        onClick?.(e)
      }}
      className={`${className} ${squashing ? 'animate-squash' : ''}`}
      {...rest}
    >
      {children}
    </button>
  )
}
