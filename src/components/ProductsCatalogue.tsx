"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { PRODUCT_CATEGORIES, COMPANY } from "@/lib/company";
import { EnquiryModal } from "./EnquiryModal";
import { Reveal } from "./MotionPrimitives";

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
                <div className="grid lg:grid-cols-12">
                  {/* Product Image */}
                  <div
                    className={`relative min-h-[280px] bg-[#071B35] lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 border-l-2 border-[#D9A52E] bg-[#071B35]/85 px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                      {product.shortTitle}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 sm:p-10 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D9A52E]">
                        <Layers className="h-3.5 w-3.5" />
                        Category 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#071B35] sm:text-3xl">
                      {product.name}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#4A5A6D]">
                      {product.description}
                    </p>

                    <div className="mt-7 grid gap-6 border-t border-[#AEB8C4]/30 pt-6 sm:grid-cols-2">
                      {/* Available Types */}
                      <div>
                        <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                          Available Types &amp; Grades
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-[#172638]">
                          {product.types.map((type) => (
                            <li key={type} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                              <button
                                type="button"
                                onClick={() =>
                                  handleEnquiry(product.name, type)
                                }
                                className="text-left transition-colors hover:text-[#071B35] hover:underline decoration-[#D9A52E] underline-offset-4"
                                title={`Request enquiry for ${type}`}
                              >
                                {type}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Industrial Applications */}
                      <div>
                        <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                          Industrial Applications
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-[#4A5A6D]">
                          {product.applications.map((app) => (
                            <li key={app} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#071B35]" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#AEB8C4]/30 pt-6">
                      <button
                        type="button"
                        onClick={() => handleEnquiry(product.name)}
                        className="inline-flex items-center gap-2 bg-[#D9A52E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#071B35] shadow-sm transition-colors hover:bg-[#C29122]"
                      >
                        <span>Request Product Enquiry</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <span className="text-xs text-[#4A5A6D]">
                        Click any grade above to pre-fill your enquiry
                      </span>
                    </div>
                  </div>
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
