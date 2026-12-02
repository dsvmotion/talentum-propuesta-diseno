import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Props = {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
};

export function SplitHeadline({ lines, as = "h2", className }: Props) {
  const Tag = as;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15, margin: "0px 0px -8% 0px" });

  return (
    <Tag ref={ref} className={className ?? (as === "h1" ? "hero-title" : "section-h")}>
      {lines.map((line, i) => (
        <span className="line" key={line}>
          {reduce ? (
            <span>{line}</span>
          ) : (
            <motion.span
              initial={{ y: "110%" }}
              animate={inView ? { y: "0%" } : { y: "110%" }}
              transition={{
                duration: as === "h1" ? 1 : 0.85,
                delay: 0.06 + i * 0.08,
                ease: [0.23, 1, 0.32, 1],
              }}
              style={{ display: "block" }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}
