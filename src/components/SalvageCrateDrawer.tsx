import { CheckCircle2, Package, Trash2, Truck, X } from 'lucide-react'
import { useState } from 'react'
import type { ScrapListing } from '../types/listing'
import { formatCredits, formatUsd, formatWeight } from '../utils/formatters'
import { resolvePublicAsset } from '../utils/assets'
import { HoldConfirmButton } from './ui/HoldConfirmButton'
import { SquashToggle } from './ui/SquashToggle'

interface SalvageCrateDrawerProps {
  isOpen: boolean
  items: ScrapListing[]
  onClose: () => void
  onRemoveItem: (id: string) => void
  onClearCrate: () => void
}

export function SalvageCrateDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearCrate,
}: SalvageCrateDrawerProps) {
  const [dispatchMode, setDispatchMode] = useState<'locker' | 'drone'>('drone')
  const [manifestCode, setManifestCode] = useState<string | null>(null)

  if (!isOpen) return null

  const totalUsd = items.reduce((sum, item) => sum + item.priceUsd, 0)
  const totalWeight = items.reduce((sum, item) => sum + item.weightKg, 0)
  const totalGold = items.reduce((sum, item) => sum + item.goldYieldEstGrams, 0)
  const totalCopper = items.reduce((sum, item) => sum + item.copperYieldEstKg, 0)

  const handleCheckout = () => {
    const code = `DRN-${Math.floor(1000 + Math.random() * 8999)}-RD`
    setManifestCode(code)
    onClearCrate()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Salvage Crate Manifest"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#283040] bg-[#0d1016] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#232834] bg-[#0a0c10] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#00f0ff]" />
            <div>
              <h2 className="font-display text-lg font-bold tracking-wide text-white">
                SALVAGE CRATE
              </h2>
              <p className="font-mono-tech text-[10px] uppercase text-[#7e8799]">
                {items.length} LOTS QUEUED FOR RECOVERY
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setManifestCode(null)
              onClose()
            }}
            aria-label="Close crate drawer"
            className="border border-[#262d3b] bg-[#141821] p-1.5 text-[#9ca5b7] hover:border-[#fcee0a] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {manifestCode && (
            <div className="animate-handoff mb-4 border border-emerald-400/50 bg-emerald-400/10 p-4">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>MANIFEST TRANSMITTED</span>
              </div>
              <p className="mt-1.5 font-mono-tech text-xs text-[#d6f5e5]">
                Dispatch Tracking ID: <strong className="text-[#fcee0a]">{manifestCode}</strong>
              </p>
              <p className="mt-1 text-xs text-[#a5cbb8]">
                {dispatchMode === 'drone'
                  ? 'Courier drone routed to your Sector-09 drop pad. Sellers have been pinged.'
                  : 'Dead-drop locker PIN generated. Hold expires in 24h.'}
              </p>
            </div>
          )}

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-[#242a37] bg-[#10131a]/60 px-6 py-14 text-center">
              <Package className="mb-3 h-8 w-8 text-[#465066]" />
              <div className="font-display text-base font-semibold text-[#c5ccd9]">
                CRATE IS EMPTY
              </div>
              <p className="mt-1 max-w-xs text-xs text-[#7e8799]">
                Claim cracked smartphones, DVD drives, or high-yield boards from the main grid to
                assemble your salvage manifest.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 border border-[#222834] bg-[#12161f] p-3"
                >
                  <img
                    src={resolvePublicAsset(item.image)}
                    alt={item.title}
                    className="h-16 w-20 shrink-0 border border-[#252b38] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-tech text-[10px] text-[#fcee0a]">
                        {item.lotCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="text-[#6e7789] transition-colors hover:text-[#ff2a55]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h3 className="truncate font-display text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center justify-between font-mono-tech text-xs">
                      <span className="text-[#8d96a8]">{formatWeight(item.weightKg)}</span>
                      <span className="font-semibold text-[#00f0ff]">
                        {formatUsd(item.priceUsd)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#232834] bg-[#0a0c10] p-5">
            <div className="mb-3 grid grid-cols-3 gap-2 border border-[#1f2430] bg-[#11151d] p-2.5 font-mono-tech text-[11px]">
              <div>
                <span className="block text-[9px] text-[#727b8e]">PARCEL MASS</span>
                <span className="font-semibold text-white">{formatWeight(totalWeight)}</span>
              </div>
              <div>
                <span className="block text-[9px] text-[#727b8e]">EST. Au</span>
                <span className="font-semibold text-[#fcee0a]">~{totalGold.toFixed(2)} g</span>
              </div>
              <div>
                <span className="block text-[9px] text-[#727b8e]">EST. Cu</span>
                <span className="font-semibold text-[#ff8b42]">~{totalCopper.toFixed(2)} kg</span>
              </div>
            </div>

            {/* Squash Dispatch Mode Toggles */}
            <div className="mb-3 grid grid-cols-2 gap-2">
              <SquashToggle
                active={dispatchMode === 'drone'}
                onClick={() => setDispatchMode('drone')}
                className={`border px-2.5 py-2 font-mono-tech text-[11px] transition-colors ${
                  dispatchMode === 'drone'
                    ? 'border-[#00f0ff] bg-[#00f0ff]/12 text-[#00f0ff]'
                    : 'border-[#252b38] bg-[#12161f] text-[#8d96a8]'
                }`}
              >
                COURIER DRONE
              </SquashToggle>
              <SquashToggle
                active={dispatchMode === 'locker'}
                onClick={() => setDispatchMode('locker')}
                className={`border px-2.5 py-2 font-mono-tech text-[11px] transition-colors ${
                  dispatchMode === 'locker'
                    ? 'border-[#00f0ff] bg-[#00f0ff]/12 text-[#00f0ff]'
                    : 'border-[#252b38] bg-[#12161f] text-[#8d96a8]'
                }`}
              >
                DEAD-DROP LOCKER
              </SquashToggle>
            </div>

            <div className="mb-4 flex items-baseline justify-between">
              <span className="font-mono-tech text-xs text-[#8d96a8]">ESTIMATED TOTAL</span>
              <div className="text-right">
                <div className="font-display text-2xl font-bold text-white">
                  {formatUsd(totalUsd)}
                </div>
                <div className="font-mono-tech text-[11px] text-[#00f0ff]">
                  // {formatCredits(totalUsd)}
                </div>
              </div>
            </div>

            {/* Hold-to-Confirm Primary Transmit CTA */}
            <HoldConfirmButton
              onConfirm={handleCheckout}
              holdDurationMs={1100}
              idleLabel="HOLD TO TRANSMIT MANIFEST"
              holdingLabel="TRANSMITTING..."
              fillClassName="bg-[#00f0ff]/45"
              icon={<Truck className="h-4 w-4" />}
              className="flex w-full items-center justify-center bg-[#fcee0a] py-3 font-display text-sm font-bold uppercase tracking-wider text-[#08090c] clip-cyber-sm hover:brightness-105"
            />
          </div>
        )}
      </aside>
    </div>
  )
}
