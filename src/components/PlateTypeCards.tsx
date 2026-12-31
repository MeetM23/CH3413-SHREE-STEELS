"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { type PlateType } from "@/lib/company";
import { Reveal } from "./MotionPrimitives";

/** Image, title and short detail for each product type; "Read More" opens the full note. */
export function PlateTypeCards({
  items,
  onEnquire,
}: {
  items: PlateType[];
  onEnquire: (type: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<PlateType>(items[0]);

  const open = (plate: PlateType) => {
    setActive(plate);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((plate) => (
          <Reveal key={plate.name} className="h-full">
            <button
              type="button"
              onClick={() => open(plate)}
              aria-haspopup="dialog"
              className="fx-card group flex h-full w-full flex-col border border-[#AEB8C4]/40 bg-[#F5F7FA] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E] hover:shadow-xl"
            >
              <span className="relative block aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={plate.image}
                  alt={plate.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="font-heading text-lg font-bold text-[#071B35]">
                  {plate.name}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5A6D]">
                  {plate.summary}
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B35] group-hover:text-[#C29122]">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="plate-dialog-title"
        // a click on the dialog element itself can only be the backdrop
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[96svh] w-[min(62rem,calc(100%-1.5rem))] overflow-y-auto bg-white p-0 text-[#172638] shadow-2xl backdrop:bg-[#030c18]/75"
      >
        {/* side by side on wide screens so everything is visible without scrolling */}
        <div className="grid md:grid-cols-[2fr_3fr]">
          <div className="relative h-32 border-b-4 border-[#D9A52E] sm:h-44 md:h-auto md:border-b-0 md:border-r-4">
            <Image
              src={active.image}
              alt={active.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          <div className="p-4 sm:p-6">
            <h3
              id="plate-dialog-title"
              className="pr-10 font-heading text-lg font-extrabold leading-tight text-[#071B35] sm:text-2xl md:pr-8"
            >
              {active.name}
            </h3>
            <p className="mt-2 text-[13px] leading-snug text-[#4A5A6D] sm:text-sm sm:leading-relaxed">
              {active.details}
            </p>
            <ul className="mt-3 space-y-1 text-[13px] leading-snug sm:text-sm">
              {active.uses.map((use) => (
                <li key={use} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A52E]" />
                  <span>{use}</span>
                </li>
              ))}
            </ul>

            {active.grades && (
              <div className="mt-3 border-t border-[#AEB8C4]/30 pt-3">
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#071B35]">
                  Available Grades
                </h4>
                <dl className="mt-2 space-y-1.5">
                  {active.grades.map((group) => (
                    <div key={`${group.standard} ${group.items[0]}`} className="grid grid-cols-[5.5rem_1fr] items-start gap-2 sm:grid-cols-[7rem_1fr]">
                      <dt className="pt-1 text-[10px] font-bold uppercase leading-tight tracking-wider text-[#4A5A6D] sm:text-[11px]">
                        {group.standard}
                      </dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <button
                            key={item}
                            type="button"
                            title={`Request enquiry for ${group.standard} ${item}`}
                            onClick={() => {
                              close();
                              onEnquire(`${group.standard} ${item}`);
                            }}
                            className="border border-[#AEB8C4]/60 bg-[#F5F7FA] px-2 py-1 text-[11px] font-semibold text-[#071B35] transition-colors hover:border-[#D9A52E] hover:bg-[#071B35] hover:text-white sm:text-xs"
                          >
                            {item}
                          </button>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                close();
                onEnquire(active.name);
              }}
              className="fx-shine mt-4 inline-flex items-center gap-2 bg-[#D9A52E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071B35] hover:bg-[#C29122]"
            >
              <span>Request Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center bg-[#071B35] text-white hover:text-[#D9A52E]"
        >
          <X className="h-5 w-5" />
        </button>
      </dialog>
    </>
  );
}
