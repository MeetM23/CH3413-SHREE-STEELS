import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "dark",
  showTagline = true,
}: BrandLogoProps) {
  const sriColor = variant === "light" ? "text-[#D9A52E]" : "text-[#164E87]";
  const titleColor = variant === "light" ? "text-white" : "text-[#164E87]";
  const taglineColor =
    variant === "light" ? "text-[#AEB8C4]" : "text-[#4A5A6D]";

  return (
    <Link
      href="/"
      className="group inline-flex flex-col items-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E]"
      aria-label="Shree Steels - Home"
    >
      <div className="flex flex-col items-center">
        <span
          lang="ta"
          style={{ fontFamily: "var(--font-noto-tamil), sans-serif" }}
          className={`text-sm font-bold leading-none tracking-normal transition-colors ${sriColor}`}
        >
          ஸ்ரீ
        </span>
        <span
          style={{ fontFamily: "var(--font-roboto-slab), serif" }}
          className={`mt-0.5 text-xl font-extrabold tracking-wide leading-none sm:text-[22px] ${titleColor}`}
        >
          SHREE STEELS
        </span>
      </div>
      {showTagline && (
        <span
          className={`mt-1 whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.11em] leading-none sm:text-[10px] sm:tracking-[0.18em] ${taglineColor}`}
        >
          Steel Traders | Import &amp; Export
        </span>
      )}
    </Link>
  );
}
