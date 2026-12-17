import { Container } from "@/components/Container";

export default function AboutLoader() {
  return (
    <>
      {/* Hero Skeleton */}
      <section className="relative overflow-hidden bg-surface pt-36 pb-20 max-md:pt-28 max-md:pb-14">
        <Container>
          <div className="mx-auto max-w-3xl animate-pulse space-y-5 text-center">
            <div className="mx-auto h-4 w-28 rounded-full bg-card-2" />
            <div className="mx-auto h-11 w-3/4 rounded-xl bg-card-2" />
            <div className="mx-auto h-5 w-2/3 rounded-lg bg-card-2" />
            <div className="flex justify-center gap-3 pt-2">
              <div className="h-8 w-36 rounded-full bg-surface-card" />
              <div className="h-8 w-36 rounded-full bg-surface-card" />
              <div className="h-8 w-36 rounded-full bg-surface-card" />
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership Card Skeleton */}
      <section className="bg-background py-[clamp(56px,7vw,96px)]">
        <Container>
          <div className="grid items-center gap-8 rounded-[30px] border border-line bg-surface-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11">
            <div className="aspect-[4/4.3] animate-pulse rounded-[22px] bg-card-2 lg:col-span-5" />
            <div className="animate-pulse space-y-4 lg:col-span-7">
              <div className="h-4 w-32 rounded-full bg-card-2" />
              <div className="h-9 w-2/3 rounded-xl bg-card-2" />
              <div className="h-16 w-full rounded-xl bg-surface" />
              <div className="h-24 w-full rounded-xl bg-surface" />
              <div className="aspect-video w-full rounded-[18px] bg-card-2" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
