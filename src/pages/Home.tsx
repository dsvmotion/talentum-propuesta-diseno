import { lazy, Suspense } from "react";
import { HeroFrame } from "@/components/frames/HeroFrame";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { BlurFade } from "@/components/ui/BlurFade";
import { images } from "@/data/content";

const LogoMarquee = lazy(() =>
  import("@/components/frames/LogoMarquee").then((m) => ({ default: m.LogoMarquee })),
);
const StatsBand = lazy(() =>
  import("@/components/frames/StatsBand").then((m) => ({ default: m.StatsBand })),
);
const CardsOrbitFrame = lazy(() =>
  import("@/components/frames/CardsOrbitFrame").then((m) => ({ default: m.CardsOrbitFrame })),
);
const PlayStage = lazy(() =>
  import("@/components/frames/PlayStage").then((m) => ({ default: m.PlayStage })),
);
const CasesDepthFrame = lazy(() =>
  import("@/components/frames/CasesDepthFrame").then((m) => ({ default: m.CasesDepthFrame })),
);
const MethodPinnedFrame = lazy(() =>
  import("@/components/frames/MethodPinnedFrame").then((m) => ({ default: m.MethodPinnedFrame })),
);
const FormFrame = lazy(() =>
  import("@/components/frames/FormFrame").then((m) => ({ default: m.FormFrame })),
);

export function Home() {
  return (
    <>
      <HeroFrame />
      <Suspense fallback={null}>
        <LogoMarquee />
      </Suspense>
      <section className="section">
        <div className="wrap">
          <div className="grid">
            <div className="intro-copy">
              <SplitHeadline lines={["Socios para", "el tiempo que dura", "el trabajo."]} />
              <BlurFade>
                <p>
                  Talentum es una consultora de coaching sistémico de equipos y de liderazgo. Las propuestas se diseñan a medida de cada organización. El estudio propio está en Las Vistillas, Madrid.
                </p>
              </BlurFade>
            </div>
            <div className="intro-photo">
              <div className="frame">
                <img
                  src={images.conversacion}
                  alt="Conversación en el estudio Talentum."
                  width={1024}
                  height={555}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Suspense fallback={null}>
        <StatsBand />
        <CardsOrbitFrame teaser />
        <PlayStage />
        <CasesDepthFrame teaser />
        <MethodPinnedFrame />
        <FormFrame />
      </Suspense>
    </>
  );
}

export default Home;
