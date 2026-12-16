import { ArrowDownRight, Plus } from 'lucide-react'
import { getElementOrigin } from '../utils/origin'
import type { OriginPoint } from '../utils/origin'
import { MagneticButton } from './ui/MagneticButton'

interface HeroBannerProps {
  totalLots: number
  totalWeightKg: number
  onOpenPostModal: (origin: OriginPoint | null) => void
  onFilterCategory: (category: 'phones' | 'dvd-optics') => void
}

export function HeroBanner({
  totalLots,
  totalWeightKg,
  onOpenPostModal,
  onFilterCategory,
}: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#1d222d] bg-[#090b0f]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-12 h-72 w-72 rounded-full bg-[#fcee0a]/5 blur-3xl"
      />

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-end lg:py-10">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#fcee0a]">
            SECTOR-09 // ELECTRONIC SCRAP &amp; DONOR HARDWARE
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            STRIPPED SILICON. <span className="text-[#fcee0a]">RECLAIMED</span> HARDWARE.
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[#949db0] sm:text-[15px]">
            Claim cracked smartphones, gutted DVD optical drives, dead GPU heatsinks, and
            gold-finger server boards for parts harvesting and metal recovery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            type="button"
            onClick={(e) => onOpenPostModal(getElementOrigin(e.currentTarget))}
            className="inline-flex items-center gap-2 bg-[#fcee0a] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#08090c] clip-cyber-sm hover:brightness-110"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>List Scrap Lot</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => onFilterCategory('phones')}
            className="inline-flex items-center gap-1.5 border border-[#242b38] bg-[#10131a] px-3.5 py-2.5 font-mono-tech text-xs text-[#d0d6e3] clip-cyber-sm transition-colors hover:border-[#00f0ff]/70 hover:text-[#00f0ff]"
          >
            <span>Phones</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onFilterCategory('dvd-optics')}
            className="inline-flex items-center gap-1.5 border border-[#242b38] bg-[#10131a] px-3.5 py-2.5 font-mono-tech text-xs text-[#d0d6e3] clip-cyber-sm transition-colors hover:border-[#00f0ff]/70 hover:text-[#00f0ff]"
          >
            <span>DVD Drives</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>

          <span className="hidden pl-2 font-mono-tech text-[11px] text-[#697285] xl:inline">
            {totalLots} lots · {totalWeightKg.toFixed(1)} kg live
          </span>
        </div>
      </div>
    </section>
  )
}
