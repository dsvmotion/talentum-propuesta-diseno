import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cases, type CaseFile } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { BlurFade } from "@/components/ui/BlurFade";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  items?: CaseFile[];
  teaser?: boolean;
  heading?: string[];
  lede?: string;
};

export function CasesDepthFrame({
  items,
  teaser = false,
  heading = ["Casos publicados."],
  lede = "Solo se nombra a la organización cuando Talentum lo ha publicado. No añadimos resultados que la web no publica.",
}: Props) {
  const list = items ?? (teaser ? cases.slice(0, 3) : cases);
  const root = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const files = root.current?.querySelectorAll(".files .file");
      if (!files?.length) return;
      gsap.fromTo(
        files,
        { z: -160, y: 36, rotationX: 8, autoAlpha: 0 },
        {
          z: 0,
          y: 0,
          rotationX: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: files[0].parentElement, start: "top 82%" },
        },
      );
    },
    { scope: root, dependencies: [reduce, list.length] },
  );

  return (
    <section className="section" ref={root}>
      <div className="wrap">
        <div className="grid">
          <SplitHeadline lines={heading} />
          <BlurFade>
            <p className="lede">{lede}</p>
          </BlurFade>
          <div className="files">
            {list.map((c) => {
              const inner = (
                <>
                  <span className="id">{c.id}</span>
                  <h3>{c.title}</h3>
                  <p className="meta">{c.meta}</p>
                </>
              );
              return teaser ? (
                <Link className={`file${c.lead ? " lead" : ""}`} to="/casos" key={c.id}>
                  {inner}
                </Link>
              ) : (
                <article className={`file${c.lead ? " lead" : ""}`} key={c.id}>
                  {inner}
                </article>
              );
            })}
          </div>
          {teaser ? (
            <p style={{ gridColumn: "1 / -1", margin: "20px 0 0" }}>
              <MagneticButton className="cta cta-ghost dark" to="/casos">
                Ver todos los case files
              </MagneticButton>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
