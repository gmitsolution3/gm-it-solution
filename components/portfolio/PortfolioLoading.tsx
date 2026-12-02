export default function PortfolioLoading() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[24px] border border-line bg-surface-card"
        >
          <div className="aspect-[16/11] animate-pulse bg-card-2" />
          <div className="space-y-3 p-6 sm:p-7">
            <div className="h-5 w-3/4 animate-pulse rounded-lg bg-card-2" />
            <div className="h-4 w-full animate-pulse rounded-lg bg-surface" />
            <div className="h-4 w-5/6 animate-pulse rounded-lg bg-surface" />
            <div className="pt-4">
              <div className="h-4 w-28 animate-pulse rounded-lg bg-card-2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
