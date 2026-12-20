"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/Container";

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.75c0-.87.29-1.5 1.54-1.5H16.6V4.6c-.27-.04-1.2-.1-2.28-.1-2.26 0-3.82 1.38-3.82 3.9v2.1H8v3h2.5V21h3Z" />
    </svg>
  );
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  );
}

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Career", path: "/career" },
];

const serviceLinks = [
  { name: "Web Development", path: "/services#web" },
  { name: "Mobile Apps", path: "/services#mobile" },
  { name: "UI/UX Design", path: "/services#design" },
  { name: "Digital Marketing", path: "/services#marketing" },
  { name: "Business Automation", path: "/services#automation" },
];

const resourceLinks = [
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms-and-condition" },
];

const socialLinks = [
  {
    icon: LinkedinGlyph,
    href: "https://www.linkedin.com/company/gmitsolution",
    label: "LinkedIn",
  },
  {
    icon: XGlyph,
    href: "https://x.com",
    label: "X",
  },
  {
    icon: FacebookGlyph,
    href: "https://www.facebook.com/gmitsolution.net",
    label: "Facebook",
  },
  {
    icon: InstagramGlyph,
    href: "https://www.instagram.com/gmitsolution",
    label: "Instagram",
  },
];

const footerLinkClass =
  "relative inline-block w-fit pb-0.5 transition-colors hover:text-brand after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 after:ease-brand hover:after:scale-x-100";

const FooterComponent = () => {
  const [email, setEmail] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatusMsg("Please enter a valid email address.");
      return;
    }
    setStatusMsg("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <footer className="overflow-x-clip border-t border-line bg-surface pt-[clamp(48px,5vw,72px)] pb-6 text-body">
      <Container>
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1.6fr] gap-10 max-[1199.98px]:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-8">
          {/* Column 1: Brand & Social */}
          <div className="max-[1199.98px]:col-span-3 max-md:col-span-2 max-sm:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-heading text-[1.45rem] font-bold tracking-[-0.04em] text-heading"
              aria-label="GM IT Solution home"
            >
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={120}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-[22px] mb-6 max-w-[340px]">
              We design and engineer web platforms, mobile apps, and automation
              systems for growing businesses worldwide.
            </p>
            <div className="flex flex-wrap gap-2 max-w-[320px]">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface-card/80 px-3.5 py-1.5 text-xs font-medium text-body transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                >
                  <social.icon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h2 className="mb-[22px] font-heading text-[1.05rem] font-semibold tracking-[-0.01em] text-heading">
              Company
            </h2>
            <ul className="grid gap-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={footerLinkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h2 className="mb-[22px] font-heading text-[1.05rem] font-semibold tracking-[-0.01em] text-heading">
              Services
            </h2>
            <ul className="grid gap-3">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={footerLinkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h2 className="mb-[22px] font-heading text-[1.05rem] font-semibold tracking-[-0.01em] text-heading">
              Resources
            </h2>
            <ul className="grid gap-3">
              {resourceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={footerLinkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Newsletter & Contact */}
          <div className="max-[1199.98px]:col-span-3 max-md:col-span-2 max-sm:col-span-1">
            <h2 className="mb-[22px] font-heading text-[1.05rem] font-semibold tracking-[-0.01em] text-heading">
              Stay Updated
            </h2>
            <p className="text-sm">
              Get engineering insights and product updates—no spam.
            </p>
            <form
              className="mt-[18px] flex gap-1.5 rounded-full border border-line-strong bg-surface-card p-1.5"
              onSubmit={handleSubscribe}
              noValidate
            >
              <label className="sr-only" htmlFor="footerNewsEmail">
                Email address
              </label>
              <input
                id="footerNewsEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="min-w-0 flex-grow border-0 bg-transparent px-4 text-heading placeholder:text-subtle focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid size-[46px] shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-[image:var(--grad)] text-[1.2rem] text-white transition-opacity hover:opacity-90"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {statusMsg && (
              <p
                className={`mt-2 min-h-6 text-[0.85rem] ${
                  statusMsg.startsWith("Thanks")
                    ? "text-success"
                    : "text-danger"
                }`}
                aria-live="polite"
              >
                {statusMsg}
              </p>
            )}
            <div className="mt-4 space-y-2 text-xs text-body">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#086FB3] shrink-0" />
                <span>gmitsolution.net@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#086FB3] shrink-0" />
                <a
                  href="tel:+8801898796506"
                  className="transition-colors hover:text-brand"
                >
                  +880 1898-796506
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#086FB3] shrink-0 mt-0.5" />
                <span>H-18, R-4/A, Block C/1, Sector-15, Uttara-1230, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-7 select-none overflow-hidden whitespace-nowrap bg-[linear-gradient(180deg,color-mix(in_srgb,var(--primary)_22%,transparent),transparent)] bg-clip-text text-center font-heading text-[clamp(1.75rem,8.8vw,6.75rem)] font-extrabold leading-[0.92] tracking-[-0.07em] text-transparent"
          aria-hidden="true"
        >
          GM IT Solution
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-7 text-[0.9rem]">
          <span>
            © {new Date().getFullYear()} GM IT Solution. All rights reserved.
          </span>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className={footerLinkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms-and-condition" className={footerLinkClass}>
              Terms
            </Link>
            <a
              href="https://www.gmgroupbd.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${footerLinkClass} font-semibold text-[#086FB3]`}
            >
              Powered by GM Group
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  );
};

const Footer = memo(FooterComponent);
export default Footer;
