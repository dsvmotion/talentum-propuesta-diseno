import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { programs, type Program } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { BlurFade } from "@/components/ui/BlurFade";
import { useIsCompact } from "@/hooks/useIsCompact";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  items?: Program[];
  teaser?: boolean;
  heading?: string[];
  lede?: string;
};

export function CardsOrbitFrame({
  items,
  teaser = false,
  heading = ["Ocho programas,", "a medida."],
  lede = "La ficha técnica recoge solo el formato que Talentum ha publicado. El siguiente paso es una primera conversación.",
}: Props) {
  const list = items ?? (teaser ? programs.slice(0, 3) : programs);
  const root = useRef<HTMLElement>(null);
  const compact = useIsCompact();
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      ScrollTrigger.config({ ignoreMobileResize: true });
      if (compact) ScrollTrigger.normalizeScroll(true);
      const orbit = root.current?.querySelector(".orbit-mods");
      const wrap = root.current;
      if (!orbit || !wrap) return;
      const cards = orbit.querySelectorAll(".mod");
      gsap.set(orbit, { perspective: compact ? 1000 : 1400, transformStyle: "preserve-3d" });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: compact ? "top 64px" : "top 80px",
          end: compact ? "+=150%" : "+=180%",
          pin: true,
          pinSpacing: true,
          scrub: compact ? 0.45 : 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(
        cards,
        {
          z: (i: number) => (compact ? -50 - i * 20 : -260 - Math.abs(i - 1) * 40),
          rotationY: (i: number) =>
            compact ? (i % 2 === 0 ? 12 : -12) : (i - (cards.length - 1) / 2) * 38,
          rotationX: compact ? 8 : 0,
          x: (i: number) => (compact ? 0 : (i - (cards.length - 1) / 2) * 40),
          y: (i: number) => (compact ? 12 + i * 10 : 30),
          autoAlpha: 1,
        },
        {
          z: 0,
          rotationY: 0,
          rotationX: 0,
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.04,
        },
      );
    },
    { scope: root, dependencies: [compact, reduce, list.length] },
  );

  return (
    <section className="section mist orbit-story" ref={root}>
      <div className="wrap">
        <div className="grid orbit-pin">
          <SplitHeadline lines={heading} />
          <BlurFade>
            <p className="lede">{lede}</p>
          </BlurFade>
          <div className="mods orbit-mods">
            {list.map((p) => {
              const inner = (
                <>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <div className="fiche">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </>
              );
              return teaser ? (
                <Link className={`mod${p.wide ? " wide" : ""}`} to="/programas" key={p.title}>
                  {inner}
                </Link>
              ) : (
                <article className={`mod${p.wide ? " wide" : ""}`} key={p.title}>
                  {inner}
                </article>
              );
            })}
          </div>
          {teaser ? (
            <p style={{ gridColumn: "1 / -1", margin: "8px 0 0" }}>
              <MagneticButton className="cta cta-ghost dark" to="/programas">
                Ver los ocho programas
              </MagneticButton>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
