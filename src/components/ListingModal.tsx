import {
  Bookmark,
  Check,
  Cpu,
  MapPin,
  PackagePlus,
  Send,
  ShieldAlert,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { ScrapListing } from '../types/listing'
import { CONDITION_META, formatCredits, formatUsd, formatWeight } from '../utils/formatters'

interface ListingModalProps {
  listing: ScrapListing | null
  isSaved: boolean
  isInCrate: boolean
  onClose: () => void
  onToggleSave: (id: string) => void
  onToggleCrate: (id: string) => void
}

export function ListingModal({
  listing,
  isSaved,
  isInCrate,
  onClose,
  onToggleSave,
  onToggleCrate,
}: ListingModalProps) {
  const [offerAmount, setOfferAmount] = useState('')
  const [offerNote, setOfferNote] = useState('')
  const [pingSent, setPingSent] = useState<string | null>(null)

  if (!listing) return null

  const cond = CONDITION_META[listing.condition]

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault()
    const bid = offerAmount.trim() ? `$${Number(offerAmount).toFixed(2)}` : formatUsd(listing.priceUsd)
    setPingSent(
      `Encrypted ping transmitted to ${listing.sellerHandle} for ${bid}${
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
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#2d3444] bg-[#0e1117] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Inspector Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#232834] bg-[#0b0d12]/95 px-5 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="border border-[#fcee0a]/60 bg-[#fcee0a]/10 px-2 py-0.5 font-mono-tech text-xs font-bold text-[#fcee0a]">
              DIAGNOSTIC // {listing.lotCode}
            </span>
            <span className="hidden font-mono-tech text-xs text-[#7e8799] sm:inline">
              {listing.sector}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="border border-[#262d3b] bg-[#141821] p-1.5 text-[#9ca5b7] transition-colors hover:border-[#fcee0a] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 p-5 lg:grid-cols-12">
          {/* Left Column: Visual & Telemetry Matrix */}
          <div className="space-y-4 lg:col-span-6">
            <div className="relative overflow-hidden border border-[#232834] bg-[#08090c]">
              <img
                src={listing.image}
                alt={listing.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-tech text-[11px] font-semibold backdrop-blur-md ${cond.badgeClass}`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: cond.dotColor }}
                  />
                  {cond.label}
                </span>
                <span className="border border-[#2b3242] bg-[#08090c]/90 px-2.5 py-1 font-mono-tech text-[11px] text-white">
                  {listing.quantityLabel}
                </span>
              </div>
            </div>

            {/* 4-cell Diagnostics */}
            <div className="grid grid-cols-2 gap-2.5">
              {listing.diagnostics.map((spec) => (
                <div key={spec.label} className="border border-[#212734] bg-[#12161f] p-3">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#727b8e]">
                    {spec.label}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs font-semibold text-white">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Metal Recovery Estimate */}
            <div className="border border-[#212734] bg-[#10131a] p-3.5">
              <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#00f0ff]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Projected Raw Recovery</span>
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
                <div>
                  <span className="block text-[10px] text-[#727b8e]">TOTAL MASS</span>
                  <span className="font-semibold text-white">{formatWeight(listing.weightKg)}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#727b8e]">EST. GOLD (Au)</span>
                  <span className="font-semibold text-[#fcee0a]">
                    ~{listing.goldYieldEstGrams.toFixed(2)} g
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#727b8e]">EST. COPPER (Cu)</span>
                  <span className="font-semibold text-[#ff8b42]">
                    ~{listing.copperYieldEstKg.toFixed(2)} kg
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Details, Parts, Seller & Quick Ping */}
          <div className="flex flex-col lg:col-span-6">
            <h2
              id="inspector-title"
              className="font-display text-2xl font-bold leading-tight text-white"
            >
              {listing.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#9ca5b7]">{listing.subtitle}</p>

            {/* Condition Explanation */}
            <div className="mt-4 flex items-start gap-2.5 border border-[#232834] bg-[#131720] p-3 text-xs text-[#b5bece]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#fcee0a]" />
              <span>{cond.description}</span>
            </div>

            {/* Bench Notes */}
            <div className="mt-4">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#727b8e]">
                Bench Inspection Notes
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#d0d6e3]">
                {listing.description}
              </p>
            </div>

            {/* Harvestable Parts */}
            <div className="mt-4">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#727b8e]">
                Harvestable Components &amp; Yield
              </h3>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {listing.harvestableParts.map((part) => (
                  <li
                    key={part}
                    className="flex items-center gap-2 border border-[#1f2430] bg-[#12161f] px-2.5 py-1.5 font-mono-tech text-[11px] text-[#d9dfeb]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#fcee0a]" />
                    <span className="truncate">{part}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Seller Card */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-[#212734] bg-[#11151d] p-3 font-mono-tech text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{listing.sellerHandle}</span>
                {listing.verifiedSalvage ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#00f0ff]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    VERIFIED
                  </span>
                ) : (
                  <span className="text-[11px] text-[#7e8799]">UNVERIFIED</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-[#fcee0a]">
                  <Star className="h-3 w-3 fill-current" />
                  {listing.sellerRating.toFixed(1)}%
                </span>
                <span className="inline-flex items-center gap-1 text-[#8d96a8]">
                  <MapPin className="h-3 w-3 text-[#ff6b2b]" />
                  {listing.sector}
                </span>
              </div>
            </div>

            {/* Quick Offer / Ping Seller */}
            <form
              onSubmit={handleSendOffer}
              className="mt-4 border border-[#212734] bg-[#0b0d12] p-3"
            >
              <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#727b8e]">
                Direct Comms // Send Counter-Offer or Pickup Note
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  placeholder={`Offer $ (${listing.priceUsd.toFixed(0)})`}
                  className="w-28 border border-[#262d3b] bg-[#12161f] px-2.5 py-1.5 font-mono-tech text-xs text-white placeholder-[#5e6677] focus:border-[#00f0ff] focus:outline-none"
                />
                <input
                  type="text"
                  value={offerNote}
                  onChange={(e) => setOfferNote(e.target.value)}
                  placeholder="Ask about board revision, pickup locker..."
                  className="min-w-[160px] flex-1 border border-[#262d3b] bg-[#12161f] px-2.5 py-1.5 font-mono-tech text-xs text-white placeholder-[#5e6677] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 border border-[#00f0ff]/60 bg-[#00f0ff]/12 px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#00f0ff] transition-colors hover:bg-[#00f0ff] hover:text-[#08090c]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>PING</span>
                </button>
              </div>
              {pingSent && (
                <div className="mt-2 border-l-2 border-[#00f0ff] bg-[#00f0ff]/8 px-2.5 py-1.5 font-mono-tech text-[11px] text-[#9ff7ff]">
                  {pingSent}
                </div>
              )}
            </form>

            {/* Modal Action Footer */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#232834] pt-4">
              <div>
                <div className="font-display text-2xl font-bold text-white">
                  {formatUsd(listing.priceUsd)}
                </div>
                <div className="font-mono-tech text-xs text-[#00f0ff]">
                  // {formatCredits(listing.priceUsd)}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleSave(listing.id)}
                  className={`inline-flex items-center gap-1.5 border px-3.5 py-2.5 font-mono-tech text-xs transition-colors ${
                    isSaved
                      ? 'border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff]'
                      : 'border-[#2a3140] bg-[#141821] text-[#c5ccd9] hover:border-white hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'SAVED' : 'SAVE'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleCrate(listing.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider clip-cyber-sm transition-all ${
                    isInCrate
                      ? 'border border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff]'
                      : 'bg-[#fcee0a] text-[#08090c] hover:brightness-110'
                  }`}
                >
                  {isInCrate ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>IN SALVAGE CRATE</span>
                    </>
                  ) : (
                    <>
                      <PackagePlus className="h-4 w-4" />
                      <span>ADD TO CRATE</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
