import { CATEGORIES } from '../data/scrapListings'
import type { SalvageCondition, ScrapCategory, SortOption } from '../types/listing'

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

        {/* Compact Grade + Sort Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-[11px] text-[#697285]">
            {resultCount} {resultCount === 1 ? 'lot' : 'lots'}
          </span>

          <select
            value={selectedCondition}
            onChange={(e) => onSelectCondition(e.target.value as SalvageCondition | 'all')}
            aria-label="Filter by salvage grade"
            className="rounded-sm border border-[#1f2532] bg-[#0f1218] px-2.5 py-1.5 font-mono-tech text-xs text-[#d5dbe7] focus:border-[#fcee0a]/70 focus:outline-none"
          >
            <option value="all">All Grades</option>
            <option value="POWERS_ON_FLAWED">Boot / Flawed</option>
            <option value="PARTS_UNTESTED">Parts / Untested</option>
            <option value="DEAD_METAL_YIELD">Dead / Metal Yield</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort scrap listings"
            className="rounded-sm border border-[#1f2532] bg-[#0f1218] px-2.5 py-1.5 font-mono-tech text-xs text-[#d5dbe7] focus:border-[#fcee0a]/70 focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="weight-desc">Heaviest Mass</option>
            <option value="yield-desc">Est. Gold Yield</option>
          </select>
        </div>
      </div>
    </section>
  )
}
