import { Cpu, ShieldAlert } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-14 border-t border-[#232834] bg-[#0a0c10]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[#fcee0a]" />
            <span className="font-display text-lg font-bold tracking-wider text-white">
              RIPPER<span className="text-[#fcee0a]">DOC</span>
            </span>
            <span className="font-mono-tech text-[10px] text-[#00f0ff]">// SECTOR-09</span>
          </div>
          <p className="mt-1 text-xs text-[#7e8799]">
            Peer-to-peer electronic salvage exchange for donor boards, optics, displays, and raw
            copper recovery.
          </p>
        </div>

        <div className="flex items-center gap-2 border border-[#222834] bg-[#10131a] px-3 py-2 font-mono-tech text-[11px] text-[#9ca5b7]">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#ff6b2b]" />
          <span>Demo marketplace // Placeholder salvage listings · Li-ion cells stripped</span>
        </div>
      </div>
    </footer>
  )
}
