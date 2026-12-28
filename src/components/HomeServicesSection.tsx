import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/company";
import { ServiceIcon } from "./ServiceIcon";
import { Reveal } from "./MotionPrimitives";
import { AnimatedWords } from "@/components/TextFx";

export function HomeServicesSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#AEB8C4]/40 pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 bg-[#D9A52E]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                  Our Services
                </span>
              </div>
              <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="Support Beyond Steel Supply" />
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:text-[#D9A52E]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.06}>
              <Link
                href={`/services#${service.slug}`}
                className="fx-card group flex h-full flex-col border border-[#AEB8C4]/40 bg-[#F5F7FA] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E] hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-[#071B35] text-[#D9A52E]">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#071B35]">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5A6D]">
                  {service.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors group-hover:text-[#C29122]">
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
