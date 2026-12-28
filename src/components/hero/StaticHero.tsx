import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/lib/company";
import {
  HeroEntrance,
  HeroMediaScale,
} from "@/components/MotionPrimitives";

/** Photo hero: server-rendered fallback (reduced motion, no WebGL). */
export function StaticHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#071B35] text-white">
        <HeroMediaScale className="absolute inset-0">
          <Image
            src="/images/hero-steel-warehouse.jpg"
            alt="Industrial steel coils and heavy steel plates in Shree Steels warehouse"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071B35]/95 via-[#071B35]/85 to-[#071B35]/65" />
        </HeroMediaScale>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <HeroEntrance delay={0}>
              <div className="mb-5 flex items-center gap-2.5 sm:gap-3">
                <span className="h-0.5 w-6 shrink-0 bg-[#D9A52E] sm:w-10" />
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] leading-snug text-[#D9A52E] sm:text-xs sm:tracking-[0.22em]">
                  {COMPANY.heroLabel}
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {COMPANY.heroHeadline}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
                {COMPANY.heroDescription}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] shadow-lg transition-colors hover:bg-[#C29122]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-[#D9A52E] hover:bg-white/10"
                >
                  <span>Get a Quote</span>
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.26}>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs font-semibold uppercase tracking-wider text-[#AEB8C4]">
                <span className="inline-flex items-center gap-2 text-white">
                  <ShieldCheck className="h-4 w-4 text-[#D9A52E]" />
                  {COMPANY.certification} Certified
                </span>
                <span>{COMPANY.experienceText}</span>
                <span>Neelambur, Coimbatore</span>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>
    </>
  );
}
