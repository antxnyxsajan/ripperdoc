import { Bookmark, Cpu, Package, Plus, Search, X } from 'lucide-react'
import { getElementOrigin } from '../utils/origin'
import type { OriginPoint } from '../utils/origin'
import { MagneticButton } from './ui/MagneticButton'
import { SquashToggle } from './ui/SquashToggle'

interface NavbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  crateCount: number
  savedCount: number
  showSavedOnly: boolean
  onToggleSavedOnly: () => void
  onOpenCrate: () => void
  onOpenPostModal: (origin: OriginPoint | null) => void
}

export function Navbar({
  searchQuery,
  onSearchChange,
  crateCount,
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
  onOpenCrate,
  onOpenPostModal,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1d222d] bg-[#08090c]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#fcee0a]/60 bg-[#fcee0a]/10 clip-cyber-sm">
            <Cpu className="h-4.5 w-4.5 text-[#fcee0a]" />
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-wider text-white">
              RIPPER<span className="text-[#fcee0a]">DOC</span>
            </span>
            <span className="hidden pl-2.5 font-mono-tech text-[11px] uppercase tracking-widest text-[#697285] sm:inline">
              // E-WASTE EXCHANGE
            </span>
          </div>
        </a>

        {/* Search Input */}
        <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#5e6677]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search phones, DVD drives, GPUs, sector..."
              className="w-full rounded-sm border border-[#1f2532] bg-[#0f1218] py-2 pr-9 pl-9 text-xs text-[#e6e8ee] placeholder-[#5a6273] transition-colors focus:border-[#fcee0a]/70 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 text-[#7e8799] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <SquashToggle
            active={showSavedOnly}
            onClick={onToggleSavedOnly}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 font-mono-tech text-xs transition-colors ${
              showSavedOnly ? 'text-[#00f0ff]' : 'text-[#8d96a8] hover:text-white'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${showSavedOnly ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="font-mono-tech text-[11px] text-[#00f0ff]">({savedCount})</span>
            )}
          </SquashToggle>

          <button
            type="button"
            onClick={onOpenCrate}
            className="inline-flex items-center gap-2 border border-[#242b38] bg-[#10131a] px-3 py-2 font-mono-tech text-xs text-[#e6e8ee] clip-cyber-sm transition-colors hover:border-[#00f0ff]/70 hover:text-[#00f0ff]"
          >
            <Package className="h-4 w-4 text-[#00f0ff]" />
            <span className="hidden sm:inline">Crate</span>
            <span className="font-bold text-[#00f0ff]">{crateCount}</span>
          </button>

          <MagneticButton
            type="button"
            onClick={(e) => onOpenPostModal(getElementOrigin(e.currentTarget))}
            className="inline-flex items-center gap-1.5 bg-[#fcee0a] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#08090c] clip-cyber-sm hover:brightness-110 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>Post Scrap</span>
          </MagneticButton>
        </div>
      </div>
    </header>
  )
}
