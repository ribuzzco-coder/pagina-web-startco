"use client";

import { useState } from "react";
import styles from "./merchant-preview.module.css";

type GameResult = { game: "ruleta" | "raspa"; reward: string };

const customerJourneys = {
  acquisition: {
    label: "Primera compra",
    name: "Adquisición",
    email: "Gracias por pasar por Casa Marea. Explora nuestra selección y usa tu beneficio en tu primera compra.",
    whatsapp: "¡Hola! Gracias por visitarnos. ¿Te ayudamos a elegir tu primera pieza?",
  },
  retention: {
    label: "Recompra",
    name: "Recompra",
    email: "Ya llegó nuestra nueva colección. Descubre piezas que combinan con tu última compra.",
    whatsapp: "¡Hola de nuevo! Tenemos novedades que combinan con tu última compra. ¿Quieres verlas?",
  },
};

const gameLabels = { ruleta: "Ruleta", raspa: "Raspa y gana" };

export function MerchantPreview({ result }: { result: GameResult | null }) {
  const [customer, setCustomer] = useState<keyof typeof customerJourneys>("acquisition");
  const [email, setEmail] = useState(false);
  const [whatsapp, setWhatsApp] = useState(false);
  const journey = customerJourneys[customer];

  return (
    <div className={styles.preview}>
      <div className={styles.record}>
        <p className={styles.label}>Registro de ejemplo</p>
        <h3>Contacto de feria</h3>
        <dl className={styles.fields} aria-live="polite">
          <div>
            <dt>Evento</dt>
            <dd>Feria de diseño · Edición demo</dd>
          </div>
          <div>
            <dt>Juego</dt>
            <dd>{result ? gameLabels[result.game] : "Pendiente de jugar"}</dd>
          </div>
          <div>
            <dt>Resultado</dt>
            <dd>{result?.reward ?? "Pendiente de jugar"}</dd>
          </div>
        </dl>
        <fieldset className={styles.fieldset}>
          <legend>Tipo de visitante</legend>
          <div className={styles.segment}>
            {Object.entries(customerJourneys).map(([key, item]) => (
              <label key={key}>
                <input
                  type="radio"
                  name="fair-demo-customer"
                  value={key}
                  checked={customer === key}
                  onChange={() => setCustomer(key as keyof typeof customerJourneys)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend>Permisos del visitante</legend>
          <div className={styles.channels}>
            <label><input type="checkbox" checked={email} onChange={(event) => setEmail(event.target.checked)} /> Email</label>
            <label><input type="checkbox" checked={whatsapp} onChange={(event) => setWhatsApp(event.target.checked)} /> WhatsApp</label>
          </div>
        </fieldset>
      </div>

      <div className={styles.followUp} aria-live="polite">
        <p className={styles.label}>Después de la feria</p>
        <h3>{journey.name}</h3>
        <ol className={styles.timeline}>
          <li>
            <strong>Identifica el origen</strong>
            <span>{result ? `El contacto queda asociado a la feria y a la jugada de ${gameLabels[result.game].toLowerCase()}.` : "Prueba un juego para completar el registro de ejemplo."}</span>
          </li>
          <li>
            <strong>Prepara el seguimiento</strong>
            {(email || whatsapp) ? (
              <ul className={styles.actions}>
                {email && <li><b>Email</b> · {journey.email}</li>}
                {whatsapp && <li><b>WhatsApp</b> · {journey.whatsapp}</li>}
              </ul>
            ) : <span>Pendiente de autorización. Selecciona un canal para ver el mensaje de ejemplo.</span>}
          </li>
        </ol>
        <p className={styles.disclosure}>Simulación con datos ficticios.</p>
      </div>
    </div>
  );
}
