import { PRODUCT_CATEGORIES } from "@/lib/company";

const ITEMS = PRODUCT_CATEGORIES.flatMap((category) => category.types);

/** Endless strip of the steel we supply. The second copy only exists to loop seamlessly. */
export function SteelTicker() {
  return (
    <div className="fx-marquee-wrap overflow-hidden border-b-2 border-[#D9A52E] bg-[#071B35] py-3.5">
      <div className="fx-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-6 pr-6 font-heading text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap text-[#AEB8C4]"
              >
                {item}
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#D9A52E]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
