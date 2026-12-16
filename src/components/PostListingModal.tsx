import { ImagePlus, Plus, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../data/scrapListings'
import type { SalvageCondition, ScrapCategory, ScrapListing } from '../types/listing'
import { computeModalTransformOrigin } from '../utils/origin'
import type { OriginPoint } from '../utils/origin'
import { resolvePublicAsset } from '../utils/assets'
import { MagneticButton } from './ui/MagneticButton'

interface PostListingModalProps {
  isOpen: boolean
  origin: OriginPoint | null
  onClose: () => void
  onCreateListing: (listing: ScrapListing) => void
}

const IMAGE_PRESETS = [
  { label: 'Cracked Smartphones', path: '/images/scrap-smartphones.jpg' },
  { label: 'Disassembled DVD Player', path: '/images/scrap-dvd-player.jpg' },
  { label: 'Flagship Phone Donor', path: '/images/scrap-flagship-phone.jpg' },
  { label: 'Server Blade & RAM', path: '/images/scrap-server-ram.jpg' },
  { label: 'GPU Heatsink & PCB', path: '/images/scrap-gpu-salvage.jpg' },
  { label: 'Flip & Feature Phones', path: '/images/scrap-flip-phones.jpg' },
  { label: 'DVD / VCR Combo Deck', path: '/images/scrap-vcr-combo.jpg' },
  { label: 'Motors & Copper Coils', path: '/images/scrap-motors-copper.jpg' },
  { label: 'Wi-Fi Routers & RF', path: '/images/scrap-routers-rf.jpg' },
  { label: 'Portable CD & Handheld', path: '/images/scrap-walkman-handheld.jpg' },
]

export function PostListingModal({
  isOpen,
  origin,
  onClose,
  onCreateListing,
}: PostListingModalProps) {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState<ScrapCategory>('phones')
  const [condition, setCondition] = useState<SalvageCondition>('PARTS_UNTESTED')
  const [priceUsd, setPriceUsd] = useState('35')
  const [weightKg, setWeightKg] = useState('1.4')
  const [quantityLabel, setQuantityLabel] = useState('3 UNITS')
  const [sector, setSector] = useState('KABUKI // SUB-LEVEL 02')
  const [sellerHandle, setSellerHandle] = useState('@STREET_SALVAGER')
  const [partsInput, setPartsInput] = useState('Logic Board, Optical Sensor, Copper Shield')
  const [description, setDescription] = useState('')
  const [selectedImage, setSelectedImage] = useState(IMAGE_PRESETS[0].path)
  const [customImageUrl, setCustomImageUrl] = useState('')
  const [error, setError] = useState('')
  const [transformOrigin, setTransformOrigin] = useState('center center')

  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!isOpen) return
    setTransformOrigin(computeModalTransformOrigin(origin, panelRef.current))
  }, [isOpen, origin])

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Enter a scrap lot title before broadcasting.')
      return
    }
    const parsedPrice = Math.max(1, Number(priceUsd) || 15)
    const parsedWeight = Math.max(0.1, Number(weightKg) || 1.0)
    const parts = partsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const codeNum = Math.floor(1000 + Math.random() * 8999)
    const newListing: ScrapListing = {
      id: `lot-rd-${Date.now()}`,
      lotCode: `RD-${codeNum}`,
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        'Street-salvaged electronic lot ready for tear-down and component harvest.',
      category,
      condition,
      priceUsd: parsedPrice,
      weightKg: parsedWeight,
      quantityLabel: quantityLabel.trim().toUpperCase() || '1 LOT',
      image: customImageUrl.trim() || selectedImage,
      sector: sector.trim().toUpperCase() || 'SECTOR-09 // LOCKER',
      sellerHandle: sellerHandle.trim().startsWith('@')
        ? sellerHandle.trim().toUpperCase()
        : `@${(sellerHandle.trim() || 'RIPPER_USER').toUpperCase()}`,
      sellerRating: 100.0,
      verifiedSalvage: true,
      goldYieldEstGrams: Number((parsedWeight * 0.24).toFixed(2)),
      copperYieldEstKg: Number((parsedWeight * 0.35).toFixed(2)),
      postedAt: 'Just now',
      featured: true,
      description:
        description.trim() ||
        'Freshly posted local scrap drop. Inspected visually on bench; sold as-is for parts harvesting, solder practice, or precious-metal reclaim.',
      harvestableParts: parts.length > 0 ? parts : ['Donor PCB', 'Enclosure Chassis', 'Wiring Harness'],
      diagnostics: [
        { label: 'LOT WEIGHT', value: `${parsedWeight.toFixed(2)} KG` },
        { label: 'SOURCE', value: 'USER DROP' },
        { label: 'LI-ION CELLS', value: 'CLEARED' },
        { label: 'STATUS', value: 'READY FOR PICKUP' },
      ],
    }

    onCreateListing(newListing)
    setTitle('')
    setSubtitle('')
    setDescription('')
    setCustomImageUrl('')
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-modal-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        style={{ transformOrigin }}
        className="animate-origin-pop max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#2d3444] bg-[#0e1117]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#232834] bg-[#0b0d12]/95 px-5 py-3.5">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#fcee0a]">
              NETWORK UPLINK // NEW DROP
            </div>
            <h2 id="post-modal-title" className="font-display text-xl font-bold text-white">
              POST ELECTRONIC SCRAP LOT
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="border border-[#262d3b] bg-[#141821] p-1.5 text-[#9ca5b7] hover:border-[#fcee0a] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <div className="border border-[#ff2a55]/60 bg-[#ff2a55]/12 px-3 py-2 font-mono-tech text-xs text-[#ff8fa3]">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Lot Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 4x Dead Samsung Phones + Sony DVD Drive"
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 text-sm text-white placeholder-[#5a6273] focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Short Summary / Fault Note
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Cracked glass, power rails intact, great for laser & IC harvest"
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 text-sm text-white placeholder-[#5a6273] focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ScrapCategory)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Salvage Grade
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as SalvageCondition)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              >
                <option value="POWERS_ON_FLAWED">Powers On // Flawed</option>
                <option value="PARTS_UNTESTED">For Parts // Untested</option>
                <option value="DEAD_METAL_YIELD">Dead // Metal &amp; PCB Yield</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Asking Price (USD)
              </label>
              <input
                type="number"
                min="1"
                step="0.5"
                value={priceUsd}
                onChange={(e) => setPriceUsd(e.target.value)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                  Weight (KG)
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.05"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                  Quantity
                </label>
                <input
                  type="text"
                  value={quantityLabel}
                  onChange={(e) => setQuantityLabel(e.target.value)}
                  placeholder="3 UNITS"
                  className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Seller Handle
              </label>
              <input
                type="text"
                value={sellerHandle}
                onChange={(e) => setSellerHandle(e.target.value)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Pickup Sector / Node
              </label>
              <input
                type="text"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Harvestable Parts (comma-separated)
              </label>
              <input
                type="text"
                value={partsInput}
                onChange={(e) => setPartsInput(e.target.value)}
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 font-mono-tech text-xs text-white focus:border-[#fcee0a] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 flex items-center gap-1.5 font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                <ImagePlus className="h-3.5 w-3.5 text-[#00f0ff]" />
                <span>Bench Photo Preset (or custom URL below)</span>
              </label>
              <div className="grid grid-cols-5 gap-2">
                {IMAGE_PRESETS.map((preset) => {
                  const active = selectedImage === preset.path && !customImageUrl.trim()
                  return (
                    <button
                      key={preset.path}
                      type="button"
                      onClick={() => {
                        setSelectedImage(preset.path)
                        setCustomImageUrl('')
                      }}
                      title={preset.label}
                      className={`group relative overflow-hidden border ${active
                        ? 'border-[#fcee0a] ring-1 ring-[#fcee0a]'
                        : 'border-[#252b38] opacity-75 hover:opacity-100'
                        }`}
                    >
                      <img
                        src={resolvePublicAsset(preset.path)}
                        alt={preset.label}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </button>
                  )
                })}
              </div>
              <input
                type="url"
                value={customImageUrl}
                onChange={(e) => setCustomImageUrl(e.target.value)}
                placeholder="Optional custom image URL (https://...)"
                className="mt-2 w-full border border-[#262d3b] bg-[#12161f] px-3 py-1.5 font-mono-tech text-xs text-white placeholder-[#5a6273] focus:border-[#00f0ff] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#8d96a8]">
                Full Inspection Notes
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe known damage, pulled components, board revisions, or test results..."
                className="w-full border border-[#262d3b] bg-[#12161f] px-3 py-2 text-sm text-white placeholder-[#5a6273] focus:border-[#fcee0a] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#232834] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#2a3140] bg-[#141821] px-4 py-2 font-mono-tech text-xs text-[#a0a8b8] hover:text-white"
            >
              CANCEL
            </button>
            <MagneticButton
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#fcee0a] px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#08090c] clip-cyber-sm hover:brightness-110"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              <span>BROADCAST LISTING</span>
            </MagneticButton>
          </div>
        </form>
      </div>
    </div>
  )
}
