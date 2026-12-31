"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { COMPANY, NAV_LINKS } from "@/lib/company";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top corporate utility bar */}
      <div className="hidden border-b border-white/10 bg-[#071B35] text-xs text-[#AEB8C4] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D9A52E]" />
              <span>{COMPANY.certification} Certified</span>
            </span>
            <span className="text-white/25">|</span>
            <span>{COMPANY.experienceText}</span>
            <span className="text-white/25">|</span>
            <span>Neelambur, Coimbatore</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${COMPANY.phones[1].display}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D9A52E]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#D9A52E]" />
              <span>{COMPANY.phones[1].display}</span>
            </a>
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D9A52E]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D9A52E]" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div
        className={`border-b transition-all duration-200 ${
          scrolled
            ? "border-[#AEB8C4]/30 bg-white/95 shadow-md backdrop-blur-md"
            : "border-[#AEB8C4]/20 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <BrandLogo variant="dark" />

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-2.5 py-2 text-sm font-semibold tracking-wide transition-colors xl:px-4 ${
                    isActive
                      ? "text-[#071B35]"
                      : "text-[#4A5A6D] hover:text-[#071B35]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : "active-nav-underline"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute bottom-0 left-2.5 right-2.5 h-0.5 xl:left-4 xl:right-4 bg-[#D9A52E]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 whitespace-nowrap bg-[#D9A52E] px-5 py-2.5 text-sm font-bold text-[#071B35] shadow-sm transition-all hover:bg-[#C29122] sm:inline-flex"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB8C4]/40 text-[#071B35] transition-colors hover:bg-[#F5F7FA] lg:hidden"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#AEB8C4]/30 bg-white lg:hidden"
            >
              <nav
                className="flex flex-col px-4 py-4 space-y-1"
                aria-label="Mobile Navigation"
              >
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`border-l-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? "border-[#D9A52E] bg-[#F5F7FA] text-[#071B35]"
                          : "border-transparent text-[#4A5A6D] hover:bg-[#F5F7FA] hover:text-[#071B35]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="pt-3 border-t border-[#AEB8C4]/30 space-y-2.5">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 bg-[#D9A52E] px-5 py-3 text-sm font-bold text-[#071B35]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex flex-col gap-1.5 px-1 pt-1 text-xs text-[#4A5A6D]">
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${COMPANY.phones[1].display}`}
                      className="inline-flex items-center gap-2 py-1 font-medium text-[#071B35]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#D9A52E]" />
                      <span>{COMPANY.phones[1].display}</span>
                    </a>
                    <a
                      href={COMPANY.emailHref}
                      className="inline-flex items-center gap-2 py-1 font-medium text-[#071B35]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#D9A52E]" />
                      <span>{COMPANY.email}</span>
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
