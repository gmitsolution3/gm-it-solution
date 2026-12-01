"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "@/components/ui/icons";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
  { name: "Case Studies", path: "/case-studies" },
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
    icon: Linkedin,
    href: "https://www.linkedin.com/company/gmitsolution",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://x.com",
    label: "Twitter",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/gmitsolution.net",
    label: "Facebook",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/gmitsolution",
    label: "Instagram",
  },
];

const footerLinkClass =
  "relative inline-block w-fit pb-0.5 transition-colors hover:text-[var(--primary)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[var(--primary)] after:transition-transform after:duration-300 after:ease-[var(--ease)] hover:after:scale-x-100";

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
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] pt-[clamp(48px,5vw,72px)] pb-6 text-[var(--text)]">
      <div className="mx-auto w-full max-w-[calc(var(--container)+var(--gutter)*2)] px-[var(--gutter)]">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1.6fr] gap-10 max-[1199.98px]:grid-cols-3 max-md:grid-cols-2">
          {/* Column 1: Brand & Social */}
          <div className="max-[1199.98px]:col-span-3 max-md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-[family-name:var(--heading-font)] text-[1.45rem] font-bold tracking-[-0.04em] text-[var(--heading)]"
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
            <p className="mt-[22px] mb-7 max-w-[340px]">
              We design and engineer web platforms, mobile apps, and automation
              systems for growing businesses worldwide.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative grid size-10 place-items-center overflow-hidden rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)] bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))] text-[var(--primary)] shadow-xs transition-all duration-300 ease-[var(--ease)] hover:-translate-y-1 hover:border-[var(--primary)] hover:text-white hover:shadow-[0_10px_22px_-8px_rgba(8,111,179,0.55)] [&_svg]:size-[18px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-[image:var(--grad)] transition-transform duration-300 ease-[var(--ease)] group-hover:translate-y-0"
                  />
                  <span className="relative z-10 grid place-items-center transition-transform duration-300 ease-[var(--ease)] group-hover:scale-110">
                    <social.icon />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h2 className="mb-[22px] font-[family-name:var(--heading-font)] text-[1.05rem] font-semibold tracking-[-0.01em] text-[var(--heading)]">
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
            <h2 className="mb-[22px] font-[family-name:var(--heading-font)] text-[1.05rem] font-semibold tracking-[-0.01em] text-[var(--heading)]">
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
            <h2 className="mb-[22px] font-[family-name:var(--heading-font)] text-[1.05rem] font-semibold tracking-[-0.01em] text-[var(--heading)]">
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
          <div className="max-[1199.98px]:col-span-3 max-md:col-span-2">
            <h2 className="mb-[22px] font-[family-name:var(--heading-font)] text-[1.05rem] font-semibold tracking-[-0.01em] text-[var(--heading)]">
              Stay Updated
            </h2>
            <p className="text-sm">
              Get engineering insights and product updates—no spam.
            </p>
            <form
              className="mt-[18px] flex gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--card)] p-1.5"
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
                className="min-w-0 flex-grow border-0 bg-transparent px-4 text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none"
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
                    ? "text-[var(--success)]"
                    : "text-[var(--danger)]"
                }`}
                aria-live="polite"
              >
                {statusMsg}
              </p>
            )}
            <div className="mt-4 space-y-2 text-xs text-[var(--text)]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#086FB3] shrink-0" />
                <span>gmitsolution.net@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#086FB3] shrink-0" />
                <a
                  href="tel:+8801898796506"
                  className="transition-colors hover:text-[var(--primary)]"
                >
                  +880 1898-796506
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#086FB3] shrink-0 mt-0.5" />
                <span>Mirpur-11, Dhaka-1216, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-7 select-none whitespace-nowrap bg-[linear-gradient(180deg,color-mix(in_srgb,var(--primary)_22%,transparent),transparent)] bg-clip-text text-center font-[family-name:var(--heading-font)] text-[clamp(2.4rem,9vw,6.75rem)] font-extrabold leading-[0.92] tracking-[-0.07em] text-transparent"
          aria-hidden="true"
        >
          GM IT Solution
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-[var(--line)] pt-7 text-[0.9rem]">
          <span>
            © {new Date().getFullYear()} GM IT Solution. All rights reserved.
          </span>
          <nav aria-label="Legal" className="flex gap-6">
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
      </div>
    </footer>
  );
};

const Footer = memo(FooterComponent);
export default Footer;
