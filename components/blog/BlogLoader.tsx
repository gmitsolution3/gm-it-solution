import { Container } from "@/components/Container";

export default function BlogLoader() {
  return (
    <>
      {/* Hero Skeleton */}
      <section className="relative overflow-hidden bg-surface pt-36 pb-16 max-md:pt-28 max-md:pb-12">
        <Container>
          <div className="mx-auto max-w-3xl animate-pulse space-y-5 text-center">
            <div className="mx-auto h-4 w-28 rounded-full bg-card-2" />
            <div className="mx-auto h-11 w-2/3 rounded-xl bg-card-2" />
            <div className="mx-auto h-5 w-1/2 rounded-lg bg-card-2" />
            <div className="mx-auto h-10 w-80 rounded-full bg-surface-card" />
          </div>
        </Container>
      </section>

      {/* Featured & Grid Skeleton */}
      <section className="bg-background py-[clamp(48px,6vw,88px)]">
        <Container>
          <div className="mb-12 grid overflow-hidden rounded-[28px] border border-line bg-surface-card lg:grid-cols-2">
            <div className="aspect-[16/10] animate-pulse bg-card-2 lg:aspect-auto lg:min-h-[340px]" />
            <div className="animate-pulse space-y-4 p-8 sm:p-10">
              <div className="h-5 w-24 rounded-full bg-card-2" />
              <div className="h-8 w-5/6 rounded-xl bg-card-2" />
              <div className="h-4 w-full rounded-lg bg-surface" />
              <div className="h-4 w-4/5 rounded-lg bg-surface" />
              <div className="flex gap-4 pt-4">
                <div className="h-4 w-24 rounded-lg bg-card-2" />
                <div className="h-4 w-24 rounded-lg bg-card-2" />
                <div className="h-4 w-20 rounded-lg bg-card-2" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[24px] border border-line bg-surface-card"
              >
                <div className="aspect-video animate-pulse bg-card-2" />
                <div className="animate-pulse space-y-3 p-6">
                  <div className="h-4 w-20 rounded-full bg-card-2" />
                  <div className="h-5 w-5/6 rounded-lg bg-card-2" />
                  <div className="h-4 w-full rounded-lg bg-surface" />
                  <div className="h-4 w-2/3 rounded-lg bg-surface" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
