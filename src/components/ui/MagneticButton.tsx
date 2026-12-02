import { type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function MagneticButton({
  to,
  href,
  children,
  className = "cta",
  type = "button",
  onClick,
  disabled,
}: Props) {
  const reduce = usePrefersReducedMotion();

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce || !window.matchMedia("(pointer:fine)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * 0.16}px, ${dy * 0.2 - 2}px)`;
  };
  const onLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const handlers = { onMouseMove: onMove, onMouseLeave: onLeave, className };

  if (to) {
    return (
      <Link to={to} {...handlers} onClick={onClick}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} {...handlers}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} {...handlers} onClick={onClick}>
      {children}
    </button>
  );
}
