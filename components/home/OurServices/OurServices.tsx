import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import { servicesData } from "@/data/services";

export default function OurServices() {
  return (
    <section
      className="relative bg-surface py-[clamp(72px,8vw,112px)]"
      id="services"
    >
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-[22px] inline-flex items-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
              What we build
            </span>
            <h2 className="m-0 font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Solutions built around
              <br />
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                your business
              </span>
            </h2>
          </div>
          <ActionButton
            href="/services"
            variant="outline"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            All Services
          </ActionButton>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="group flex min-w-0 flex-col justify-between no-underline"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-xl border border-line bg-surface-card text-brand shadow-xs transition-all duration-300 ease-brand group-hover:scale-105 group-hover:border-brand/35 group-hover:bg-brand group-hover:text-white group-hover:shadow-brand">
                    <service.icon
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-2 px-3 py-[5px] text-[0.78rem] font-medium text-heading transition-colors duration-300 group-hover:border-brand/35 group-hover:text-brand">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-heading text-[1.25rem] font-bold leading-[1.3] tracking-[-0.02em] text-heading transition-colors duration-300 group-hover:text-brand">
                  {service.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[0.95rem] leading-[1.6] text-body">
                  {service.description}
                </p>
              </div>

              <div className="relative mt-5 flex items-center justify-between border-t border-line pt-4 after:absolute after:-top-px after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 after:ease-brand group-hover:after:scale-x-100">
                <span className="inline-flex items-center gap-2 font-heading font-medium text-heading transition-colors duration-300 group-hover:text-brand">
                  Explore capability
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
