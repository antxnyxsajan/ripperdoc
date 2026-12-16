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
  return (
    <section className="border-b border-[#1d222d] bg-[#08090c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id
            const count = categoryCounts[cat.id] ?? 0
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-xs transition-all ${
                  active
                    ? 'bg-[#fcee0a] font-semibold text-[#08090c] clip-cyber-sm'
                    : 'text-[#8d96a8] hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] ${active ? 'text-[#08090c]/70' : 'text-[#596173]'}`}>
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
