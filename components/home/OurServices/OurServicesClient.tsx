"use client";

import { ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import { IService } from "@/types";

interface ServicesClientProps {
  services: IService[];
}

const ServicesClient = ({ services }: ServicesClientProps) => {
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
              <span className="text-hl-text">your business</span>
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

        {services.length === 0 ? (
          <div className="py-12 text-center">
            <FolderOpen className="mx-auto mb-3 h-10 w-10 text-[#086FB3]" />
            <h3 className="font-heading text-[1.25rem] font-bold leading-[1.3] tracking-[-0.02em] text-heading">
              No Services Available
            </h3>
            <p>We&apos;re currently updating our service offerings.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service._id || index}
                href="/services"
                className="group flex flex-col justify-between no-underline"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="relative size-12 overflow-hidden">
                      {service.icon ? (
                        <Image
                          src={service.icon}
                          alt={service.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-sm font-bold">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-2 px-3 py-[5px] text-[0.78rem] font-medium text-heading">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-heading text-[1.25rem] font-bold leading-[1.3] tracking-[-0.02em] text-heading">
                    {service.title}
                  </h3>
                  <p className="line-clamp-3">{service.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="inline-flex items-center gap-2 font-heading font-medium text-heading">
                    Explore capability
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-[5px]"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default ServicesClient;
