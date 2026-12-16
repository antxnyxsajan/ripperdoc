import { Bookmark, Check, MapPin, PackagePlus, ShieldCheck, Star } from 'lucide-react'
import type { ScrapListing } from '../types/listing'
import { CONDITION_META, formatCredits, formatUsd, formatWeight } from '../utils/formatters'

interface ScrapCardProps {
  listing: ScrapListing
  isSaved: boolean
  isInCrate: boolean
  onInspect: (listing: ScrapListing) => void
  onToggleSave: (id: string) => void
  onToggleCrate: (id: string) => void
}

export function ScrapCard({
  listing,
  isSaved,
  isInCrate,
  onInspect,
  onToggleSave,
  onToggleCrate,
}: ScrapCardProps) {
  const cond = CONDITION_META[listing.condition]

  return (
    <article className="group relative flex flex-col border border-[#232834] bg-[#10131a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#fcee0a]/65 hover:shadow-[0_10px_30px_-12px_rgba(252,238,10,0.16)]">
      {/* Top chamfer indicator corner */}
      <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#fcee0a]/60 opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-[#00f0ff]/60 opacity-0 transition-opacity group-hover:opacity-100" />

      {/* Image Header */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onInspect(listing)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onInspect(listing)
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#232834] bg-[#08090c] focus:outline-none"
      >
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-[#08090c]/55" />

        {/* Top Left Lot Tag */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="border border-[#2b3242] bg-[#08090c]/88 px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#fcee0a] backdrop-blur-sm">
            LOT // {listing.lotCode}
          </span>
          {listing.featured && (
            <span className="bg-[#fcee0a] px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#08090c]">
              HOT
            </span>
          )}
        </div>

        {/* Top Right Bookmark Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleSave(listing.id)
          }}
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark scrap lot'}
          className={`absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center border backdrop-blur-sm transition-colors ${
            isSaved
              ? 'border-[#00f0ff] bg-[#00f0ff]/20 text-[#00f0ff]'
              : 'border-[#2b3242] bg-[#08090c]/80 text-[#9ca5b7] hover:border-[#00f0ff] hover:text-white'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom Overlay Bar */}
        <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono-tech text-[10px] font-semibold backdrop-blur-sm ${cond.badgeClass}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: cond.dotColor }}
            />
            {cond.shortLabel}
          </span>
          <span className="border border-[#2b3242] bg-[#08090c]/88 px-2 py-0.5 font-mono-tech text-[10px] text-[#d5dbe7]">
            {formatWeight(listing.weightKg)} · {listing.quantityLabel}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div
          onClick={() => onInspect(listing)}
          className="cursor-pointer"
        >
          <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#fcee0a]">
            {listing.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#8d96a8]">
            {listing.subtitle}
          </p>
        </div>

        {/* Harvestable Parts Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {listing.harvestableParts.slice(0, 3).map((part) => (
            <span
              key={part}
              className="border border-[#222836] bg-[#151923] px-2 py-0.5 font-mono-tech text-[10px] text-[#b4bccb]"
            >
              {part}
            </span>
          ))}
        </div>

        {/* Seller + Sector Meta */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[#1c212c] pt-2.5 font-mono-tech text-[11px] text-[#7e8799]">
            <span className="inline-flex items-center gap-1 truncate">
              <span className="text-[#c5ccd9]">{listing.sellerHandle}</span>
              {listing.verifiedSalvage && (
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#00f0ff]" />
              )}
            </span>
            <span className="inline-flex items-center gap-1 text-[#fcee0a]">
              <Star className="h-3 w-3 fill-current" />
              {listing.sellerRating.toFixed(1)}%
            </span>
          </div>

          <div className="mt-1 flex items-center justify-between font-mono-tech text-[10px] text-[#687182]">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="h-3 w-3 text-[#ff6b2b]" />
              {listing.sector}
            </span>
            <span>{listing.postedAt}</span>
          </div>

          {/* Price + Action Footer */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#222834] pt-3">
            <div>
              <div className="font-display text-xl font-bold leading-none text-white">
                {formatUsd(listing.priceUsd)}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-[#00f0ff]">
                // {formatCredits(listing.priceUsd)}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onInspect(listing)}
                className="border border-[#2a3140] bg-[#151923] px-2.5 py-2 font-mono-tech text-[11px] text-[#d0d6e3] transition-colors hover:border-white hover:text-white"
              >
                SCAN
              </button>
              <button
                type="button"
                onClick={() => onToggleCrate(listing.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 font-display text-xs font-bold uppercase tracking-wider clip-cyber-sm transition-all ${
                  isInCrate
                    ? 'border border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff]'
                    : 'bg-[#fcee0a] text-[#08090c] hover:brightness-110'
                }`}
              >
                {isInCrate ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>CLAIMED</span>
                  </>
                ) : (
                  <>
                    <PackagePlus className="h-3.5 w-3.5" />
                    <span>CLAIM</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
