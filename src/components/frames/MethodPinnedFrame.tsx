import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { methodSteps } from "@/data/content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { useIsCompact } from "@/hooks/useIsCompact";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  heading?: string[];
  lede?: string;
};

export function MethodPinnedFrame({
  heading = ["El método", "que ya usan."],
  lede = "Triángulo SySt®, CTT® y PDA Assessment. Talentum publica un método propio; la web actual no describe los vértices del triángulo, y aquí tampoco los reconstruimos.",
}: Props) {
  const root = useRef<HTMLElement>(null);
  const compact = useIsCompact();
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      ScrollTrigger.config({ ignoreMobileResize: true });
      if (compact) ScrollTrigger.normalizeScroll(true);
      const pin = root.current;
      if (!pin) return;
      const cards = pin.querySelectorAll(".method-stage .mcard");
      const dots = pin.querySelectorAll(".method-dots span");
      if (!cards.length) return;
      const fly = compact ? 280 : 420;
      const yaw = compact ? 28 : 42;
      gsap.set(cards, {
        z: compact ? -180 : -280,
        rotationY: compact ? 18 : 28,
        rotationX: 8,
        y: compact ? 24 : 40,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(cards[0], { z: 0, rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: compact ? "top 64px" : "top 72px",
          end: compact ? "+=220%" : "+=280%",
          pin: true,
          pinSpacing: true,
          scrub: compact ? 0.45 : 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(cards.length - 1, Math.floor(self.progress * cards.length * 0.999));
            dots.forEach((d, n) => d.classList.toggle("is-on", n === i));
          },
        },
      });
      cards.forEach((card, i) => {
        const start = i / cards.length;
        if (i > 0) {
          tl.fromTo(
            card,
            {
              z: -fly,
              rotationY: i % 2 === 0 ? yaw : -yaw,
              rotationX: 10,
              y: compact ? 50 : 80,
              autoAlpha: 0,
            },
            { z: 0, rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1, duration: 0.22, ease: "power2.out" },
            start,
          );
        }
        if (i < cards.length - 1) {
          tl.to(
            card,
            {
              z: compact ? -140 : -180,
              rotationY: i % 2 === 0 ? -18 : 18,
              y: compact ? -18 : -30,
              autoAlpha: 0,
              duration: 0.18,
              ease: "power2.in",
            },
            i === 0 ? 0.02 : start + 0.18,
          );
        }
      });
    },
    { scope: root, dependencies: [compact, reduce] },
  );

  return (
    <section className="section forest method-story" ref={root}>
      <div className="method-pin">
        <div className="method-copy">
          <SplitHeadline lines={heading} />
          <p className="lede">{lede}</p>
          <div className="method-dots" aria-hidden="true">
            {methodSteps.map((s, i) => (
              <span key={s.title} className={i === 0 ? "is-on" : ""} />
            ))}
          </div>
        </div>
        <div className="method-stage">
          {methodSteps.map((s, i) => (
            <article className="mcard" data-step={i} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
