"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderOpen, Layers } from "lucide-react";

import { ActionButton } from "@/components/ActionButton";
import { IService } from "@/types";

interface ServicesClientProps {
  services: IService[];
}

const ServicesClient = ({ services }: ServicesClientProps) => {
  return (
    <section className="sec sec--surface" id="services">
      <div className="wrap">
        <div className="sec-head">
          <div className="reveal">
            <span className="eyebrow">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              What we build
            </span>
            <h2>
              Solutions built around{" "}
              <span className="serif grad-text">your business</span>
            </h2>
          </div>
          <div className="reveal d-1">
            <ActionButton
              href="/services"
              variant="outline"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              All Services
            </ActionButton>
          </div>
        </div>

        {services.length === 0 ? (
          <div className="card-x text-center py-12">
            <FolderOpen className="w-10 h-10 mx-auto mb-3 text-[#086FB3]" />
            <h3>No Services Available</h3>
            <p>We&apos;re currently updating our service offerings.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <Link
                key={service._id || index}
                href="/services"
                className="card-x reveal"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="card-x__ico" style={{ overflow: "hidden", position: "relative" }}>
                      {service.icon ? (
                        <Image
                          src={service.icon}
                          alt={service.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="font-bold text-sm">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <span className="pill">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p className="line-clamp-3">{service.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--line)] flex items-center justify-between">
                  <span className="link-x">
                    Explore capability
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesClient;
