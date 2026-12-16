import type { SalvageCondition } from '../types/listing'

export const CREDITS_PER_USD = 10

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`
}

export function formatCredits(usdAmount: number): string {
  return `${Math.round(usdAmount * CREDITS_PER_USD).toLocaleString()} ₡`
}

export function formatWeight(weightKg: number): string {
  return `${weightKg.toFixed(2)} KG`
}

export const CONDITION_META: Record<
  SalvageCondition,
  {
    label: string
    shortLabel: string
    badgeClass: string
    dotColor: string
    description: string
  }
> = {
  POWERS_ON_FLAWED: {
    label: 'Powers On // Flawed',
    shortLabel: 'BOOT / FLAWED',
    badgeClass: 'border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff]',
    dotColor: '#00f0ff',
    description: 'Receives power or passes partial POST; screen, hinge, or drive mechanics compromised.',
  },
  PARTS_UNTESTED: {
    label: 'For Parts // Untested',
    shortLabel: 'PARTS / UNTESTED',
    badgeClass: 'border-[#fcee0a]/45 bg-[#fcee0a]/10 text-[#fcee0a]',
    dotColor: '#fcee0a',
    description: 'Sold strictly as donor hardware for IC, optics, motor, or module harvesting.',
  },
  DEAD_METAL_YIELD: {
    label: 'Dead // Metal & PCB Yield',
    shortLabel: 'BRICKED / YIELD',
    badgeClass: 'border-[#ff2a55]/45 bg-[#ff2a55]/10 text-[#ff5a79]',
    dotColor: '#ff2a55',
    description: 'Confirmed non-booting or liquid-damaged; valued for copper, gold fingers, and raw components.',
  },
}
