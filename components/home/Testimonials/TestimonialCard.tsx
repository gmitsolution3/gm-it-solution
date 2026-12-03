import Image from "next/image";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: any;
}) {
  return (
    <div className="w-[82vw] flex-shrink-0 sm:w-[360px] md:w-[400px]">
      <div className="rounded-[22px] border border-line bg-surface-card p-5 sm:p-7 md:p-8">
        <p className="mb-6 text-base leading-relaxed text-card-foreground/80 sm:mb-8 sm:text-lg">
          &ldquo;{testimonial.content}&rdquo;
        </p>

        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border border-border flex-shrink-0">
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground">
              {testimonial.name}
            </h4>

            <p className="text-sm text-muted-foreground">
              {testimonial.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
