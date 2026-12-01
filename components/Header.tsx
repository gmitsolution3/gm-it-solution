"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useEffect, useState } from "react";

import { ActionButton } from "@/components/ActionButton";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "About", path: "/about-us" },
  { name: "Case Studies", path: "/case-studies" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const HeaderComponent = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-[1000] border-b transition-[background,border-color,box-shadow] duration-[350ms] ease-[var(--ease)] ${
        isScrolled
          ? "border-[var(--line)] bg-[rgba(255,255,255,0.94)] backdrop-blur-[18px] shadow-[0_8px_30px_-12px_rgba(11,25,44,0.12)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[84px] max-md:h-[72px] max-w-[calc(var(--container)+var(--gutter)*2)] items-center justify-between gap-6 px-[var(--gutter)]">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-[family-name:var(--heading-font)] text-[1.45rem] font-bold tracking-[-0.04em] text-[var(--heading)]"
          aria-label="GM IT Solution home"
        >
          <Image
            src="/logo.png"
            alt="GM IT Solution"
            width={92}
            height={44}
            priority
            className="w-20 h-auto"
          />
        </Link>

        <nav
          className={`max-[1199.98px]:fixed max-[1199.98px]:top-[84px] max-md:top-[72px] max-[1199.98px]:right-[var(--gutter)] max-[1199.98px]:left-[var(--gutter)] max-[1199.98px]:max-h-[calc(100vh-100px)] max-[1199.98px]:overflow-y-auto max-[1199.98px]:transition-all max-[1199.98px]:duration-300 max-[1199.98px]:ease-[var(--ease)] ${
            isMobileMenuOpen
              ? "max-[1199.98px]:opacity-100 max-[1199.98px]:visible max-[1199.98px]:translate-y-0"
              : "max-[1199.98px]:opacity-0 max-[1199.98px]:invisible max-[1199.98px]:-translate-y-2.5"
          }`}
          id="mainMenu"
          aria-label="Main navigation"
        >
          <ul className="flex items-center gap-[2px] p-[5px] border border-[var(--line)] rounded-full bg-[var(--glass)] backdrop-blur-[14px] max-[1199.98px]:flex-col max-[1199.98px]:items-stretch max-[1199.98px]:p-[10px] max-[1199.98px]:rounded-[var(--radius-lg)] max-[1199.98px]:bg-[var(--card)] max-[1199.98px]:shadow-[var(--shadow)]">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`relative inline-flex max-[1199.98px]:w-full items-center gap-[3px] px-3 py-[9px] rounded-full text-[0.9rem] font-medium transition-colors max-[1199.98px]:px-4 max-[1199.98px]:py-3 max-[1199.98px]:text-base ${
                      isActive
                        ? "text-white"
                        : "text-[var(--text)] hover:bg-[var(--card-2)] hover:text-[var(--heading)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 z-0 rounded-full bg-[var(--primary)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-[10px]">
          <ActionButton
            href="/contact"
            className="max-[1199.98px]:hidden"
          >
            Book a Free Call
          </ActionButton>
          <button
            type="button"
            className="hidden max-[1199.98px]:grid place-items-center w-12 h-12 border border-[var(--line)] rounded-full bg-[var(--card)] text-[var(--heading)] text-[1.3rem] cursor-pointer"
            aria-label="Toggle menu"
            aria-controls="mainMenu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

const Header = memo(HeaderComponent);
export default Header;
