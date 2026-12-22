import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  User,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us | Request a Steel Quote",
  description:
    "Contact Shree Steels in Neelambur, Coimbatore. Call +91 98652 81767 or +91 80720 46887, email shreesteelscbe62@gmail.com, or send a business enquiry online.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get In Touch"
        title="Contact Shree Steels"
        subtitle="Connect with our team in Neelambur, Coimbatore to request quotations, discuss steel grades, or explore customized sourcing solutions."
        breadcrumb="Contact Us"
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Verified Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="border-t-4 border-[#D9A52E] bg-[#071B35] p-7 text-white shadow-lg sm:p-8">
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#D9A52E]">
                        {COMPANY.tagline}
                      </span>
                      <h2 className="mt-1 font-heading text-2xl font-extrabold">
                        {COMPANY.name}
                      </h2>
                    </div>
                    <div className="inline-flex items-center gap-1.5 border border-[#D9A52E]/40 bg-[#0B2343] px-2.5 py-1 text-[11px] font-bold text-[#D9A52E]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{COMPANY.certification}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex items-start gap-3.5">
                      <User className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#AEB8C4]">
                          Contact Person
                        </div>
                        <div className="mt-0.5 font-semibold text-white">
                          {COMPANY.contactPerson}
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#AEB8C4]">
                          Office Address
                        </div>
                        <div className="mt-0.5 leading-relaxed text-[#E2E8F0]">
                          {COMPANY.address}
                        </div>
                        <a
                          href={COMPANY.mapDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#D9A52E] hover:underline"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#AEB8C4]">
                          Phone Numbers
                        </div>
                        <div className="mt-1 flex flex-col space-y-1">
                          {COMPANY.phones.map((phone) => (
                            <a
                              key={phone.raw}
                              href={phone.href}
                              className="font-semibold text-white transition-colors hover:text-[#D9A52E]"
                            >
                              {phone.display}
                            </a>
                          ))}
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#AEB8C4]">
                          Email Address
                        </div>
                        <a
                          href={COMPANY.emailHref}
                          className="mt-0.5 block break-all font-semibold text-white transition-colors hover:text-[#D9A52E]"
                        >
                          {COMPANY.email}
                        </a>
                      </div>
                    </li>
                  </ul>

                  <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-6">
                    <a
                      href={COMPANY.phones[0].href}
                      className="inline-flex items-center justify-center gap-2 bg-[#D9A52E] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#128C7E] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0E7367]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Business Enquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="border border-[#AEB8C4]/40 bg-[#F5F7FA] p-6 sm:p-10">
                  <div className="mb-6 border-b border-[#AEB8C4]/30 pb-5">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
                      Direct Quotation
                    </span>
                    <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#071B35] sm:text-3xl">
                      Send a Business Enquiry
                    </h2>
                    <p className="mt-2 text-sm text-[#4A5A6D]">
                      Share your steel product, grade, and quantity
                      requirements. Our team will respond promptly.
                    </p>
                  </div>

                  <EnquiryForm mode="contact" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location Embed */}
      <section className="border-t border-[#AEB8C4]/30 bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9A52E]">
                Location Map
              </span>
              <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#071B35]">
                Visit Us in Neelambur, Coimbatore
              </h2>
              <p className="mt-1 text-xs text-[#4A5A6D] sm:text-sm">
                {COMPANY.address}
              </p>
            </div>
            <a
              href={COMPANY.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#071B35] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#071B35] hover:text-white"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D9A52E]" />
            </a>
          </div>

          <div className="relative h-[280px] w-full overflow-hidden border border-[#AEB8C4]/50 bg-[#E2E8F0] shadow-sm sm:h-[360px] lg:h-[420px]">
            <iframe
              title="Shree Steels Location Map - Neelambur, Coimbatore"
              src={COMPANY.mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
