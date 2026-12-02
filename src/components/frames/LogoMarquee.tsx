/**
 * Marquee pattern adapted from Magic UI Marquee
 * https://github.com/magicuidesign/magicui
 * MIT License © Magic UI
 */
import { clients } from "@/data/content";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function LogoMarquee({ title = "Han confiado en Talentum" }: { title?: string }) {
  const reduce = usePrefersReducedMotion();
  const row = [...clients, ...clients];

  return (
    <section className="clients" aria-label={title}>
      <div className="clients-in">
        <h2>{title}</h2>
      </div>
      {reduce ? (
        <div className="clients-in">
          <div className="client-row">
            {clients.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      ) : (
        <div className="marquee-row">
          <div className="marquee-track">
            {row.map((c, i) => (
              <span key={`${c}-${i}`}>{c}</span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
