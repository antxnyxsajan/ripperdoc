import { Bookmark, Check, PackagePlus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ScrapListing } from '../types/listing'
import { CONDITION_META, formatCredits, formatUsd, formatWeight } from '../utils/formatters'
import { resolvePublicAsset } from '../utils/assets'
import { getElementOrigin } from '../utils/origin'
import type { OriginPoint } from '../utils/origin'
import { MagneticButton } from './ui/MagneticButton'
import { SquashToggle } from './ui/SquashToggle'

interface ScrapCardProps {
  listing: ScrapListing
  isSaved: boolean
  isInCrate: boolean
  onInspect: (listing: ScrapListing, origin: OriginPoint | null) => void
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
  const [imageLoaded, setImageLoaded] = useState(false)
  const [claimSquash, setClaimSquash] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const firstClaimRender = useRef(true)

  useEffect(() => {
    if (imgRef.current?.complete) {
      setImageLoaded(true)
    }
  }, [listing.image])

  useEffect(() => {
    if (firstClaimRender.current) {
      firstClaimRender.current = false
      return
    }
    setClaimSquash(true)
    const timer = window.setTimeout(() => setClaimSquash(false), 260)
    return () => window.clearTimeout(timer)
  }, [isInCrate])

  return (
    <article className="animate-handoff group flex flex-col border border-[#1d222d] bg-[#0d1016] transition-colors duration-200 hover:border-[#fcee0a]/55">
      {/* Image with Skeleton Handoff */}
      <div
        role="button"
        tabIndex={0}
        onClick={(e) => onInspect(listing, getElementOrigin(e.currentTarget))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onInspect(listing, getElementOrigin(e.currentTarget))
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#1d222d] bg-[#08090c] focus:outline-none"
      >
        {!imageLoaded && <div className="absolute inset-0 skeleton-shimmer" />}
        <img
          ref={imgRef}
          src={resolvePublicAsset(listing.image)}
          alt={listing.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-300 group-hover:scale-[1.03] ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1016]/75 via-transparent to-transparent" />

        {/* Single Clean Status Pill */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono-tech text-[10px] font-semibold backdrop-blur-md ${cond.badgeClass}`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: cond.dotColor }}
          />
          {cond.shortLabel}
        </span>

        {/* Squash Bookmark Toggle */}
        <SquashToggle
          active={isSaved}
          onClick={(e) => {
            e.stopPropagation()
            onToggleSave(listing.id)
          }}
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark scrap lot'}
          className={`absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-sm bg-[#08090c]/75 backdrop-blur-sm transition-opacity ${
            isSaved
              ? 'text-[#00f0ff] opacity-100'
              : 'text-[#b4bccb] opacity-0 group-hover:opacity-100 hover:text-white'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </SquashToggle>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6f788a]">
          {listing.lotCode} · {formatWeight(listing.weightKg)} · {listing.quantityLabel}
        </div>

        <button
          type="button"
          onClick={(e) => onInspect(listing, getElementOrigin(e.currentTarget))}
          className="mt-1.5 text-left focus:outline-none"
        >
          <h3 className="line-clamp-1 font-display text-[17px] font-bold text-white transition-colors group-hover:text-[#fcee0a]">
            {listing.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-[#8a93a6]">{listing.subtitle}</p>
        </button>

        <div className="mt-3 font-mono-tech text-[11px] text-[#697285]">
          <span className="text-[#aeb6c6]">{listing.sellerHandle}</span> · {listing.sector}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#1a1f29] pt-3.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-white">
              {formatUsd(listing.priceUsd)}
            </span>
            <span className="font-mono-tech text-[11px] text-[#00f0ff]">
              {formatCredits(listing.priceUsd)}
            </span>
          </div>

          <MagneticButton
            type="button"
            strength={4}
            onClick={() => onToggleCrate(listing.id)}
            className={`px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider clip-cyber-sm ${
              isInCrate
                ? 'border border-[#00f0ff]/70 bg-[#00f0ff]/12 text-[#00f0ff]'
                : 'bg-[#fcee0a] text-[#08090c] hover:brightness-110'
            }`}
          >
            <span
              className={`inline-flex items-center gap-1.5 ${
                claimSquash ? 'animate-squash' : ''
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
            </span>
          </MagneticButton>
        </div>
      </div>
    </article>
  )
}
