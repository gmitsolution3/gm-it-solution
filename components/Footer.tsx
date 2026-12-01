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
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          {/* Column 1: Brand & Social */}
          <div className="footer__brand">
            <Link href="/" className="brand" aria-label="GM IT Solution home">
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={120}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="footer__about">
              We design and engineer web platforms, mobile apps, and automation
              systems for growing businesses worldwide.
            </p>
            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h2 className="footer__title">Company</h2>
            <ul className="footer__links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h2 className="footer__title">Services</h2>
            <ul className="footer__links">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h2 className="footer__title">Resources</h2>
            <ul className="footer__links">
              {resourceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Newsletter & Contact */}
          <div className="footer__news">
            <h2 className="footer__title">Stay Updated</h2>
            <p className="text-sm">
              Get engineering insights and product updates—no spam.
            </p>
            <form className="footer__form" onSubmit={handleSubscribe} noValidate>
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
              />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {statusMsg && (
              <p
                className={`footer__msg ${
                  statusMsg.startsWith("Thanks") ? "is-success" : "is-error"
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
                <a href="tel:+8801898796506">+880 1898-796506</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#086FB3] shrink-0 mt-0.5" />
                <span>Mirpur-11, Dhaka-1216, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          GM IT Solution
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} GM IT Solution. All rights reserved.
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-condition">Terms</Link>
            <a
              href="https://www.gmgroupbd.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#086FB3", fontWeight: 600 }}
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
