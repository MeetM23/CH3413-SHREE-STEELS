import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";
import { AnimatedWords } from "@/components/TextFx";

export const metadata: Metadata = {
  title: "Steel Products | Plates, Coils, Round Bars & Structural Steel",
  description:
    "Explore Shree Steels product range: Mild Steel, High Tensile, Wear & Abrasion Resistant, Alloy, Boiler Quality, Chequered & Carbon Steel Plates, HR/CR Coils, and Steel Round Bars.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        label="Product Catalogue"
        title="Industrial Steel Product Range"
        subtitle="Comprehensive steel plates, coils, round bars and structural sections in varied grades, specifications, thicknesses, and sizes for industrial applications."
        breadcrumb="Products"
      />

      <ProductsCatalogue />

      {/* Customized Sourcing Banner */}
      <section className="border-t border-[#AEB8C4]/30 bg-[#071B35] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <AnimatedWords className="font-heading text-2xl font-extrabold text-white sm:text-3xl" text="Need Customized Material Sourcing?" />
            <p className="mt-2 text-sm leading-relaxed text-[#AEB8C4] sm:text-base">
              Share your required grade, thickness or diameter, and quantity
              with our team for tailored sourcing solutions.
            </p>
          </div>
          <Link
            href="/contact"
            className="fx-shine inline-flex shrink-0 items-center gap-2 bg-[#D9A52E] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] transition-colors hover:bg-[#C29122]"
          >
            <span>Send Requirement</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
