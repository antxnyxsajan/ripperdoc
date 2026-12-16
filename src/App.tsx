import { RotateCcw, SearchX } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { FilterBar } from './components/FilterBar'
import { Footer } from './components/Footer'
import { HeroBanner } from './components/HeroBanner'
import { ListingModal } from './components/ListingModal'
import { Navbar } from './components/Navbar'
import { PostListingModal } from './components/PostListingModal'
import { SalvageCrateDrawer } from './components/SalvageCrateDrawer'
import { ScrapCard } from './components/ScrapCard'
import { INITIAL_SCRAP_LISTINGS } from './data/scrapListings'
import type { SalvageCondition, ScrapCategory, ScrapListing, SortOption } from './types/listing'

const STORAGE_KEYS = {
  listings: 'ripperdoc_listings_v1',
  saved: 'ripperdoc_saved_v1',
  crate: 'ripperdoc_crate_v1',
}

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function App() {
  const [listings, setListings] = useState<ScrapListing[]>(() =>
    readStoredJson<ScrapListing[]>(STORAGE_KEYS.listings, INITIAL_SCRAP_LISTINGS),
  )
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_KEYS.saved, []),
  )
  const [crateIds, setCrateIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_KEYS.crate, []),
  )

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ScrapCategory | 'all'>('all')
  const [selectedCondition, setSelectedCondition] = useState<SalvageCondition | 'all'>('all')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('newest')

  const [inspectedListing, setInspectedListing] = useState<ScrapListing | null>(null)
  const [isPostModalOpen, setIsPostModalOpen] = useState(false)
  const [isCrateOpen, setIsCrateOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings))
  }, [listings])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.crate, JSON.stringify(crateIds))
  }, [crateIds])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: listings.length }
    for (const item of listings) {
      counts[item.category] = (counts[item.category] ?? 0) + 1
    }
    return counts
  }, [listings])

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const filtered = listings.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false
      if (selectedCondition !== 'all' && item.condition !== selectedCondition) return false
      if (verifiedOnly && !item.verifiedSalvage) return false
      if (showSavedOnly && !savedIds.includes(item.id)) return false

      if (q) {
        const haystack = [
          item.lotCode,
          item.title,
          item.subtitle,
          item.description,
          item.sellerHandle,
          item.sector,
          ...item.harvestableParts,
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.priceUsd - b.priceUsd)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.priceUsd - a.priceUsd)
        break
      case 'weight-desc':
        sorted.sort((a, b) => b.weightKg - a.weightKg)
        break
      case 'yield-desc':
        sorted.sort((a, b) => b.goldYieldEstGrams - a.goldYieldEstGrams)
        break
      case 'newest':
      default:
        break
    }
    return sorted
  }, [listings, searchQuery, selectedCategory, selectedCondition, verifiedOnly, showSavedOnly, savedIds, sortBy])

  const crateItems = useMemo(
    () => listings.filter((item) => crateIds.includes(item.id)),
    [listings, crateIds],
  )

  const totalWeightKg = useMemo(
    () => listings.reduce((sum, item) => sum + item.weightKg, 0),
    [listings],
  )

  const totalGoldGrams = useMemo(
    () => listings.reduce((sum, item) => sum + item.goldYieldEstGrams, 0),
    [listings],
  )

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleToggleCrate = (id: string) => {
    setCrateIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleCreateListing = (newListing: ScrapListing) => {
    setListings((prev) => [newListing, ...prev])
    setSelectedCategory('all')
    setSelectedCondition('all')
    setShowSavedOnly(false)
    setSearchQuery('')
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedCondition('all')
    setVerifiedOnly(false)
    setShowSavedOnly(false)
    setSortBy('newest')
  }

  const handleResetDemo = () => {
    setListings(INITIAL_SCRAP_LISTINGS)
    setSavedIds([])
    setCrateIds([])
    handleResetFilters()
  }

  return (
    <div className="relative min-h-screen bg-[#08090c] text-[#e6e8ee] cyber-grid-bg">
      {/* Subtle fixed CRT scanlines overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.18] scanlines-overlay"
      />

      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        crateCount={crateItems.length}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
        onOpenCrate={() => setIsCrateOpen(true)}
        onOpenPostModal={() => setIsPostModalOpen(true)}
        onResetDemo={handleResetDemo}
        totalLots={listings.length}
      />

      <main className="relative z-10">
        <HeroBanner
          totalLots={listings.length}
          totalWeightKg={totalWeightKg}
          totalGoldGrams={totalGoldGrams}
          onOpenPostModal={() => setIsPostModalOpen(true)}
          onFilterCategory={(cat) => {
            setSelectedCategory(cat)
            const grid = document.getElementById('listings-grid')
            grid?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
        />

        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
          selectedCondition={selectedCondition}
          onSelectCondition={setSelectedCondition}
          verifiedOnly={verifiedOnly}
          onToggleVerifiedOnly={() => setVerifiedOnly((prev) => !prev)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredListings.length}
        />

        {/* Listings Grid */}
        <section id="listings-grid" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          {filteredListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-[#272e3e] bg-[#0e1117]/80 px-6 py-16 text-center">
              <SearchX className="mb-3 h-10 w-10 text-[#535c70]" />
              <h2 className="font-display text-xl font-bold text-white">
                NO SALVAGE LOTS MATCH CURRENT SCAN
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-[#8d96a8]">
                Adjust your category, condition grade, or search keywords to scan the full Sector-09
                e-waste exchange.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 border border-[#fcee0a]/60 bg-[#fcee0a]/10 px-4 py-2 font-mono-tech text-xs font-semibold text-[#fcee0a] hover:bg-[#fcee0a] hover:text-[#08090c]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>RESET SCAN FILTERS</span>
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ScrapCard
                  key={listing.id}
                  listing={listing}
                  isSaved={savedIds.includes(listing.id)}
                  isInCrate={crateIds.includes(listing.id)}
                  onInspect={setInspectedListing}
                  onToggleSave={handleToggleSave}
                  onToggleCrate={handleToggleCrate}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      <ListingModal
        listing={inspectedListing}
        isSaved={inspectedListing ? savedIds.includes(inspectedListing.id) : false}
        isInCrate={inspectedListing ? crateIds.includes(inspectedListing.id) : false}
        onClose={() => setInspectedListing(null)}
        onToggleSave={handleToggleSave}
        onToggleCrate={handleToggleCrate}
      />

      <PostListingModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onCreateListing={handleCreateListing}
      />

      <SalvageCrateDrawer
        isOpen={isCrateOpen}
        items={crateItems}
        onClose={() => setIsCrateOpen(false)}
        onRemoveItem={(id) => setCrateIds((prev) => prev.filter((x) => x !== id))}
        onClearCrate={() => setCrateIds([])}
      />
    </div>
  )
}

export default App
