"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { PRODUCT_CATEGORIES, COMPANY } from "@/lib/company";
import { EnquiryModal } from "./EnquiryModal";
import { Reveal, ParallaxLayer } from "./MotionPrimitives";
import { PlateTypeCards } from "./PlateTypeCards";
import { AnimatedWords } from "@/components/TextFx";

export function ProductsCatalogue() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");

  const visibleCategories =
    activeFilter === "all"
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((c) => c.slug === activeFilter);

  const handleEnquiry = (categoryName: string, grade = "") => {
    setSelectedCategory(categoryName);
    setSelectedGrade(grade);
    setModalOpen(true);
  };

  return (
    <>
      {/* Sticky Category Filter Bar */}
      <div className="border-b border-[#AEB8C4]/30 bg-[#F5F7FA]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeFilter === "all"
                  ? "bg-[#071B35] text-white"
                  : "border border-[#AEB8C4]/50 bg-white text-[#071B35] hover:border-[#D9A52E]"
              }`}
            >
              All Categories
            </button>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.slug)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeFilter === cat.slug
                    ? "bg-[#071B35] text-white"
                    : "border border-[#AEB8C4]/50 bg-white text-[#071B35] hover:border-[#D9A52E]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A5A6D]">
            <ShieldCheck className="h-4 w-4 text-[#D9A52E]" />
            <span>{COMPANY.certification} Quality-Focused Supply</span>
          </div>
        </div>
      </div>

      {/* Product Detail Sections */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
          {visibleCategories.map((product, index) => (
            <Reveal key={product.id} delay={0.05}>
              <article
                id={product.slug}
                className="scroll-mt-28 border border-[#AEB8C4]/40 bg-white shadow-sm"
              >
                {/* Top: image + overview */}
                <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] overflow-hidden border border-[#AEB8C4]/40 bg-[#071B35] shadow-md">
                      <ParallaxLayer className="absolute inset-0" distance={22}>
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          quality={90}
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover"
                        />
                      </ParallaxLayer>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/55 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 border-l-2 border-[#D9A52E] bg-[#071B35]/85 px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                        {product.shortTitle}
                      </div>
                    </div>
                  </div>

                  <div className="relative lg:col-span-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-4 right-0 select-none font-heading text-7xl font-extrabold leading-none text-[#071B35]/[0.05] sm:text-8xl"
                    >
                      0{index + 1}
                    </span>
                    <span className="relative inline-flex items-center gap-2 bg-[#071B35] px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#D9A52E]">
                      <Layers className="h-3.5 w-3.5" />
                      Category 0{index + 1}
                    </span>
                    <AnimatedWords className="relative mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text={product.name} />
                    <div className="mt-3 h-1 w-14 bg-[#D9A52E]" />
                    <p className="mt-4 text-base leading-relaxed text-[#4A5A6D]">
                      {product.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-[#172638]">
                      {product.applications.slice(0, 3).map((app) => (
                        <li key={app} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleEnquiry(product.name)}
                      className="fx-shine mt-6 inline-flex items-center gap-2 bg-[#D9A52E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#071B35] shadow-sm transition-colors hover:bg-[#C29122]"
                    >
                      <span>Request Product Enquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Key facts row */}
                <div className="grid grid-cols-2 gap-3 px-6 sm:px-8 lg:grid-cols-4">
                  {[
                    { value: String(product.types.length), label: "Product Types" },
                    {
                      value: product.grades ? String(product.grades.length) : "Multiple",
                      label: product.grades ? "Standard Grades" : "Grades Available",
                    },
                    { value: "ISO", label: "9001:2015 Certified", gold: true },
                    { value: "Custom", label: "Sourcing on Request" },
                  ].map((fact) => (
                    <div
                      key={fact.label}
                      className="border border-[#AEB8C4]/40 border-t-2 border-t-[#D9A52E] bg-[#F5F7FA] px-4 py-3.5"
                    >
                      <div
                        className={`font-heading text-xl font-extrabold ${
                          fact.gold ? "text-[#D9A52E]" : "text-[#071B35]"
                        }`}
                      >
                        {fact.value}
                      </div>
                      <div className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-[#4A5A6D]">
                        {fact.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Details */}
                <div className="space-y-7 p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                      Available Types
                    </h3>
                    {product.id === "steel-plates" ? (
                      <PlateTypeCards onEnquire={(type) => handleEnquiry(product.name, type)} />
                    ) : (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {product.types.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => handleEnquiry(product.name, type)}
                            title={`Request enquiry for ${type}`}
                            className="inline-flex items-center gap-1.5 border border-[#AEB8C4]/60 bg-white px-3 py-2 text-xs font-semibold text-[#071B35] transition-colors hover:border-[#D9A52E] hover:bg-[#071B35] hover:text-white"
                          >
                            <Check className="h-3.5 w-3.5 text-[#D9A52E]" />
                            <span>{type}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                      Industrial Applications
                    </h3>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                      {product.applications.map((app) => (
                        <li
                          key={app}
                          className="border-l-2 border-[#D9A52E] bg-[#F5F7FA] px-3.5 py-3 text-sm leading-snug text-[#172638]"
                        >
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {product.grades && (
                    <div>
                      <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                        Grades &amp; Specifications Available
                      </h3>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {product.grades.map((grade) => (
                          <button
                            key={grade.name}
                            type="button"
                            onClick={() => handleEnquiry(product.name, grade.name)}
                            title={`Request enquiry for ${grade.name}`}
                            className="fx-card border border-[#AEB8C4]/40 bg-[#F5F7FA] p-4 text-left transition-colors hover:border-[#D9A52E]"
                          >
                            <span className="inline-block bg-[#071B35] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#D9A52E]">
                              {grade.standard}
                            </span>
                            <div className="mt-2 font-heading text-sm font-bold text-[#071B35]">
                              {grade.name}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6D]">
                              {grade.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="border-t border-[#AEB8C4]/30 pt-5 text-xs text-[#4A5A6D]">
                    Click any type or grade above to pre-fill your enquiry.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCategory={selectedCategory}
        defaultGrade={selectedGrade}
      />
    </>
  );
}
