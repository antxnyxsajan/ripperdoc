import { Bookmark, Check, MapPin, PackagePlus, Send, ShieldCheck, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ScrapListing } from '../types/listing'
import { CONDITION_META, formatCredits, formatUsd, formatWeight } from '../utils/formatters'
import { resolvePublicAsset } from '../utils/assets'
import { computeModalTransformOrigin } from '../utils/origin'
import type { OriginPoint } from '../utils/origin'
import { MagneticButton } from './ui/MagneticButton'
import { SquashToggle } from './ui/SquashToggle'

interface ListingModalProps {
  listing: ScrapListing | null
  origin: OriginPoint | null
  isSaved: boolean
  isInCrate: boolean
  onClose: () => void
  onToggleSave: (id: string) => void
  onToggleCrate: (id: string) => void
}

export function ListingModal({
  listing,
  origin,
  isSaved,
  isInCrate,
  onClose,
  onToggleSave,
  onToggleCrate,
}: ListingModalProps) {
  const [offerAmount, setOfferAmount] = useState('')
  const [offerNote, setOfferNote] = useState('')
  const [pingSent, setPingSent] = useState<string | null>(null)
  const [transformOrigin, setTransformOrigin] = useState('center center')
  const [crateSquash, setCrateSquash] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const firstCrateRender = useRef(true)

  useLayoutEffect(() => {
    if (!listing) return
    setTransformOrigin(computeModalTransformOrigin(origin, panelRef.current))
  }, [listing, origin])

  useEffect(() => {
    if (firstCrateRender.current) {
      firstCrateRender.current = false
      return
    }
    setCrateSquash(true)
    const timer = window.setTimeout(() => setCrateSquash(false), 260)
    return () => window.clearTimeout(timer)
  }, [isInCrate])

  useEffect(() => {
    if (!listing) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [listing, onClose])

  if (!listing) return null

  const cond = CONDITION_META[listing.condition]

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault()
    const bid = offerAmount.trim() ? `$${Number(offerAmount).toFixed(2)}` : formatUsd(listing.priceUsd)
    setPingSent(
      `Ping sent to ${listing.sellerHandle} for ${bid}${
        offerNote.trim() ? ` — "${offerNote.trim()}"` : ''
      }.`,
    )
    setOfferAmount('')
    setOfferNote('')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        style={{ transformOrigin }}
        className="animate-origin-pop relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#242b38] bg-[#0c0f15] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1d222d] bg-[#0a0c10]/95 px-6 py-3.5 backdrop-blur-sm">
          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span className="font-semibold text-[#fcee0a]">LOT // {listing.lotCode}</span>
            <span className="text-[#4a5264]">·</span>
            <span className="text-[#8d96a8]">{listing.postedAt}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="p-1 text-[#8d96a8] transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-8 p-6 lg:grid-cols-12">
          {/* Left: Photo & Clean Key-Value Specs */}
          <div className="space-y-5 lg:col-span-6">
            <div className="relative overflow-hidden border border-[#1d222d] bg-[#08090c]">
              <img
                src={resolvePublicAsset(listing.image)}
                alt={listing.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <span
                className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-tech text-[11px] font-semibold backdrop-blur-md ${cond.badgeClass}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: cond.dotColor }}
                />
                {cond.label}
              </span>
            </div>

            {/* Clean Hairline Spec Table */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#1d222d] pt-4 font-mono-tech text-xs">
              <div>
                <dt className="text-[10px] uppercase text-[#697285]">Weight &amp; Count</dt>
                <dd className="mt-0.5 text-white">
                  {formatWeight(listing.weightKg)} · {listing.quantityLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[#697285]">Est. Metal Recovery</dt>
                <dd className="mt-0.5 text-[#fcee0a]">
                  ~{listing.goldYieldEstGrams.toFixed(2)}g Au · ~{listing.copperYieldEstKg.toFixed(2)}kg Cu
                </dd>
              </div>
              {listing.diagnostics.slice(0, 2).map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[10px] uppercase text-[#697285]">{spec.label}</dt>
                  <dd className="mt-0.5 text-[#d5dbe7]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Description, Parts & Actions */}
          <div className="flex flex-col lg:col-span-6">
            <h2
              id="inspector-title"
              className="font-display text-2xl font-bold leading-tight text-white"
            >
              {listing.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#8d96a8]">{listing.subtitle}</p>

            {/* Seller Line */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-[#1d222d] py-3 font-mono-tech text-xs text-[#9ca5b7]">
              <span className="inline-flex items-center gap-1.5 text-white">
                {listing.sellerHandle}
                {listing.verifiedSalvage && <ShieldCheck className="h-3.5 w-3.5 text-[#00f0ff]" />}
              </span>
              <span className="text-[#4a5264]">·</span>
              <span>{listing.sellerRating.toFixed(1)}% Rep</span>
              <span className="text-[#4a5264]">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#ff6b2b]" />
                {listing.sector}
              </span>
            </div>

            {/* Bench Notes */}
            <p className="mt-4 text-sm leading-relaxed text-[#cfd6e3]">{listing.description}</p>

            {/* Harvestable Parts */}
            <div className="mt-5">
              <h3 className="font-mono-tech text-[10px] uppercase tracking-wider text-[#697285]">
                Harvestable Components
              </h3>
              <p className="mt-1.5 font-mono-tech text-xs leading-relaxed text-[#aeb6c6]">
                {listing.harvestableParts.join('  ·  ')}
              </p>
            </div>

            {/* Quick Offer Ping */}
            <form onSubmit={handleSendOffer} className="mt-5 border-t border-[#1d222d] pt-4">
              <div className="flex flex-wrap gap-2">
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  placeholder={`Offer $${listing.priceUsd.toFixed(0)}`}
                  className="w-24 rounded-sm border border-[#242b38] bg-[#10131a] px-2.5 py-1.5 font-mono-tech text-xs text-white placeholder-[#5a6273] focus:border-[#00f0ff] focus:outline-none"
                />
                <input
                  type="text"
                  value={offerNote}
                  onChange={(e) => setOfferNote(e.target.value)}
                  placeholder="Message seller about parts or locker pickup..."
                  className="min-w-[160px] flex-1 rounded-sm border border-[#242b38] bg-[#10131a] px-2.5 py-1.5 text-xs text-white placeholder-[#5a6273] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 border border-[#00f0ff]/60 bg-[#00f0ff]/10 px-3 py-1.5 font-mono-tech text-xs text-[#00f0ff] clip-cyber-sm transition-colors hover:bg-[#00f0ff] hover:text-[#08090c]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Ping</span>
                </button>
              </div>
              {pingSent && (
                <p className="mt-2 font-mono-tech text-[11px] text-[#00f0ff]">{pingSent}</p>
              )}
            </form>

            {/* Footer Actions */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-bold text-white">
                  {formatUsd(listing.priceUsd)}
                </span>
                <span className="font-mono-tech text-xs text-[#00f0ff]">
                  {formatCredits(listing.priceUsd)}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <SquashToggle
                  active={isSaved}
                  onClick={() => onToggleSave(listing.id)}
                  className={`inline-flex items-center gap-1.5 border px-3.5 py-2.5 font-mono-tech text-xs clip-cyber-sm transition-colors ${
                    isSaved
                      ? 'border-[#00f0ff] bg-[#00f0ff]/12 text-[#00f0ff]'
                      : 'border-[#242b38] bg-[#10131a] text-[#aeb6c6] hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </SquashToggle>

                <MagneticButton
                  type="button"
                  onClick={() => onToggleCrate(listing.id)}
                  className={`px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider clip-cyber-sm ${
                    isInCrate
                      ? 'border border-[#00f0ff] bg-[#00f0ff]/12 text-[#00f0ff]'
                      : 'bg-[#fcee0a] text-[#08090c] hover:brightness-110'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 ${
                      crateSquash ? 'animate-squash' : ''
                    }`}
                  >
                    {isInCrate ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>IN CRATE</span>
                      </>
                    ) : (
                      <>
                        <PackagePlus className="h-4 w-4" />
                        <span>ADD TO CRATE</span>
                      </>
                    )}
                  </span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
