import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY, PRODUCT_CATEGORIES, SERVICES } from "@/lib/company";

export function Footer() {
  return (
    <footer className="border-t-4 border-[#D9A52E] bg-[#071B35] text-white">
      {/* Compact, Executive Mobile Footer */}
      <div className="mx-auto max-w-7xl px-4 py-8 md:hidden">
        {/* Brand + ISO Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <BrandLogo variant="light" showTagline={true} />
          <div className="inline-flex shrink-0 items-center gap-1.5 border border-[#D9A52E]/50 bg-[#0B2343] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D9A52E]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{COMPANY.certification}</span>
          </div>
        </div>

        {/* Quick Tap-to-Action Strip */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a
            href={COMPANY.phones[0].href}
            className="flex items-center justify-center gap-2 bg-[#D9A52E] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>
          <a
            href={COMPANY.emailHref}
            className="flex items-center justify-center gap-2 border border-white/20 bg-[#0B2343] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#D9A52E]"
          >
            <Mail className="h-3.5 w-3.5 text-[#D9A52E]" />
            <span>Email Us</span>
          </a>
        </div>

        {/* Balanced 2-Column Links */}
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-white/10 pt-5">
          <div>
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#D9A52E]">
              Products
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs font-medium text-[#E2E8F0]">
              {PRODUCT_CATEGORIES.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products#${product.slug}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#D9A52E]"
                  >
                    <span>{product.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#D9A52E]/80" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#D9A52E]">
              Our Services
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs font-medium text-[#E2E8F0]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-block transition-colors hover:text-[#D9A52E]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compact Location & Contact Line */}
        <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#AEB8C4]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A52E]" />
          <span>
            {COMPANY.phones[0].display} &bull;{" "}
            <span className="text-white/90">Neelambur, Coimbatore - 641 062</span>
          </span>
        </div>
      </div>

      {/* Full Tablet & Desktop Footer */}
      <div className="mx-auto hidden max-w-7xl px-6 py-14 md:block lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Description */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-[#AEB8C4]">
              Established steel trading, sourcing, import and export company
              based in Neelambur, Coimbatore. Delivering quality steel products
              with {COMPANY.experienceYears.toLowerCase()} of industry
              experience.
            </p>
            <div className="inline-flex items-center gap-2 border border-[#D9A52E]/40 bg-[#0B2343] px-3 py-1.5 text-xs font-semibold text-[#D9A52E]">
              <ShieldCheck className="h-4 w-4" />
              <span>{COMPANY.certification} Certified</span>
            </div>
          </div>

          {/* Column 2: Our Products */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Our Products
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#D9A52E]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products#${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#AEB8C4] transition-colors hover:text-[#D9A52E]"
                  >
                    <span>{product.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#AEB8C4]">
              Customized Material Sourcing &amp; Industrial Steel Grades
            </div>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#D9A52E]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#AEB8C4] transition-colors hover:text-[#D9A52E]"
                  >
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#D9A52E]" />
            <ul className="mt-5 space-y-3.5 text-sm text-[#AEB8C4]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <a
                  href={`https://wa.me/${COMPANY.phones[1].raw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${COMPANY.phones[1].display}`}
                  className="transition-colors hover:text-[#D9A52E]"
                >
                  {COMPANY.phones[1].display}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                <a
                  href={COMPANY.phones[0].href}
                  className="transition-colors hover:text-[#D9A52E]"
                >
                  {COMPANY.phones[0].display}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                <a
                  href={COMPANY.emailHref}
                  className="break-all transition-colors hover:text-[#D9A52E]"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#051428]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-1.5 px-4 py-3.5 pr-16 text-left text-[11px] text-[#AEB8C4] sm:flex-row sm:items-center sm:px-6 sm:py-4 sm:pr-56 sm:text-xs">
          <p>Copyright &copy; 2026 Shree Steels. All Rights Reserved.</p>
          <p className="hidden sm:block">
            Contact Person: {COMPANY.contactPerson} | Coimbatore, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
