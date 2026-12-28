"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { AnimatedWords } from "@/components/TextFx";

const subscribeNoop = () => () => {};
const detectWebgl = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

const BACKDROP = "/images/hero-backdrop.webp";

const SteelScene = dynamic(() => import("./SteelScene"), { ssr: false });

/** true while the surrounding hero stage is on screen */
const StageShown = createContext(false);

interface BeatProps {
  progress: MotionValue<number>;
  from: number;
  to: number;
  first?: boolean;
  last?: boolean;
  children: ReactNode;
}

function Beat({ progress, from, to, first, last, children }: BeatProps) {
  const fade = 0.04;
  const stops = [
    Math.max(0, from - fade),
    from,
    to,
    Math.min(1, to + fade),
  ];
  const opacity = useTransform(
    progress,
    stops,
    [first ? 1 : 0, 1, 1, last ? 1 : 0]
  );
  const y = useTransform(
    progress,
    stops,
    [first ? 0 : 28, 0, 0, last ? 0 : -28]
  );
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  const shown = useSyncExternalStore(
    (notify) => opacity.on("change", notify),
    () => opacity.get() > 0.4,
    () => !!first
  );

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute inset-x-0 top-0 mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 lg:pt-0 lg:top-1/2 lg:-translate-y-1/2"
    >
      <div className="fx-stage max-w-xl" data-shown={shown ? "" : undefined}>
        <StageShown.Provider value={shown}>{children}</StageShown.Provider>
      </div>
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2.5 sm:gap-3">
      <span className="fx-rule h-0.5 w-6 shrink-0 bg-[#D9A52E] sm:w-10" />
      <span className="text-[10px] font-bold uppercase tracking-[0.12em] leading-snug text-[#D9A52E] sm:text-xs sm:tracking-[0.22em]">
        {children}
      </span>
    </div>
  );
}

function StageTitle({ text, accent }: { text: string; accent: number }) {
  return <AnimatedWords className={H2} text={text} accent={accent} show={useContext(StageShown)} />;
}

const H2 =
  "font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl";
const P = "mt-5 max-w-lg text-base leading-relaxed text-[#C9D3DF] sm:text-lg";

export function HeroScroll({ fallback }: { fallback: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const webgl = useSyncExternalStore(subscribeNoop, detectWebgl, () => true);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hint = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  // the coil sits behind the copy in the plates stage, so dim that side more
  const plateScrim = useTransform(scrollYProgress, [0.4, 0.45, 0.62, 0.67], [0, 1, 1, 0]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduce || !webgl) return <>{fallback}</>;

  return (
    <section ref={ref} className="relative h-[300svh] bg-[#040f1f] lg:h-[540vh]">
      <div className="sticky top-0 h-svh overflow-hidden text-white">
        {/* still photo while the 3D scene loads */}
        <div className="absolute inset-0">
          <Image
            src={BACKDROP}
            alt=""
            fill
            priority
            unoptimized
            crossOrigin="anonymous"
            sizes="100vw"
            className="object-cover brightness-[0.4]"
          />
        </div>

        {/* 3D scene */}
        <div className="absolute inset-0">
          <SteelScene progress={scrollYProgress} active={inView} backdrop={BACKDROP} />
        </div>

        {/* readability gradient on the text side, plus a lens vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030c18]/90 via-[#030c18]/35 to-transparent lg:bg-gradient-to-r lg:from-[#030c18]/90 lg:via-[#030c18]/45 lg:via-40% lg:to-transparent lg:to-65%"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,transparent_50%,rgba(2,8,17,0.7)_100%)]"
        />

        <motion.div
          aria-hidden="true"
          style={{ opacity: plateScrim }}
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#030c18] from-20% via-[#030c18]/85 via-45% to-transparent to-62% lg:block"
        />

        {/* text beats */}
        <div className="absolute inset-0">
          <Beat progress={scrollYProgress} from={0} to={0.15} first>
            <Eyebrow>{COMPANY.heroLabel}</Eyebrow>
            <AnimatedWords
              as="h1"
              onLoad
              accent={2}
              className="font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              text={COMPANY.heroHeadline}
            />
            <p className={`fx-follow ${P}`}>{COMPANY.heroDescription}</p>
            <div className="fx-follow mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="fx-shine inline-flex items-center justify-center gap-2.5 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] shadow-lg transition-colors hover:bg-[#C29122]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-[#D9A52E] hover:bg-white/10"
              >
                <span>Get a Quote</span>
              </Link>
            </div>
            <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-semibold uppercase tracking-wider text-[#AEB8C4] sm:flex">
              <span className="inline-flex items-center gap-2 text-white">
                <ShieldCheck className="h-4 w-4 text-[#D9A52E]" />
                {COMPANY.certification} Certified
              </span>
              <span>{COMPANY.experienceText}</span>
            </div>
          </Beat>

          <Beat progress={scrollYProgress} from={0.2} to={0.37}>
            <Eyebrow>Steel Coils</Eyebrow>
            <StageTitle text="Hot & Cold Rolled Coils, Unwound to Spec" accent={2} />
            <p className={`fx-follow ${P}`}>
              HR and CR coils for sheet metal forming, tube and pipe making and
              precision engineering.
            </p>
          </Beat>

          <Beat progress={scrollYProgress} from={0.43} to={0.63}>
            <Eyebrow>Steel Plates</Eyebrow>
            <StageTitle text="Plates in Every Grade and Thickness" accent={2} />
            <p className={`fx-follow ${P}`}>
              IS 2062, EN 10025 and ASTM A572 grades, plus wear resistant, boiler
              quality and alloy plates for heavy industry.
            </p>
          </Beat>

          <Beat progress={scrollYProgress} from={0.69} to={0.83}>
            <Eyebrow>Steel Round Bars</Eyebrow>
            <StageTitle text="Round Bars Cut for Precision Work" accent={2} />
            <p className={`fx-follow ${P}`}>
              Alloy, carbon and special steel round bars for shafts, gears,
              forgings and machined components.
            </p>
          </Beat>

          <Beat progress={scrollYProgress} from={0.89} to={1} last>
            <Eyebrow>Import, Export &amp; Delivery</Eyebrow>
            <StageTitle text="One Partner, From Sourcing to Your Site" accent={2} />
            <p className={`fx-follow ${P}`}>
              Material, testing, processing and logistics from Coimbatore to
              customers across India and abroad.
            </p>
            <div className="fx-follow mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="fx-shine inline-flex items-center justify-center gap-2.5 bg-[#D9A52E] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] shadow-lg transition-colors hover:bg-[#C29122]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-[#D9A52E] hover:bg-white/10"
              >
                <span>Our Services</span>
              </Link>
            </div>
          </Beat>
        </div>

        {/* scroll hint + progress */}
        <motion.div
          style={{ opacity: hint }}
          className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#AEB8C4]"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#D9A52E]" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <motion.div style={{ width: bar }} className="h-full bg-[#D9A52E]" />
        </div>
      </div>
    </section>
  );
}
