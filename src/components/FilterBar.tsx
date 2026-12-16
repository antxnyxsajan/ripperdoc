import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../data/scrapListings'
import type { SalvageCondition, ScrapCategory, SortOption } from '../types/listing'
import { OriginMenu } from './ui/OriginMenu'
import type { OriginMenuOption } from './ui/OriginMenu'

interface FilterBarProps {
  selectedCategory: ScrapCategory | 'all'
  onSelectCategory: (cat: ScrapCategory | 'all') => void
  categoryCounts: Record<string, number>
  selectedCondition: SalvageCondition | 'all'
  onSelectCondition: (cond: SalvageCondition | 'all') => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  resultCount: number
}

const GRADE_OPTIONS: Array<OriginMenuOption<SalvageCondition | 'all'>> = [
  { value: 'all', label: 'Grade: All' },
  { value: 'POWERS_ON_FLAWED', label: 'Boot / Flawed' },
  { value: 'PARTS_UNTESTED', label: 'Parts / Untested' },
  { value: 'DEAD_METAL_YIELD', label: 'Dead / Metal Yield' },
]

const SORT_OPTIONS: Array<OriginMenuOption<SortOption>> = [
  { value: 'newest', label: 'Sort: Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'weight-desc', label: 'Heaviest Mass' },
  { value: 'yield-desc', label: 'Est. Gold Yield' },
]

interface PillGeometry {
  x: number
  y: number
  width: number
  height: number
  visible: boolean
}

export function FilterBar({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  selectedCondition,
  onSelectCondition,
  sortBy,
  onSortChange,
  resultCount,
}: FilterBarProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const selectedRef = useRef(selectedCategory)

  const [pill, setPill] = useState<PillGeometry>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    visible: false,
  })
  const [glideReady, setGlideReady] = useState(false)

  const measureCurrentTab = useCallback(() => {
    const activeBtn = tabRefs.current[selectedRef.current]
    if (!activeBtn) return
    setPill({
      x: activeBtn.offsetLeft,
      y: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      visible: true,
    })
  }, [])

  // Synchronously position pill whenever category or counts update
  useLayoutEffect(() => {
    selectedRef.current = selectedCategory
    measureCurrentTab()
  }, [selectedCategory, categoryCounts, measureCurrentTab])

  // Enable smooth CSS transitions after initial painted frame, and keep aligned on resize/font load
  useEffect(() => {
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setGlideReady(true)
      })
    })

    const container = containerRef.current
    const observer =
      container && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measureCurrentTab())
        : null
    if (observer && container) {
      observer.observe(container)
    }

    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) measureCurrentTab()
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      observer?.disconnect()
    }
  }, [measureCurrentTab])

  return (
    <section className="border-b border-[#1d222d] bg-[#08090c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs with Smooth Sliding Tap Pill Guide */}
        <div
          ref={containerRef}
          role="tablist"
          aria-label="Scrap categories"
          className="relative flex flex-wrap items-center gap-1.5"
        >
          {/* Sliding Active Pill Guide */}
          <span
            aria-hidden="true"
            style={{
              width: `${pill.width}px`,
              height: `${pill.height}px`,
              transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
              opacity: pill.visible ? 1 : 0,
            }}
            className={`pointer-events-none absolute top-0 left-0 bg-[#fcee0a] clip-cyber-sm ${
              glideReady ? 'tab-pill-glide' : ''
            }`}
          />

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id
            const count = categoryCounts[cat.id] ?? 0
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[cat.id] = el
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors duration-200 active:scale-[0.97] ${
                  active ? 'text-[#08090c]' : 'text-[#8d96a8] hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] transition-colors duration-200 ${
                    active ? 'text-[#08090c]/75' : 'text-[#596173]'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Origin-Aware Grade & Sort Menus */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-[11px] text-[#697285]">
            {resultCount} {resultCount === 1 ? 'lot' : 'lots'}
          </span>

          <OriginMenu
            value={selectedCondition}
            options={GRADE_OPTIONS}
            onChange={onSelectCondition}
            ariaLabel="Filter by salvage grade"
            align="right"
          />

          <OriginMenu
            value={sortBy}
            options={SORT_OPTIONS}
            onChange={onSortChange}
            ariaLabel="Sort scrap listings"
            align="right"
          />
        </div>
      </div>
    </section>
  )
}
