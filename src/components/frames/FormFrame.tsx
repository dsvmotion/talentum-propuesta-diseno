import { useState, type FormEvent } from "react";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Props = {
  note?: string;
};

export function FormFrame({
  note = "Cuéntenos la organización y el reto. Esta reserva es una maqueta: en el prototipo no se envía nada.",
}: Props) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 600);
  };

  return (
    <section className="section mist" id="reserva">
      <div className="wrap">
        <div className="grid">
          <SplitHeadline lines={["Reservar una", "primera conversación."]} />
          <p className="lede">{note}</p>
          {sent ? (
            <p className="form-ok" role="status" style={{ gridColumn: "1 / -1" }}>
              Recibido en el prototipo. En el sitio real, este formulario se conectaría con Talentum. Aquí no se ha enviado nada.
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <label>
                Nombre
                <input name="nombre" type="text" autoComplete="name" required />
              </label>
              <label>
                Organización
                <input name="organizacion" type="text" autoComplete="organization" />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Mensaje
                <textarea name="mensaje" rows={4} />
              </label>
              <MagneticButton className="cta" type="submit" disabled={busy}>
                {busy ? "Enviando…" : "Reservar una primera conversación"}
              </MagneticButton>
              <p className="form-note">Maqueta. No se envía ningún dato.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
