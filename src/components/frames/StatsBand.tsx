import { stats, images } from "@/data/content";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function StatsBand() {
  const reduce = usePrefersReducedMotion();

  return (
    <div className="stats-band">
      <div className="stats-frame">
        <div className="bg">
          <img src={images.viaducto} alt="" width={1600} height={900} />
        </div>
        <div className="veil" aria-hidden="true" />
        <div className="stats-in">
          <h2>Lo que Talentum ha publicado de su trayectoria.</h2>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <b>
                  {reduce ? (
                    <>
                      {s.prefix}
                      {s.value.toLocaleString("es-ES")}
                    </>
                  ) : (
                    <NumberTicker value={s.value} prefix={s.prefix} />
                  )}
                </b>
                <span className="lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
