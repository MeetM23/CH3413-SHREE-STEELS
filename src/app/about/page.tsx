import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Compass,
  Target,
  CheckCircle2,
  Globe,
  Clock,
  BadgeIndianRupee,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { AnimatedWords, WipeReveal } from "@/components/TextFx";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Shree Steels — an ISO 9001:2015 certified steel trading, sourcing, import and export company in Neelambur, Coimbatore with 11 years of industry experience.",
  alternates: {
    canonical: "/about",
  },
};

const CORE_VALUES = [
  {
    title: "Quality Assurance",
    description:
      "ISO 9001:2015 certified discipline in sourcing and supplying materials that align with customer specifications.",
  },
  {
    title: "Commercial Integrity",
    description:
      "Transparent communication, fair pricing, and dependable commitments across every transaction.",
  },
  {
    title: "Customer-Centric Sourcing",
    description:
      "Understanding industrial requirements carefully to deliver practical, specification-matched steel solutions.",
  },
  {
    title: "Long-Term Partnerships",
    description:
      "Building enduring relationships with domestic and international customers and suppliers.",
  },
];

const WHY_CHOOSE_HIGHLIGHTS = [
  {
    title: "Quality Products",
    description:
      "Steel plates, coils, and round bars sourced to meet industrial grade and specification requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Competitive Pricing",
    description:
      "Cost-effective commercial solutions designed to support manufacturing and project procurement.",
    icon: BadgeIndianRupee,
  },
  {
    title: "Timely Delivery",
    description:
      "Coordinated logistics and responsive follow-through to keep your industrial operations on schedule.",
    icon: Clock,
  },
  {
    title: "Global Network",
    description:
      "Active domestic and international trading and sourcing connections for diverse steel requirements.",
    icon: Globe,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Company Profile"
        title="About Shree Steels"
        subtitle="An established steel trading, sourcing, import and export company based in Neelambur, Coimbatore, backed by 11 years of industry experience."
        breadcrumb="About Us"
      />

      {/* Company Background & Experience */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Company Background
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="Trusted Steel Trading & Material Sourcing" />
                <p className="mt-5 text-base leading-relaxed text-[#4A5A6D]">
                  Shree Steels operates from Neelambur, Coimbatore, Tamil Nadu,
                  serving industrial buyers through steel trading, steel import,
                  steel export, industrial steel sourcing, and customized
                  material sourcing.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  With {COMPANY.experienceYears.toLowerCase()} of industry
                  experience and {COMPANY.certification} certification, we
                  focus on connecting engineering, manufacturing, and
                  fabrication businesses with dependable steel plates, coils,
                  and round bars across varied grades and specifications.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="border border-[#AEB8C4]/40 bg-[#F5F7FA] p-5">
                    <div className="flex items-center gap-2.5 text-[#071B35]">
                      <Award className="h-5 w-5 text-[#D9A52E]" />
                      <span className="font-heading text-lg font-extrabold">
                        {COMPANY.experienceYears}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6D]">
                      Verified industry experience in steel trading and sourcing.
                    </p>
                  </div>
                  <div className="border border-[#AEB8C4]/40 bg-[#F5F7FA] p-5">
                    <div className="flex items-center gap-2.5 text-[#071B35]">
                      <ShieldCheck className="h-5 w-5 text-[#D9A52E]" />
                      <span className="font-heading text-lg font-extrabold">
                        {COMPANY.certification}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6D]">
                      Certified commitment to quality-focused trading operations.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <WipeReveal>
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#AEB8C4]/40 shadow-xl">
                    <Image
                      src="/images/about-warehouse.jpg"
                      alt="Shree Steels industrial steel distribution warehouse"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </WipeReveal>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-[#AEB8C4]/30 bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border-t-4 border-[#D9A52E] bg-[#071B35] p-8 text-white shadow-lg sm:p-10">
                <div className="flex items-center gap-3">
                  <Compass className="h-6 w-6 text-[#D9A52E]" />
                  <AnimatedWords className="font-heading text-xl font-extrabold uppercase tracking-wider" text="Our Vision" />
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#E2E8F0]">
                  {COMPANY.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col border-t-4 border-[#071B35] bg-white p-8 text-[#172638] shadow-sm sm:p-10">
                <div className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-[#D9A52E]" />
                  <AnimatedWords className="font-heading text-xl font-extrabold uppercase tracking-wider text-[#071B35]" text="Our Mission" />
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#4A5A6D]">
                  {COMPANY.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values & Business Approach */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Business Approach
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35]" text="How We Work With Industrial Buyers" />
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  Every industrial requirement has distinct grade, thickness,
                  and commercial parameters. Our approach focuses on listening
                  first, sourcing accurately, and supporting buyers with clear
                  communication.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#172638]">
                  {COMPANY.businessCategories.map((cat) => (
                    <li key={cat} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D9A52E]" />
                      <span className="font-medium">{cat}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {CORE_VALUES.map((val, idx) => (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="fx-card h-full border border-[#AEB8C4]/40 bg-[#F5F7FA] p-6">
                    <div className="mb-3 font-heading text-xs font-extrabold uppercase tracking-widest text-[#D9A52E]">
                      Core Value 0{idx + 1}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#071B35]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5A6D]">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <section className="bg-[#071B35] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
                  Why Businesses Choose Us
                </span>
              </div>
              <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl" text="Built on Reliability & Commercial Discipline" />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full border border-white/15 bg-[#0B2343] p-6 transition-colors hover:border-[#D9A52E]">
                    <Icon className="h-7 w-7 text-[#D9A52E]" />
                    <h3 className="mt-4 font-heading text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AEB8C4]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
            <p className="text-sm text-[#AEB8C4]">
              Ready to discuss your steel sourcing requirements with{" "}
              <strong className="text-white">{COMPANY.contactPerson}</strong>?
            </p>
            <Link
              href="/contact"
              className="fx-shine inline-flex items-center gap-2 bg-[#D9A52E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
