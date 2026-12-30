"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/company";
import { EnquiryModal } from "./EnquiryModal";
import { Reveal, ParallaxLayer } from "./MotionPrimitives";
import { AnimatedWords } from "@/components/TextFx";

export function HomeProductsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const openEnquiry = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setModalOpen(true);
  };

  return (
    <>
      <section className="bg-[#F5F7FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#AEB8C4]/40 pb-8 md:flex-row md:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 bg-[#D9A52E]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#071B35]">
                    Product Portfolio
                  </span>
                </div>
                <AnimatedWords className="font-heading text-3xl font-extrabold tracking-tight text-[#071B35] sm:text-4xl" text="Our Steel Product Range" />
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:text-[#D9A52E]"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.08}>
                <article className="fx-card group flex h-full flex-col border border-[#AEB8C4]/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E] hover:shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#071B35]">
                    <ParallaxLayer className="absolute inset-0" distance={16}>
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </ParallaxLayer>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 border-l-2 border-[#D9A52E] pl-2.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
                      {product.shortTitle}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-bold text-[#071B35]">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A6D]">
                      {product.description}
                    </p>

                    <div className="mt-5 flex-1 border-t border-[#AEB8C4]/30 pt-4">
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#071B35]">
                        Available Types
                      </p>
                      <ul className="grid grid-cols-1 gap-1.5 text-xs text-[#172638]">
                        {product.types.map((type) => (
                          <li key={type} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A52E]" />
                            <span>{type}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#AEB8C4]/30 pt-5">
                      <button
                        type="button"
                        onClick={() => openEnquiry(product.name)}
                        className="flex-1 bg-[#D9A52E] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
                      >
                        Request Enquiry
                      </button>
                      <Link
                        href={`/products#${product.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 border border-[#071B35] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#071B35] hover:text-white"
                      >
                        <span>Explore Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCategory={selectedCategory}
      />
    </>
  );
}
