import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export interface OriginMenuOption<T extends string> {
  value: T
  label: string
}

interface OriginMenuProps<T extends string> {
  value: T
  options: Array<OriginMenuOption<T>>
  onChange: (value: T) => void
  ariaLabel: string
  align?: 'left' | 'right'
}

export function OriginMenu<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  align = 'right',
}: OriginMenuProps<T>) {
  const [open, setOpen] = useState(false)
  const [placement, setPlacement] = useState<'bottom' | 'top'>('bottom')
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0]

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    setPlacement(spaceBelow < 220 && rect.top > 220 ? 'top' : 'bottom')
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const transformOrigin = `${placement === 'bottom' ? 'top' : 'bottom'} ${align}`

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
          open
            ? 'border-[#fcee0a]/70 bg-[#141821] text-white'
            : 'border-[#1f2532] bg-[#0f1218] text-[#d5dbe7] hover:border-[#2f384b]'
        }`}
      >
        <span>{selectedOption.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#7e8799] transition-transform duration-150 ${
            open ? 'rotate-180 text-[#fcee0a]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={ariaLabel}
          style={{ transformOrigin }}
          className={`animate-origin-pop absolute z-50 min-w-[180px] border border-[#283040] bg-[#0e1118] py-1 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.85)] ${
            placement === 'bottom' ? 'top-full mt-1.5' : 'bottom-full mb-1.5'
          } ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {options.map((opt) => {
            const active = opt.value === value
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  onChange(opt.value)
                  setOpen(false)
                }}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left font-mono-tech text-xs transition-colors ${
                  active
                    ? 'bg-[#fcee0a]/10 text-[#fcee0a]'
                    : 'text-[#b4bccb] hover:bg-[#161b25] hover:text-white'
                }`}
              >
                <span>{opt.label}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#fcee0a]" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
