import { images } from "@/data/content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { BlurFade } from "@/components/ui/BlurFade";

export function PlayStage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid play-grid">
          <div className="play-copy">
            <SplitHeadline lines={["Jugamos", "seriamente."]} />
            <BlurFade>
              <p>
                Creemos en la diversión y en el grupo como elementos esenciales del entrenamiento. Las figuras del estudio sirven para poner a la vista, en un espacio físico, las relaciones de un equipo.
              </p>
            </BlurFade>
          </div>
          <div className="play-stage">
            <div className="play-card">
              <img
                src={images.playmobil}
                alt="Figuras del estudio Talentum dispuestas como un equipo."
                width={1200}
                height={800}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
