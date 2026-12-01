"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, FolderOpen } from "lucide-react";

import { ActionButton } from "@/components/ActionButton";
import { IPortfolioItem } from "@/types";

interface FeaturedProjectsClientProps {
  portfolios: IPortfolioItem[];
}

const FeaturedProjectsClient = ({
  portfolios,
}: FeaturedProjectsClientProps) => {
  return (
    <section className="sec" id="case-studies">
      <div className="wrap">
        <div className="sec-head">
          <div className="reveal">
            <span className="eyebrow">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              Case Studies
            </span>
            <h2>
              Real results from{" "}
              <span className="serif scribble">
                real clients
                <svg
                  viewBox="0 0 200 70"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    vectorEffect="non-scaling-stroke"
                    d="M14 42 C 8 14, 186 4, 192 34 C 198 62, 36 72, 12 46 C 2 34, 44 12, 124 10"
                  />
                </svg>
              </span>
            </h2>
          </div>
          <div className="reveal d-1">
            <ActionButton
              href="/portfolio"
              variant="outline"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              All Projects
            </ActionButton>
          </div>
        </div>

        {!portfolios.length ? (
          <div className="card-x text-center py-12">
            <FolderOpen className="w-10 h-10 mx-auto mb-3 text-[#086FB3]" />
            <h3>No Featured Projects Yet</h3>
            <p>We&apos;re curating our latest work. Browse our portfolio soon.</p>
          </div>
        ) : (
          <div className="cases">
            {portfolios.slice(0, 3).map((project, index) => (
              <article key={project._id || index} className="reveal">
                <Link
                  href={project.url || "/portfolio"}
                  target={project.url ? "_blank" : undefined}
                  rel={project.url ? "noopener noreferrer" : undefined}
                  className="case-card"
                >
                  <div className="case-card__img">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                    {project.category && (
                      <span className="pill">{project.category}</span>
                    )}
                    <span className="case-card__client">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className="case-card__body">
                    <span className="case-card__num">Live</span>
                    <h3>{project.title}</h3>
                    <p className="text-sm text-[var(--text)] line-clamp-2 mb-4">
                      {project.description}
                    </p>
                    <span className="link-x">
                      View Project
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProjectsClient;
