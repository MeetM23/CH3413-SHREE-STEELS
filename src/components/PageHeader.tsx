import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedWords } from "@/components/TextFx";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  label?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  label = "SHREE STEELS",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b-4 border-[#D9A52E] bg-[#071B35] bg-industrial-grid py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#AEB8C4]"
        >
          <Link href="/" className="transition-colors hover:text-[#D9A52E]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D9A52E]" />
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <span className="h-0.5 w-8 bg-[#D9A52E]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
              {label}
            </span>
          </div>
          <AnimatedWords as="h1" onLoad className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl" text={title} />
          <p className="mt-4 text-base leading-relaxed text-[#AEB8C4] sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
