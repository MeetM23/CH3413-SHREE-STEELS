import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function NotFound() {
  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block border border-[#D9A52E] bg-[#071B35] px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
          404 — Page Not Found
        </span>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-[#071B35] sm:text-5xl">
          The Page You Requested Was Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
          The link may have moved or the URL may be incorrect. Explore our
          steel product range or return to the Shree Steels homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#071B35] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0B2343]"
          >
            <ArrowLeft className="h-4 w-4 text-[#D9A52E]" />
            <span>Back to Home</span>
          </Link>
          <a
            href={COMPANY.phones[0].href}
            className="inline-flex items-center justify-center gap-2 bg-[#D9A52E] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
          >
            <Phone className="h-4 w-4" />
            <span>Call {COMPANY.phones[0].display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
