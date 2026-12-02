import { CardsOrbitFrame } from "@/components/frames/CardsOrbitFrame";
import { LogoMarquee } from "@/components/frames/LogoMarquee";

export function Programas() {
  return (
    <>
      <header className="page-hero">
        <div className="page-hero-in">
          <h1>Ocho programas, a medida de cada organización.</h1>
          <p>Ficha técnica solo con el formato que Talentum ha publicado. El siguiente paso es una primera conversación.</p>
        </div>
      </header>
      <CardsOrbitFrame
        heading={["Ocho programas,", "a medida."]}
        lede="La ficha técnica recoge solo el formato que Talentum ha publicado. El siguiente paso es una primera conversación."
      />
      <LogoMarquee />
    </>
  );
}

export default Programas;
