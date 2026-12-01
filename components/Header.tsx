"use client";

import { LayoutDashboard, LogOut, Menu, User, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useEffect, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useLogout from "@/hooks/useLogout";
import { authClient } from "@/lib/auth-client";
import { getUserInitials } from "@/utils";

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

  const { data: session, isPending } = authClient.useSession();
  const { handleLogout } = useLogout();
  const user = session?.user;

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
      className={`fixed top-0 right-0 left-0 z-[1000] transition-[padding] duration-500 ease-[var(--ease)] ${
        isScrolled ? "px-4 pt-3 max-md:px-3" : "px-0 pt-0"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-6 border transition-all duration-500 ease-[var(--ease)] ${
          isScrolled
            ? "h-[68px] max-md:h-[62px] max-w-[1160px] rounded-full border-white/60 bg-white/45 px-4 max-md:px-3.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_36px_-12px_rgba(11,25,44,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]"
            : "h-[84px] max-md:h-[72px] max-w-[calc(var(--container)+var(--gutter)*2)] rounded-none border-transparent bg-transparent px-[var(--gutter)]"
        }`}
      >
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
          className={`max-[1199.98px]:fixed max-[1199.98px]:right-[var(--gutter)] max-[1199.98px]:left-[var(--gutter)] max-[1199.98px]:max-h-[calc(100vh-100px)] max-[1199.98px]:overflow-y-auto max-[1199.98px]:transition-all max-[1199.98px]:duration-300 max-[1199.98px]:ease-[var(--ease)] ${
            isScrolled
              ? "max-[1199.98px]:top-[86px] max-md:top-[80px]"
              : "max-[1199.98px]:top-[84px] max-md:top-[72px]"
          } ${
            isMobileMenuOpen
              ? "max-[1199.98px]:opacity-100 max-[1199.98px]:visible max-[1199.98px]:translate-y-0"
              : "max-[1199.98px]:opacity-0 max-[1199.98px]:invisible max-[1199.98px]:-translate-y-2.5"
          }`}
          id="mainMenu"
          aria-label="Main navigation"
        >
          <ul
            className={`flex items-center gap-[2px] rounded-full border p-[5px] transition-all duration-500 ease-[var(--ease)] max-[1199.98px]:flex-col max-[1199.98px]:items-stretch max-[1199.98px]:rounded-[var(--radius-lg)] max-[1199.98px]:border-[var(--line)] max-[1199.98px]:bg-[var(--card)] max-[1199.98px]:p-[10px] max-[1199.98px]:shadow-[var(--shadow)] ${
              isScrolled
                ? "min-[1200px]:border-transparent min-[1200px]:bg-transparent min-[1200px]:backdrop-blur-none"
                : "border-[var(--line)] bg-[var(--glass)] backdrop-blur-[14px]"
            }`}
          >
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
            <li className="mt-1 hidden border-t border-[var(--line)] pt-2.5 max-[1199.98px]:flex max-[1199.98px]:flex-col max-[1199.98px]:gap-2.5">
              {!isPending && !user && (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] bg-transparent px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    <User className="h-4 w-4" />
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--card-2)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--primary)] hover:text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
              <ActionButton
                href="/contact"
                className="w-full justify-between"
              >
                Book a Free Call
              </ActionButton>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-[10px]">
          <ActionButton
            href="/contact"
            className="max-[1199.98px]:hidden"
          >
            Book a Free Call
          </ActionButton>

          {isPending ? (
            <div
              className="size-12 animate-pulse rounded-full border border-[var(--line)] bg-[var(--card-2)]"
              aria-hidden="true"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Account menu"
                  className="grid size-12 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] p-0.5 transition-colors hover:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  <Avatar className="size-full">
                    <AvatarImage
                      src={user.image ?? undefined}
                      alt={user.name || "User"}
                    />
                    <AvatarFallback className="bg-[var(--primary)] text-sm font-semibold text-white">
                      {getUserInitials(user.name || user.email || "")}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="z-[1100] w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-0.5">
                    <p className="truncate text-sm font-semibold text-[var(--heading)]">
                      {user.name || "Account"}
                    </p>
                    <p className="truncate text-xs text-[var(--muted)]">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.role === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link
                      href="/admin-dashboard"
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex cursor-pointer items-center gap-2 text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <ActionButton
              href="/login"
              variant="outline"
              icon={<User className="h-4 w-4" />}
              className="gap-2.5 py-[5px] pr-[5px] pl-4 text-[0.9rem] max-[1199.98px]:hidden"
              iconClassName="size-[36px]"
            >
              Login
            </ActionButton>
          )}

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
