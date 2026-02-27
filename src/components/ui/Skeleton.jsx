export function SkeletonLine({ width = 'w-full', height = 'h-4', className = '' }) {
  return <div className={`${width} ${height} rounded-lg shimmer-bg ${className}`} />;
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-soft ${className}`}>
      <SkeletonLine width="w-3/4" height="h-6" className="mb-4" />
      <SkeletonLine width="w-full" height="h-4" className="mb-2" />
      <SkeletonLine width="w-5/6" height="h-4" className="mb-4" />
      <div className="flex gap-2">
        <SkeletonLine width="w-20" height="h-8" />
        <SkeletonLine width="w-24" height="h-8" />
      </div>
    </div>
  );
}

export function SkeletonResult() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Urgency meter skeleton */}
      <div className="bg-white rounded-2xl p-8 shadow-soft">
        <div className="flex justify-center mb-4">
          <div className="w-48 h-28 rounded-full shimmer-bg" />
        </div>
        <SkeletonLine width="w-1/3 mx-auto" height="h-8" className="mb-2" />
        <SkeletonLine width="w-1/2 mx-auto" height="h-4" />
      </div>
      {/* Condition cards */}
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}
