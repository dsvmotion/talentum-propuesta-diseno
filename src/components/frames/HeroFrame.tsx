import { lazy, Suspense, useEffect, useState } from "react";
import { images } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { useIsCompact } from "@/hooks/useIsCompact";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HeroScene = lazy(() => import("./HeroScene"));

export function HeroFrame() {
  const compact = useIsCompact();
  const reduce = usePrefersReducedMotion();
  const [live, setLive] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setMountScene(true), compact ? 200 : 80);
    return () => window.clearTimeout(id);
  }, [reduce, compact]);

  useEffect(() => {
    const stage = document.querySelector("[data-hero-scene]");
    if (!stage || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => setVisible(!!entries[0]?.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  const className = [
    "hero-stage",
    live ? "is-live" : "",
    reduce ? "is-static" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="hero">
      <div className="hero-frame">
        <div className="hero-copy">
          <SplitHeadline
            as="h1"
            className="hero-title"
            lines={["Coaching", "sistémico", "de equipos."]}
          />
          <p className="hero-lead">
            Para organizaciones que se enfrentan a la incertidumbre. Diseñamos propuestas a medida y nos convertimos en socios durante el tiempo que duran las intervenciones.
          </p>
          <div className="hero-cta">
            <MagneticButton className="cta" to="/equipo#reserva">
              Reservar una primera conversación
            </MagneticButton>
            <MagneticButton className="cta cta-ghost" to="/programas">
              Ver programas
            </MagneticButton>
          </div>
        </div>
        <div className={className} data-hero-scene>
          <img
            className="poster"
            src={images.hero}
            width={1022}
            height={554}
            alt="Juan Londoño y una colaboradora trabajan en la pizarra del estudio Talentum, en Las Vistillas."
            fetchPriority="high"
          />
          {mountScene && visible && !reduce ? (
            <Suspense fallback={null}>
              <HeroScene compact={compact} onReady={() => setLive(true)} />
            </Suspense>
          ) : null}
        </div>
      </div>
    </section>
  );
}
