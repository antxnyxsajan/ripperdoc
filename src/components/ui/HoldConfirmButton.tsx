import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface HoldConfirmButtonProps {
  onConfirm: () => void
  holdDurationMs?: number
  idleLabel: string
  holdingLabel?: string
  fillClassName?: string
  className?: string
  icon?: ReactNode
  disabled?: boolean
}

export function HoldConfirmButton({
  onConfirm,
  holdDurationMs = 1000,
  idleLabel,
  holdingLabel = 'KEEP HOLDING...',
  fillClassName = 'bg-[#00f0ff]/35',
  className = '',
  icon,
  disabled = false,
}: HoldConfirmButtonProps) {
  const [holding, setHolding] = useState(false)
  const [progress, setProgress] = useState(0)

  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const triggeredRef = useRef(false)

  const cancelHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    setHolding(false)
    setProgress(0)
    triggeredRef.current = false
  }, [])

  const startHold = useCallback(() => {
    if (disabled || holding) return
    triggeredRef.current = false
    setHolding(true)
    startTimeRef.current = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current
      const pct = Math.min(1, elapsed / holdDurationMs)
      setProgress(pct)

      if (pct >= 1) {
        if (!triggeredRef.current) {
          triggeredRef.current = true
          cancelHold()
          onConfirm()
        }
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [cancelHold, disabled, holdDurationMs, holding, onConfirm])

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return
        startHold()
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault()
          startHold()
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          cancelHold()
        }
      }}
      onBlur={cancelHold}
      style={{
        transform: holding ? 'scale(0.985)' : 'scale(1)',
        transition: 'transform 120ms ease, filter 150ms ease, border-color 150ms ease',
      }}
      className={`relative overflow-hidden select-none ${className}`}
    >
      {/* Sweeping Hold Progress Fill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 ${fillClassName}`}
        style={{
          width: `${Math.round(progress * 100)}%`,
          transition: holding ? 'none' : 'width 160ms ease-out',
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {icon}
        <span>{holding ? holdingLabel : idleLabel}</span>
      </span>
    </button>
  )
}
