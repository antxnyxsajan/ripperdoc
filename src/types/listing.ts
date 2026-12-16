export type ScrapCategory =
  | 'phones'
  | 'dvd-optics'
  | 'pcb-silicon'
  | 'displays-decks'
  | 'motors-copper'

export type SalvageCondition =
  | 'POWERS_ON_FLAWED'
  | 'PARTS_UNTESTED'
  | 'DEAD_METAL_YIELD'

export interface HarvestSpec {
  label: string
  value: string
}

export interface ScrapListing {
  id: string
  lotCode: string
  title: string
  subtitle: string
  category: ScrapCategory
  condition: SalvageCondition
  priceUsd: number
  weightKg: number
  quantityLabel: string
  image: string
  sector: string
  sellerHandle: string
  sellerRating: number
  verifiedSalvage: boolean
  goldYieldEstGrams: number
  copperYieldEstKg: number
  postedAt: string
  description: string
  harvestableParts: string[]
  diagnostics: HarvestSpec[]
  featured?: boolean
}

export interface CategoryMeta {
  id: ScrapCategory | 'all'
  label: string
  shortCode: string
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'weight-desc' | 'yield-desc'
