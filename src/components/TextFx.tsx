"use client";

import { Fragment, useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";

interface AnimatedWordsProps {
  text: string;
  as?: "h1" | "h2" | "span";
  className?: string;
  /** how many words at the end get the gold shimmer */
  accent?: number;
  /** animate as soon as the page paints (above the fold) */
  onLoad?: boolean;
  /** control the reveal from outside instead of on scroll into view */
  show?: boolean;
}

/** Heading whose words rise into place one after another. Styles live in globals.css. */
export function AnimatedWords({
  text,
  as: Tag = "h2",
  className = "",
  accent = 0,
  onLoad,
  show,
}: AnimatedWordsProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const words = text.split(" ");

  return (
    <Tag
      ref={ref}
      className={`fx-words ${className}`}
      data-load={onLoad ? "" : undefined}
      data-shown={!onLoad && (show ?? inView) ? "" : undefined}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="fx-mask">
            <span
              className={`fx-word ${i >= words.length - accent ? "fx-gold" : ""}`}
              style={{ "--i": i } as CSSProperties}
            >
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Uncovers its content with a gold blade sweeping across, once, on scroll. */
export function WipeReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className={`fx-wipe ${className}`} data-shown={inView ? "" : undefined}>
      {children}
    </div>
  );
}
