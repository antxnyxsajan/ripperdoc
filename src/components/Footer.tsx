import { Cpu } from 'lucide-react'
import { HoldConfirmButton } from './ui/HoldConfirmButton'

interface FooterProps {
  onResetDemo: () => void
}

export function Footer({ onResetDemo }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#1d222d] bg-[#08090c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-xs text-[#697285] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-4 w-4 text-[#fcee0a]" />
          <span className="font-display text-sm font-bold tracking-wider text-white">
            RIPPER<span className="text-[#fcee0a]">DOC</span>
          </span>
          <span className="font-mono-tech text-[11px]">// SECTOR-09 SALVAGE EXCHANGE</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[11px]">
          <span>Placeholder e-waste lots · Li-ion cells removed</span>
          <HoldConfirmButton
            onConfirm={onResetDemo}
            holdDurationMs={900}
            idleLabel="Hold to reset demo"
            holdingLabel="Resetting..."
            fillClassName="bg-[#fcee0a]/25"
            className="border border-[#242b38] bg-[#0d1016] px-2.5 py-1 text-[#8d96a8] transition-colors hover:border-[#fcee0a]/60 hover:text-[#fcee0a]"
          />
        </div>
      </div>
    </footer>
  )
}
