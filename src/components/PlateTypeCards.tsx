"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { PLATE_TYPES, type PlateType } from "@/lib/company";
import { Reveal } from "./MotionPrimitives";

/** Image, title and short detail for each plate type; "Read More" opens the full note. */
export function PlateTypeCards({ onEnquire }: { onEnquire: (type: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<PlateType>(PLATE_TYPES[0]);

  const open = (plate: PlateType) => {
    setActive(plate);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLATE_TYPES.map((plate) => (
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
        className="m-auto max-h-[90svh] w-[min(36rem,calc(100%-2rem))] overflow-y-auto bg-white p-0 text-[#172638] shadow-2xl backdrop:bg-[#030c18]/75"
      >
        <div className="relative aspect-[16/9]">
          <Image
            src={active.image}
            alt={active.name}
            fill
            sizes="576px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#071B35] text-white hover:text-[#D9A52E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="border-t-4 border-[#D9A52E] p-6">
          <h3 id="plate-dialog-title" className="font-heading text-2xl font-extrabold text-[#071B35]">
            {active.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5A6D]">{active.details}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {active.uses.map((use) => (
              <li key={use} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              close();
              onEnquire(active.name);
            }}
            className="fx-shine mt-6 inline-flex items-center gap-2 bg-[#D9A52E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#071B35] hover:bg-[#C29122]"
          >
            <span>Request Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </dialog>
    </>
  );
}
