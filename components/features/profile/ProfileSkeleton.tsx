import { Card } from "@/components/ui/card";

export function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-4 w-24 rounded bg-card-2" />
        <div className="h-8 w-52 rounded-lg bg-card-2" />
        <div className="h-4 w-72 rounded bg-card-2/80" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 rounded-2xl border-line bg-surface-card h-72" />
        <Card className="lg:col-span-2 p-6 rounded-2xl border-line bg-surface-card h-72" />
      </div>
    </div>
  );
}
