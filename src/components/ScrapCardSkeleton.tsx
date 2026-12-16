export function ScrapCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col border border-[#1d222d] bg-[#0d1016]"
    >
      {/* Image placeholder matching 4:3 card geometry */}
      <div className="aspect-[4/3] w-full border-b border-[#1d222d] skeleton-shimmer" />

      <div className="flex flex-1 flex-col p-4">
        <div className="h-3 w-36 rounded-sm skeleton-shimmer" />
        <div className="mt-2.5 h-5 w-4/5 rounded-sm skeleton-shimmer" />
        <div className="mt-2 h-3.5 w-11/12 rounded-sm skeleton-shimmer" />
        <div className="mt-3.5 h-3 w-44 rounded-sm skeleton-shimmer" />

        <div className="mt-4 flex items-center justify-between border-t border-[#1a1f29] pt-3.5">
          <div className="h-6 w-20 rounded-sm skeleton-shimmer" />
          <div className="h-8 w-24 clip-cyber-sm skeleton-shimmer" />
        </div>
      </div>
    </div>
  )
}
