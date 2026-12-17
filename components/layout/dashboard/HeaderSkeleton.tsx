export function HeaderRoleSkeleton() {
  return (
    <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-line animate-pulse">
      <div className="h-5 w-14 rounded-full bg-card-2" />
      <div className="h-8 w-8 rounded-lg bg-card-2/80" />
    </div>
  );
}

export function HeaderNotificationsSkeleton() {
  return (
    <div className="space-y-2 p-2 animate-pulse">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-lg bg-surface p-2.5 space-y-1.5">
          <div className="h-3 w-32 rounded bg-card-2" />
          <div className="h-2.5 w-48 rounded bg-card-2/70" />
        </div>
      ))}
    </div>
  );
}
