import { MethodPinnedFrame } from "@/components/frames/MethodPinnedFrame";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { BlurFade } from "@/components/ui/BlurFade";
import { images } from "@/data/content";

export function Metodo() {
  return (
    <>
      <header className="page-hero">
        <div className="page-hero-in">
          <h1>El método, sin reconstruir lo que no está publicado.</h1>
          <p>Triángulo SySt®, CTT® y PDA Assessment. Los vértices del triángulo no se describen en la web actual.</p>
        </div>
      </header>
      <MethodPinnedFrame />
      <section className="section">
        <div className="wrap">
          <div className="grid">
            <div className="intro-copy">
              <SplitHeadline lines={["El estudio es", "parte del método."]} />
              <BlurFade>
                <p className="lede" style={{ margin: "16px 0 0" }}>
                  Un espacio físico en Las Vistillas para representar relaciones y dinámicas de equipo. Las imágenes son del propio estudio.
                </p>
              </BlurFade>
            </div>
            <div className="intro-photo">
              <div className="frame">
                <img
                  src={images.estudioSala}
                  alt="Sala del estudio Talentum en Las Vistillas."
                  width={1024}
                  height={555}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Metodo;
