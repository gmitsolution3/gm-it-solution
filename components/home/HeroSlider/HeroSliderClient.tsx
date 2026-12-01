"use client";

import Link from "next/link";
import { ActionButton } from "@/components/ActionButton";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  CheckCheck,
  CheckCircle2,
  Clock,
  Cpu,
  FilePlus2,
  Globe,
  Layers,
  Mail,
  Send,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

import { ISlider } from "@/types";

interface HeroSliderClientProps {
  sliders: ISlider[];
}

const HeroSliderClient = ({ sliders }: HeroSliderClientProps) => {
  const firstSlide = sliders[0];
  const description =
    firstSlide?.description ||
    "We design and engineer custom web platforms, mobile apps, and automated workflows that help ambitious teams ship faster and scale without busywork.";
  const ctaPrimary = firstSlide?.ctaPrimary || "Explore Services";
  const ctaSecondary = firstSlide?.ctaSecondary || "Book a Free Strategy Call";

  return (
    <section className="hero-cc">
      <span className="grid-bg" aria-hidden="true" />

      {/* Decorative floating cards (wide screens) */}
      <div className="hero-deco" aria-hidden="true">
        <div className="hero-deco__apps hero-s__float">
          <span className="hero-deco__app hero-deco__app--1">
            <Mail className="w-4 h-4" />
          </span>
          <span className="hero-deco__app hero-deco__app--2">
            <Layers className="w-4 h-4" />
          </span>
          <span className="hero-deco__app hero-deco__app--3">
            <Calendar className="w-4 h-4" />
          </span>
          <svg className="hero-deco__path" viewBox="0 0 200 90">
            <path d="M10 20 C 80 20, 90 80, 190 70" />
          </svg>
        </div>

        <div className="hero-deco__card hero-deco__card--lead hero-s__float">
          <div className="hero-deco__row">
            <span className="person__av av-a">GM</span>
            <span>
              <b>Sprint shipped</b>
              v2.4 · Production API
            </span>
          </div>
          <div className="hero-deco__meter">
            <span />
          </div>
          <div className="hero-deco__row hero-deco__row--split">
            <span>Uptime 99.9%</span>
            <span className="hero-deco__hot">Live</span>
          </div>
        </div>

        <div className="hero-deco__card hero-deco__card--hours hero-s__float">
          <span className="hero-deco__label">Projects delivered</span>
          <div className="hero-deco__row hero-deco__row--split">
            <b className="hero-deco__big">100+</b>
            <span className="hero-deco__up">+50 clients</span>
          </div>
          <div className="hero-deco__bars">
            <span className="h-35" />
            <span className="h-50" />
            <span className="h-35" />
            <span className="h-65" />
            <span className="h-50" />
            <span className="h-80" />
            <span className="h-full" />
          </div>
        </div>

        <div className="hero-deco__pill hero-s__float">
          <CheckCircle2 className="w-4 h-4" />
          Release #104 deployed
        </div>

        <div className="hero-deco__chip hero-s__float">
          <Cpu className="w-5 h-5" />
        </div>
      </div>

      {/* Main Centered Hero Content */}
      <div className="wrap hero-cc__content">
        <span className="eyebrow reveal">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Software &amp; Digital Engineering Agency
        </span>

        <h1 className="reveal d-1">
          Build the <span className="serif">software.</span>
          <br />
          <span className="grad-text">Scale the business.</span>
        </h1>

        <p className="lead-text reveal d-2">{description}</p>

        <div className="hero-cc__buttons reveal d-3">
          <ActionButton
            href="/contact"
            className="max-[420px]:w-full max-[420px]:justify-between"
          >
            {ctaSecondary}
          </ActionButton>
          <ActionButton
            href="#services"
            variant="outline"
            icon={<ArrowDown className="w-4 h-4" />}
            className="max-[420px]:w-full max-[420px]:justify-between"
          >
            {ctaPrimary}
          </ActionButton>
          <span className="doodle" aria-hidden="true">
            <svg viewBox="0 0 74 46">
              <path d="M70 6 C 52 30, 30 40, 8 36" />
              <path d="M18 28 L8 36 L19 42" />
            </svg>
            <span>Free 30-min call</span>
          </span>
        </div>

        <div className="hero-cc__trust reveal d-3">
          <span className="stars" aria-hidden="true">
            ★★★★★
          </span>
          <span>
            <strong>Rated 4.9/5</strong> by 50+ businesses worldwide
          </span>
        </div>

        {/* Automara-Style Control Center Showcase */}
        <div
          className="console reveal"
          role="region"
          aria-label="GM IT Solution delivery workflow"
        >
          <div className="console__bar" aria-hidden="true">
            <span className="console__dots">
              <span />
              <span />
              <span />
            </span>
            <span className="console__title">
              GM IT Control Center · Product Engineering Pipeline
            </span>
            <span className="pill">
              <span className="dot" />
              Shipping live
            </span>
          </div>

          <div className="console__body" aria-hidden="true">
            {/* Left Sidebar */}
            <div className="console__side">
              <span className="console__label">Core Capabilities</span>
              <div className="agent-item is-active">
                <span className="ico ico--grad">
                  <Globe className="w-4 h-4" />
                </span>
                <span>
                  Web Platforms<small>Next.js &amp; Cloud</small>
                </span>
                <span className="dot" />
              </div>
              <div className="agent-item">
                <span className="ico">
                  <Smartphone className="w-4 h-4" />
                </span>
                <span>
                  Mobile Apps<small>iOS &amp; Android</small>
                </span>
                <span className="dot" />
              </div>
              <div className="agent-item">
                <span className="ico">
                  <Layers className="w-4 h-4" />
                </span>
                <span>
                  UI/UX Systems<small>Figma to Code</small>
                </span>
                <span className="dot" />
              </div>
              <div className="agent-item">
                <span className="ico">
                  <Cpu className="w-4 h-4" />
                </span>
                <span>
                  Automation<small>ERP &amp; Workflows</small>
                </span>
                <span className="dot" />
              </div>
              <div className="console__usage">
                Projects delivered
                <strong>100+</strong>
                <div className="meter">
                  <span />
                </div>
              </div>
            </div>

            {/* Center Animated SVG Graph */}
            <div className="canvas">
              <svg
                className="canvas__svg"
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="pulseGrad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0" stopColor="#086FB3" />
                    <stop offset="1" stopColor="#229EDA" />
                  </linearGradient>
                </defs>
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__line"
                  d="M200 123 C 200 260, 500 160, 500 280"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__line"
                  d="M500 280 C 500 160, 800 250, 800 112"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__line"
                  d="M500 280 C 500 400, 220 330, 220 459"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__line"
                  d="M500 280 C 500 400, 780 330, 780 448"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__pulse"
                  d="M200 123 C 200 260, 500 160, 500 280"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__pulse canvas__pulse--2"
                  d="M500 280 C 500 160, 800 250, 800 112"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__pulse canvas__pulse--3"
                  d="M500 280 C 500 400, 780 330, 780 448"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  className="canvas__pulse"
                  d="M500 280 C 500 400, 220 330, 220 459"
                />
              </svg>

              <div className="node node--trigger">
                <div className="node__head">
                  <span className="ico">
                    <FilePlus2 className="w-3.5 h-3.5" />
                  </span>
                  Project Brief
                </div>
                <div className="node__meta">
                  <span>Scope</span>
                  <span>Day 1</span>
                </div>
              </div>

              <div className="node node--agent">
                <div className="node__head">
                  <span className="ico ico--grad">
                    <Cpu className="w-3.5 h-3.5" />
                  </span>
                  GM IT · Core Team
                </div>
                <div className="node__thinking">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="node__meta">
                  <span>Architecture</span>
                  <span>Ready</span>
                </div>
              </div>

              <div className="node node--crm">
                <div className="node__head">
                  <span className="ico">
                    <Layers className="w-3.5 h-3.5" />
                  </span>
                  UI/UX System
                </div>
                <div className="node__meta">
                  <span>Approved</span>
                  <span>✓</span>
                </div>
              </div>

              <div className="node node--mail">
                <div className="node__head">
                  <span className="ico">
                    <Send className="w-3.5 h-3.5" />
                  </span>
                  Full-Stack Build
                </div>
                <div className="node__meta">
                  <span>QA Passed</span>
                  <span>✓</span>
                </div>
              </div>

              <div className="node node--cal">
                <div className="node__head">
                  <span className="ico">
                    <Calendar className="w-3.5 h-3.5" />
                  </span>
                  Cloud Launch
                </div>
                <div className="node__meta">
                  <span>On Schedule</span>
                  <span>✓</span>
                </div>
              </div>

              <div className="toast toast--qualified">
                <Zap className="w-4 h-4" />
                <span>
                  100+ Projects
                  <small>5+ years running</small>
                </span>
              </div>

              <div className="toast toast--saved">
                <Clock className="w-4 h-4" />
                <span>
                  50+ Clients
                  <small>4.9/5 average</small>
                </span>
              </div>
            </div>

            {/* Right Live Log */}
            <div className="console__log">
              <div className="console__log-head">
                Recent milestones
                <span className="pill">
                  <span className="dot" />
                  Live
                </span>
              </div>
              <div className="log-viewport">
                <div className="log-track">
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>Fintech Portal v2</b>Next.js + Stripe API
                    </span>
                    <time>2d</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>Logistics Mobile App</b>iOS &amp; Android release
                    </span>
                    <time>5d</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>ERP Automation</b>40 hrs/wk saved
                    </span>
                    <time>1w</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>Healthcare Booking</b>99.98% uptime
                    </span>
                    <time>2w</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>E-Commerce Suite</b>+180% conversion
                    </span>
                    <time>3w</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>Fintech Portal v2</b>Next.js + Stripe API
                    </span>
                    <time>2d</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>Logistics Mobile App</b>iOS &amp; Android release
                    </span>
                    <time>5d</time>
                  </div>
                  <div className="log-item">
                    <CheckCheck className="w-4 h-4" />
                    <span>
                      <b>ERP Automation</b>40 hrs/wk saved
                    </span>
                    <time>1w</time>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSliderClient;
