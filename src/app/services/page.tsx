import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { COMPANY, SERVICES, SERVICE_PROCESS } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Reveal, ScrollFillBar } from "@/components/MotionPrimitives";
import { AnimatedWords } from "@/components/TextFx";

export const metadata: Metadata = {
  title: "Steel Services | Processing, Testing, Indenting & Logistics",
  description:
    "Shree Steels offers value added services, logistical support, ultrasonic testing, indenting services and lab testing for steel plates, coils and round bars from Coimbatore.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="What We Offer"
        title="Steel Services Beyond Supply"
        subtitle="From processing and testing to sourcing and delivery, we support industrial buyers at every step of the steel procurement cycle."
        breadcrumb="Services"
      />

      {/* Overview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Service Overview
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="One Partner for Material, Verification and Delivery" />
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <p className="text-base leading-relaxed text-[#4A5A6D]">
                  Buying steel is more than agreeing a price. Material has to be
                  the right grade, tested where it matters, cut to a usable size
                  and delivered on time. With{" "}
                  {COMPANY.experienceYears.toLowerCase()} of industry experience
                  and {COMPANY.certification} certification, Shree Steels
                  brings these services together so you deal with a single,
                  accountable team.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {SERVICES.map((service) => (
                    <a
                      key={service.id}
                      href={`#${service.slug}`}
                      className="border border-[#AEB8C4]/60 bg-[#F5F7FA] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:border-[#D9A52E] hover:text-[#C29122]"
                    >
                      {service.name}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Service detail blocks */}
      <section className="border-y border-[#AEB8C4]/30 bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id}>
              <article
                id={service.slug}
                className="scroll-mt-28 border border-[#AEB8C4]/40 bg-white shadow-sm transition-colors hover:border-[#D9A52E]"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="flex flex-col bg-[#071B35] bg-industrial-grid text-white lg:col-span-4">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center border border-[#D9A52E]/70 bg-[#071B35]/90 text-[#D9A52E] backdrop-blur-sm">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </div>
                        <span className="font-heading text-2xl font-extrabold text-white/80">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                      <h3 className="font-heading text-2xl font-extrabold">
                        {service.name}
                      </h3>
                      <ScrollFillBar className="mt-3 w-24" />
                      <p className="mt-4 text-sm leading-relaxed text-[#AEB8C4]">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-8 lg:col-span-8 lg:p-10">
                    <p className="text-base leading-relaxed text-[#4A5A6D]">
                      {service.description}
                    </p>
                    <p className="mb-3 mt-7 text-xs font-bold uppercase tracking-wider text-[#071B35]">
                      What&apos;s Included
                    </p>
                    <ul className="grid gap-2.5 text-sm text-[#172638] sm:grid-cols-2">
                      {service.offerings.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 border-t border-[#AEB8C4]/30 pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:text-[#C29122]"
                      >
                        <span>Enquire About {service.name}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                  How We Work
                </span>
              </div>
              <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="A Simple, Transparent Process" />
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="fx-card h-full border border-[#AEB8C4]/40 border-t-4 border-t-[#D9A52E] bg-[#F5F7FA] p-6">
                  <span className="font-heading text-3xl font-extrabold text-[#071B35]/20">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#071B35]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A6D]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071B35] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <AnimatedWords className="font-heading text-2xl font-extrabold sm:text-3xl" text="Tell Us What Your Project Needs" />
            <p className="mt-2 text-sm leading-relaxed text-[#AEB8C4] sm:text-base">
              Share your grade, size, quantity and any testing or processing
              requirements, and our team will respond with a tailored proposal.
            </p>
          </div>
          <Link
            href="/contact"
            className="fx-shine inline-flex shrink-0 items-center gap-2 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
