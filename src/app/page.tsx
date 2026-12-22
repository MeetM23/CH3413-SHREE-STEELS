import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Layers,
  ShieldCheck,
  Globe,
  CheckCircle2,
  TrendingUp,
  Headphones,
  Handshake,
  ArrowRight,
  Compass,
  Target,
  Check,
} from "lucide-react";
import {
  COMPANY,
  HIGHLIGHTS,
  WHY_CHOOSE_US,
  BUSINESS_ACTIVITIES,
} from "@/lib/company";
import { HomeProductsSection } from "@/components/HomeProductsSection";
import {
  HeroEntrance,
  HeroMediaScale,
  GoldRule,
  StaggerGrid,
  StaggerItem,
  AnimatedNumber,
  Reveal,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "SHREE STEELS | Your Trusted Partner in Steel Trading",
  description:
    "Shree Steels is an ISO 9001:2015 certified steel trading, sourcing, import and export company in Neelambur, Coimbatore with 11 years of industry experience.",
  alternates: {
    canonical: "/",
  },
};

const ICON_MAP = {
  Award,
  Layers,
  ShieldCheck,
  Globe,
  CheckCircle2,
  TrendingUp,
  Headphones,
  Handshake,
} as const;

export default function HomePage() {
  return (
    <>
      {/* B. HERO SECTION */}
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
              <div className="mb-5 inline-flex items-center gap-3">
                <span className="h-0.5 w-10 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D9A52E]">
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

      {/* D. BUSINESS HIGHLIGHTS STRIP */}
      <section className="border-b border-[#AEB8C4]/30 bg-[#0B2343] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <StaggerItem key={item.label}>
                <div className="border-l-2 border-[#D9A52E] pl-4">
                  <div className="font-heading text-xl font-extrabold text-[#D9A52E] sm:text-2xl">
                    {item.value === "11 Years" ? (
                      <AnimatedNumber target={11} suffix=" Years" />
                    ) : (
                      item.value
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-[#AEB8C4]">
                    {item.detail}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* C. COMPANY INTRODUCTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <GoldRule className="w-8" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    About Shree Steels
                  </span>
                </div>
                <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-[#071B35] sm:text-4xl">
                  Building Stronger Foundations Through Quality Steel
                </h2>
                <p className="mt-6 text-base leading-relaxed text-[#4A5A6D]">
                  Shree Steels is an established steel trading company based in
                  Neelambur, Coimbatore, Tamil Nadu. With 11 years of industry
                  experience, we specialize in trading, sourcing, importing and
                  exporting a wide range of industrial steel products.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  With a commitment to quality products, competitive pricing and
                  dependable service, we aim to build long-term relationships
                  with customers across industries.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#AEB8C4]/30 py-5">
                  <div>
                    <div className="font-heading text-2xl font-extrabold text-[#071B35]">
                      11 Years
                    </div>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#4A5A6D]">
                      Industry Experience
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-extrabold text-[#071B35]">
                      ISO 9001:2015
                    </div>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#4A5A6D]">
                      Quality Management
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2.5 bg-[#071B35] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0B2343]"
                  >
                    <span>More About Us</span>
                    <ArrowRight className="h-4 w-4 text-[#D9A52E]" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#AEB8C4]/40 shadow-xl">
                    <Image
                      src="/images/about-warehouse.jpg"
                      alt="Shree Steels industrial steel warehouse and distribution environment"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4 border-l-4 border-[#D9A52E] bg-[#071B35] p-5 text-white shadow-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#D9A52E]">
                      Coimbatore, Tamil Nadu
                    </div>
                    <div className="mt-1 font-heading text-base font-bold">
                      Steel Trading, Sourcing, Import &amp; Export
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* E. PRODUCT CATEGORIES */}
      <HomeProductsSection />

      {/* F. WHY CHOOSE SHREE STEELS? */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                  Our Strengths
                </span>
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
              </div>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl">
                Why Choose Shree Steels?
              </h2>
              <p className="mt-3 text-base text-[#4A5A6D]">
                Dependable steel sourcing backed by industry experience,
                quality-focused processes, and responsive customer support.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <StaggerItem key={item.title}>
                  <div className="group flex h-full flex-col border border-[#AEB8C4]/40 bg-[#F5F7FA]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E] hover:bg-white hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center bg-[#071B35] text-[#D9A52E] transition-colors group-hover:bg-[#D9A52E] group-hover:text-[#071B35]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-heading text-base font-bold text-[#071B35]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5A6D]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* G. BUSINESS ACTIVITIES */}
      <section className="border-y border-[#AEB8C4]/30 bg-[#F5F7FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    What We Do
                  </span>
                </div>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl">
                  Comprehensive Steel Trading Solutions
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  From standard commercial grades to specialized industrial
                  specifications, we align material sourcing with your
                  operational requirements.
                </p>

                <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-[#AEB8C4]/40 shadow-md">
                  <Image
                    src="/images/steel-plates.jpg"
                    alt="Industrial steel plates stacked for domestic and export supply"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {BUSINESS_ACTIVITIES.map((activity, idx) => (
                <Reveal key={activity.title} delay={idx * 0.05}>
                  <div className="flex items-start gap-4 border border-[#AEB8C4]/40 bg-white p-6 transition-colors hover:border-[#D9A52E]">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#071B35] font-heading text-xs font-extrabold text-[#D9A52E]">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#071B35]">
                        {activity.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A5A6D]">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. IMPORT & EXPORT SECTION */}
      <section className="relative overflow-hidden bg-[#071B35] py-20 text-white lg:py-24">
        {/* Subtle decorative world map / grid accent */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 600"
            className="h-full w-full object-cover"
            fill="none"
          >
            <path
              d="M120 180 Q 300 90, 520 190 T 940 160 T 1120 220"
              stroke="#D9A52E"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M80 340 Q 340 260, 610 350 T 1080 310"
              stroke="#AEB8C4"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle cx="520" cy="190" r="5" fill="#D9A52E" />
            <circle cx="610" cy="350" r="5" fill="#D9A52E" />
            <circle cx="940" cy="160" r="4" fill="#D9A52E" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative aspect-[16/10] overflow-hidden border border-white/20 shadow-2xl">
                  <Image
                    src="/images/import-export-port.jpg"
                    alt="Cargo ship and container port terminal for steel import and export"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
                    Import &amp; Export
                  </span>
                </div>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Connecting Steel Markets Beyond Borders
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#E2E8F0]">
                  We are actively engaged in importing and exporting
                  high-quality steel products to meet diverse business and
                  industrial requirements. Our international sourcing and
                  trading network helps us connect customers with suitable steel
                  material solutions.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#AEB8C4]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#D9A52E]" />
                    <span>Domestic steel trading &amp; international sourcing</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#D9A52E]" />
                    <span>
                      Material procurement aligned to industrial specifications
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#D9A52E]" />
                    <span>Customized sourcing solutions for varied grades</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 bg-[#D9A52E] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
                  >
                    <span>Discuss Your Requirements</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/import-export"
                    className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#D9A52E] hover:text-[#D9A52E]"
                  >
                    <span>Learn More</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* I. VISION & MISSION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border-t-4 border-[#D9A52E] bg-[#071B35] p-8 text-white shadow-lg sm:p-10">
                <div className="flex items-center gap-3">
                  <Compass className="h-6 w-6 text-[#D9A52E]" />
                  <h2 className="font-heading text-xl font-extrabold uppercase tracking-wider">
                    Our Vision
                  </h2>
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#E2E8F0]">
                  {COMPANY.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col border-t-4 border-[#071B35] bg-[#F5F7FA] p-8 text-[#172638] shadow-sm sm:p-10">
                <div className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-[#D9A52E]" />
                  <h2 className="font-heading text-xl font-extrabold uppercase tracking-wider text-[#071B35]">
                    Our Mission
                  </h2>
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#4A5A6D]">
                  {COMPANY.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* J. FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#0B2343] py-20 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/steel-coils.jpg"
            alt="Steel coils ready for industrial supply"
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-[#071B35]/85" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="inline-block h-0.5 w-14 bg-[#D9A52E]" />
            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Looking for the Right Steel Material?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#E2E8F0]">
              Connect with our team to discuss your steel requirements and
              discover suitable sourcing solutions.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/40 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#D9A52E] hover:text-[#D9A52E]"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
