import { CasesDepthFrame } from "@/components/frames/CasesDepthFrame";

export function Casos() {
  return (
    <>
      <header className="page-hero">
        <div className="page-hero-in">
          <h1>Casos, con lo que está publicado.</h1>
          <p>Thales es el único caso en el que Talentum nombra a la organización. No inventamos sectores ni resultados.</p>
        </div>
      </header>
      <CasesDepthFrame
        heading={["Casos publicados."]}
        lede="Solo se nombra a la organización cuando Talentum lo ha publicado. No añadimos resultados que la web no publica."
      />
    </>
  );
}

export default Casos;
