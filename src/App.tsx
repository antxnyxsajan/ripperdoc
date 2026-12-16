import { RotateCcw, SearchX } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FilterBar } from './components/FilterBar'
import { Footer } from './components/Footer'
import { HeroBanner } from './components/HeroBanner'
import { ListingModal } from './components/ListingModal'
import { Navbar } from './components/Navbar'
import { PostListingModal } from './components/PostListingModal'
import { SalvageCrateDrawer } from './components/SalvageCrateDrawer'
import { ScrapCard } from './components/ScrapCard'
import { ScrapCardSkeleton } from './components/ScrapCardSkeleton'
import { INITIAL_SCRAP_LISTINGS } from './data/scrapListings'
import type { SalvageCondition, ScrapCategory, ScrapListing, SortOption } from './types/listing'
import type { OriginPoint } from './utils/origin'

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
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('newest')

  const [isScanning, setIsScanning] = useState(true)
  const scanTimerRef = useRef<number | null>(null)

  const [inspectedListing, setInspectedListing] = useState<ScrapListing | null>(null)
  const [inspectOrigin, setInspectOrigin] = useState<OriginPoint | null>(null)
  const [isPostModalOpen, setIsPostModalOpen] = useState(false)
  const [postOrigin, setPostOrigin] = useState<OriginPoint | null>(null)
  const [isCrateOpen, setIsCrateOpen] = useState(false)

  const triggerSkeletonHandoff = useCallback((durationMs = 200) => {
    if (scanTimerRef.current !== null) {
      window.clearTimeout(scanTimerRef.current)
    }
    setIsScanning(true)
    scanTimerRef.current = window.setTimeout(() => {
      setIsScanning(false)
      scanTimerRef.current = null
    }, durationMs)
  }, [])

  useEffect(() => {
    scanTimerRef.current = window.setTimeout(() => {
      setIsScanning(false)
      scanTimerRef.current = null
    }, 260)
    return () => {
      if (scanTimerRef.current !== null) {
        window.clearTimeout(scanTimerRef.current)
      }
    }
  }, [])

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
  }, [listings, searchQuery, selectedCategory, selectedCondition, showSavedOnly, savedIds, sortBy])

  const crateItems = useMemo(
    () => listings.filter((item) => crateIds.includes(item.id)),
    [listings, crateIds],
  )

  const totalWeightKg = useMemo(
    () => listings.reduce((sum, item) => sum + item.weightKg, 0),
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
    triggerSkeletonHandoff(180)
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedCondition('all')
    setShowSavedOnly(false)
    setSortBy('newest')
    triggerSkeletonHandoff(180)
  }

  const handleResetDemo = () => {
    setListings(INITIAL_SCRAP_LISTINGS)
    setSavedIds([])
    setCrateIds([])
    handleResetFilters()
  }

  return (
    <div className="min-h-screen bg-[#08090c] text-[#e6e8ee] cyber-grid-bg">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        crateCount={crateItems.length}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => {
          setShowSavedOnly((prev) => !prev)
          triggerSkeletonHandoff(160)
        }}
        onOpenCrate={() => setIsCrateOpen(true)}
        onOpenPostModal={(origin) => {
          setPostOrigin(origin)
          setIsPostModalOpen(true)
        }}
      />

      <main>
        <HeroBanner
          totalLots={listings.length}
          totalWeightKg={totalWeightKg}
          onOpenPostModal={(origin) => {
            setPostOrigin(origin)
            setIsPostModalOpen(true)
          }}
          onFilterCategory={(cat) => {
            setSelectedCategory(cat)
            triggerSkeletonHandoff(180)
            const grid = document.getElementById('listings-grid')
            grid?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
        />

        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat)
            triggerSkeletonHandoff(180)
          }}
          categoryCounts={categoryCounts}
          selectedCondition={selectedCondition}
          onSelectCondition={(cond) => {
            setSelectedCondition(cond)
            triggerSkeletonHandoff(160)
          }}
          sortBy={sortBy}
          onSortChange={(sort) => {
            setSortBy(sort)
            triggerSkeletonHandoff(160)
          }}
          resultCount={filteredListings.length}
        />

        {/* Listings Grid with Skeleton Handoff */}
        <section id="listings-grid" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          {isScanning ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: Math.min(6, Math.max(3, filteredListings.length || 6)) }).map(
                (_, idx) => (
                  <ScrapCardSkeleton key={idx} />
                ),
              )}
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="animate-handoff flex flex-col items-center justify-center border border-dashed border-[#242b38] bg-[#0c0f15] px-6 py-16 text-center">
              <SearchX className="mb-3 h-9 w-9 text-[#535c70]" />
              <h2 className="font-display text-lg font-bold text-white">
                NO SALVAGE LOTS MATCH CURRENT FILTER
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-[#8d96a8]">
                Clear your search or reset category filters to browse all Sector-09 hardware lots.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 bg-[#fcee0a] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#08090c] clip-cyber-sm hover:brightness-110"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ScrapCard
                  key={listing.id}
                  listing={listing}
                  isSaved={savedIds.includes(listing.id)}
                  isInCrate={crateIds.includes(listing.id)}
                  onInspect={(item, origin) => {
                    setInspectOrigin(origin)
                    setInspectedListing(item)
                  }}
                  onToggleSave={handleToggleSave}
                  onToggleCrate={handleToggleCrate}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer onResetDemo={handleResetDemo} />

      <ListingModal
        key={inspectedListing?.id ?? 'closed'}
        listing={inspectedListing}
        origin={inspectOrigin}
        isSaved={inspectedListing ? savedIds.includes(inspectedListing.id) : false}
        isInCrate={inspectedListing ? crateIds.includes(inspectedListing.id) : false}
        onClose={() => setInspectedListing(null)}
        onToggleSave={handleToggleSave}
        onToggleCrate={handleToggleCrate}
      />

      <PostListingModal
        isOpen={isPostModalOpen}
        origin={postOrigin}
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
