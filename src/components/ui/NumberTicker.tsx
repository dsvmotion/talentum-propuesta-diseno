/**
 * Adapted from Magic UI NumberTicker
 * https://github.com/magicuidesign/magicui
 * MIT License © Magic UI
 */
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

type Props = ComponentPropsWithoutRef<"span"> & {
  value: number;
  startValue?: number;
  prefix?: string;
};

export function NumberTicker({
  value,
  startValue = 0,
  prefix = "",
  className,
  ...props
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsub = springValue.on("change", (latest) => {
      if (!ref.current) return;
      const n = Math.round(latest);
      ref.current.textContent = `${prefix}${n.toLocaleString("es-ES")}`;
    });
    return unsub;
  }, [springValue, prefix]);

  return (
    <span ref={ref} className={className} {...props}>
      {prefix}
      {startValue.toLocaleString("es-ES")}
    </span>
  );
}
