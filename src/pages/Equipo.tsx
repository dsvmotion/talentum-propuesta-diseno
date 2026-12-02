import { team } from "@/data/content";
import { FormFrame } from "@/components/frames/FormFrame";
import { BlurFade } from "@/components/ui/BlurFade";

export function Equipo() {
  return (
    <>
      <header className="page-hero">
        <div className="page-hero-in">
          <h1>Equipo y una primera conversación.</h1>
          <p>Las credenciales son las que publica Talentum en su página de equipo.</p>
        </div>
      </header>
      <section className="section">
        <div className="wrap">
          <div className="grid">
            <div className="people">
              {team.map((person, i) => (
                <BlurFade key={person.name} delay={i * 0.06}>
                  <article className="person">
                    <img src={person.photo} alt="" width={640} height={800} />
                    <h3>{person.name}</h3>
                    <p>{person.bio}</p>
                  </article>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FormFrame note="Esta reserva es una maqueta del prototipo: el envío no llega a Talentum." />
    </>
  );
}

export default Equipo;
