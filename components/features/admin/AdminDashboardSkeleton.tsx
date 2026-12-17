import { Card } from "@/components/ui/card";

export function AdminDashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-card-2" />
          <div className="h-8 w-64 rounded-lg bg-card-2" />
          <div className="h-4 w-80 rounded bg-card-2/80" />
        </div>
        <div className="h-10 w-64 rounded-full bg-card-2" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Card key={i} className="p-5 rounded-2xl border-line bg-surface-card">
            <div className="flex items-center justify-between mb-4">
              <div className="h-4 w-24 rounded bg-card-2" />
              <div className="h-9 w-9 rounded-xl bg-card-2" />
            </div>
            <div className="h-8 w-16 rounded bg-card-2 mb-2" />
            <div className="h-3 w-36 rounded bg-card-2/80" />
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-6 rounded-2xl border-line bg-surface-card h-80" />
        <Card className="p-6 rounded-2xl border-line bg-surface-card h-80" />
      </div>
    </div>
  );
}
