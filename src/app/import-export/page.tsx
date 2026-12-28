import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  Ship,
  PackageCheck,
  Sliders,
  ShieldCheck,
  Building2,
  ArrowRight,
  Check,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { AnimatedWords, WipeReveal } from "@/components/TextFx";

export const metadata: Metadata = {
  title: "Import & Export | International Steel Trading",
  description:
    "Shree Steels engages in domestic steel trading, international sourcing, material procurement, and customized steel sourcing solutions from Coimbatore, India.",
  alternates: {
    canonical: "/import-export",
  },
};

const CAPABILITIES = [
  {
    title: "Domestic Steel Trading",
    description:
      "Supplying industrial steel plates, coils, and round bars to engineering, manufacturing, and fabrication businesses from our base in Neelambur, Coimbatore.",
    icon: Building2,
  },
  {
    title: "International Sourcing",
    description:
      "Connecting buyers with suitable international steel material solutions through our active import and export trading network.",
    icon: Globe,
  },
  {
    title: "Material Procurement",
    description:
      "Structured procurement across grades and specifications to match project schedules and industrial production requirements.",
    icon: PackageCheck,
  },
  {
    title: "Customized Sourcing Solutions",
    description:
      "Tailored material sourcing for specific thicknesses, diameters, special steel grades, and varied commercial quantities.",
    icon: Sliders,
  },
];

export default function ImportExportPage() {
  return (
    <>
      <PageHeader
        label="Global & Domestic Trade"
        title="Import & Export Capabilities"
        subtitle="Connecting industrial buyers with suitable steel material solutions across domestic and international markets."
        breadcrumb="Import & Export"
      />

      {/* Overview Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Import &amp; Export Overview
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="Connecting Steel Markets Beyond Borders" />
                <p className="mt-5 text-base leading-relaxed text-[#4A5A6D]">
                  Shree Steels is actively engaged in importing and exporting
                  high-quality steel products to meet diverse business and
                  industrial requirements. Our international sourcing and
                  trading network helps us connect customers with suitable steel
                  material solutions.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  Backed by {COMPANY.experienceYears.toLowerCase()} of industry
                  experience and {COMPANY.certification} certification, we
                  coordinate material sourcing with clear communication and
                  commercial reliability.
                </p>

                <div className="mt-7 space-y-2.5 border-t border-[#AEB8C4]/30 pt-6 text-sm text-[#172638]">
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#D9A52E]" />
                    <span>Steel Plates, Steel Coils &amp; Steel Round Bars</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#D9A52E]" />
                    <span>
                      Standard Commercial &amp; Special Industrial Grades
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#D9A52E]" />
                    <span>
                      {COMPANY.certification} Quality-Focused Approach
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <WipeReveal>
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#AEB8C4]/40 shadow-xl">
                    <Image
                      src="/images/import-export-port.jpg"
                      alt="Cargo ship and container port terminal for steel import and export logistics"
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

      {/* Core Trading & Sourcing Capabilities */}
      <section className="border-y border-[#AEB8C4]/30 bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                  Trading &amp; Procurement
                </span>
              </div>
              <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="End-to-End Sourcing Support" />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 0.06}>
                  <div className="fx-card flex h-full items-start gap-5 border border-[#AEB8C4]/40 bg-white p-7 shadow-sm transition-colors hover:border-[#D9A52E]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#071B35] text-[#D9A52E]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#071B35]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5A6D]">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality-Focused Approach */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <WipeReveal>
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#AEB8C4]/40 shadow-lg">
                    <Image
                      src="/images/steel-coils.jpg"
                      alt="Industrial steel coils ready for domestic and export dispatch"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </WipeReveal>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Quality Commitment
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35]" text="Quality-Focused Approach in Every Shipment" />
                <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                  Whether fulfilling domestic orders in Tamil Nadu and across
                  India or coordinating international import and export
                  requirements, Shree Steels prioritizes specification
                  accuracy, competitive commercial terms, and dependable
                  customer support.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 border border-[#AEB8C4]/40 bg-[#F5F7FA] p-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                    <div>
                      <div className="text-sm font-bold text-[#071B35]">
                        {COMPANY.certification} Certified
                      </div>
                      <div className="mt-1 text-xs text-[#4A5A6D]">
                        Structured quality-oriented trading processes
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border border-[#AEB8C4]/40 bg-[#F5F7FA] p-4">
                    <Ship className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                    <div>
                      <div className="text-sm font-bold text-[#071B35]">
                        Import &amp; Export Desk
                      </div>
                      <div className="mt-1 text-xs text-[#4A5A6D]">
                        Direct coordination with {COMPANY.contactPerson}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Business Enquiry CTA */}
      <section className="bg-[#071B35] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <AnimatedWords className="font-heading text-2xl font-extrabold sm:text-3xl" text="Discuss Your Import, Export or Sourcing Requirements" />
            <p className="mt-2 text-sm leading-relaxed text-[#AEB8C4] sm:text-base">
              Connect with Shree Steels to share your product specifications,
              grades, and quantities.
            </p>
          </div>
          <Link
            href="/contact"
            className="fx-shine inline-flex shrink-0 items-center gap-2 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
