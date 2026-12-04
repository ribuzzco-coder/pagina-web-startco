"use client";

import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  LEAD_BOUNDS,
  SMART_OBJECTS_ARCHETYPES,
  isCommercialPhone,
  isCommercialWebsite,
  type SmartObjectsArchetype,
  type SmartObjectsSource,
} from "@/lib/smart-objects-lead";
import styles from "./lead-form.module.css";

type LeadFormProps = {
  source: SmartObjectsSource;
  archetype: SmartObjectsArchetype;
  interests: readonly string[];
  automaticAvailable: boolean;
};

type Submission = { status: "idle" | "loading" } |
  { status: "error" | "success"; message: string };

const businessLabels = {
  guest: "Hotel o alojamiento",
  menu: "Restaurante, café o bar",
  store: "Tienda o local comercial",
};

function field(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

export function LeadForm({ source, archetype, interests, automaticAvailable }: LeadFormProps) {
  const [decision, setDecision] = useState("");
  const [noDetails, setNoDetails] = useState(false);
  const [submission, setSubmission] = useState<Submission>({ status: "idle" });
  const submissionId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!automaticAvailable || inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const whatsapp = field(data, "whatsapp");
    const website = field(data, "website");

    if (!isCommercialPhone(whatsapp) || (website && !isCommercialWebsite(website))) {
      const invalidControl = !isCommercialPhone(whatsapp) ? "whatsapp" : "website";
      const invalidMessage = invalidControl === "whatsapp"
        ? "Ingresa un número de WhatsApp de 7 a 15 dígitos, con indicativo si aplica."
        : "Ingresa una dirección web válida, como ejemplo.com.";
      setSubmission({ status: "error", message: invalidMessage });
      (form.elements.namedItem(invalidControl) as HTMLInputElement | null)?.focus();
      return;
    }

    inFlight.current = true;
    setSubmission({ status: "loading" });
    try {
      const id = submissionId.current ??= crypto.randomUUID();
      const response = await fetch("/api/smart-objects/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          source,
          archetype,
          establishment: field(data, "establishment"),
          contactName: field(data, "contactName"),
          contactRole: field(data, "contactRole"),
          whatsapp,
          instagram: field(data, "instagram"),
          website,
          interests: data.getAll("interests").map(String),
          notes: field(data, "notes"),
          consent: data.get("consent") === "on",
          isDecisionMaker: decision === "yes",
          decisionMakerName: field(data, "decisionMakerName"),
          decisionMakerRole: field(data, "decisionMakerRole"),
          decisionMakerChannel: field(data, "decisionMakerChannel"),
          decisionMakerTime: field(data, "decisionMakerTime"),
          noDecisionMakerDetails: noDetails,
          companyFax: field(data, "companyFax"),
        }),
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true || result.data?.id !== id) {
        setSubmission({
          status: "error",
          message: typeof result?.error?.message === "string"
            ? result.error.message
            : "No pudimos confirmar el guardado. Puedes reintentar o continuar por WhatsApp.",
        });
        return;
      }

      form.reset();
      submissionId.current = null;
      setDecision("");
      setNoDetails(false);
      setSubmission({ status: "success", message: "Recibimos tus datos. El equipo de RiBuzz se pondrá en contacto contigo." });
    } catch {
      setSubmission({
        status: "error",
        message: "No pudimos confirmar el guardado. Puedes reintentar o continuar por WhatsApp.",
      });
    } finally {
      inFlight.current = false;
    }
  }

  function continueOnWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const details = data.get("consent") === "on" ? [
      ["Establecimiento", field(data, "establishment")],
      ["Contacto", field(data, "contactName")],
      ["Cargo", field(data, "contactRole")],
      ["WhatsApp", field(data, "whatsapp")],
      ["Instagram", field(data, "instagram")],
      ["Sitio web", field(data, "website")],
      ["Intereses", data.getAll("interests").join(", ")],
      ["Observaciones", field(data, "notes")],
      ["¿Es decisor?", decision === "yes" ? "Sí" : decision === "no" ? "No" : ""],
      ["Nombre del encargado", field(data, "decisionMakerName")],
      ["Cargo del encargado", field(data, "decisionMakerRole")],
      ["Canal comercial del encargado", field(data, "decisionMakerChannel")],
      ["Mejor momento de contacto", field(data, "decisionMakerTime")],
      ["Datos del encargado", decision === "no" && noDetails ? "Pendientes" : ""],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`) : [];
    const campaign = source === "cartagena" ? " · Cartagena" : "";
    const message = [
      `Hola RiBuzz, me interesa ${SMART_OBJECTS_ARCHETYPES[archetype]}${campaign}.`,
      ...details,
    ].join("\n");
    event.currentTarget.href = `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section id="contacto" className={styles.section} aria-labelledby="smart-objects-contact-heading">
      <div className={styles.intro}>
        <h2 id="smart-objects-contact-heading">Diseñemos una experiencia para tu negocio.</h2>
        <p>Cuéntanos dónde iría la pieza y qué te gustaría que tus clientes pudieran hacer al tocarla.</p>
      </div>

      <form ref={formRef} method="post" onSubmit={submit} className={styles.form} aria-busy={submission.status === "loading"}>
        <fieldset disabled={submission.status === "loading"} className={styles.mainFields}>
          <div className={styles.grid}>
            <label className={styles.field}>
              Establecimiento
              <input name="establishment" autoComplete="organization" maxLength={LEAD_BOUNDS.establishment} required />
            </label>
            <label className={styles.field}>
              Tipo de negocio
              <input value={businessLabels[archetype]} readOnly />
            </label>
            <label className={styles.field}>
              Nombre de la persona de contacto
              <input name="contactName" autoComplete="name" maxLength={LEAD_BOUNDS.contactName} required />
            </label>
            <label className={styles.field}>
              Cargo o relación con el negocio
              <input name="contactRole" autoComplete="organization-title" maxLength={LEAD_BOUNDS.contactRole} required />
            </label>
            <label className={styles.field}>
              WhatsApp de contacto
              <input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" maxLength={LEAD_BOUNDS.whatsapp} required />
            </label>
            <label className={styles.field}>
              <span>Instagram <small>Opcional</small></span>
              <input name="instagram" autoCapitalize="none" maxLength={LEAD_BOUNDS.instagram} />
            </label>
            <label className={styles.field}>
              <span>Página web <small>Opcional</small></span>
              <input name="website" inputMode="url" autoComplete="url" autoCapitalize="none" maxLength={LEAD_BOUNDS.website} />
            </label>
          </div>

          <fieldset className={styles.group} key={archetype}>
            <legend>¿Qué funciones te interesan?</legend>
            <div className={styles.options}>
              {interests.map((interest) => (
                <label className={styles.option} key={interest}>
                  <input type="checkbox" name="interests" value={interest} />
                  <span>{interest}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className={styles.field}>
            <span>Observaciones o necesidad identificada <small>Opcional</small></span>
            <textarea name="notes" rows={3} maxLength={LEAD_BOUNDS.notes} />
          </label>
          <fieldset className={styles.group}>
            <legend>¿Eres la persona encargada de tomar decisiones sobre este tipo de soluciones?</legend>
            <div className={styles.options}>
              <label className={styles.option}>
                <input type="radio" name="decision" value="yes" checked={decision === "yes"} onChange={() => setDecision("yes")} required />
                Sí
              </label>
              <label className={styles.option}>
                <input type="radio" name="decision" value="no" checked={decision === "no"} onChange={() => setDecision("no")} required />
                No
              </label>
            </div>
          </fieldset>
          {decision === "no" && (
            <div className={styles.decisionDetails}>
              <p>Si conoces a la persona encargada, puedes compartir un canal comercial público o autorizado.</p>
              {!noDetails && (
                <div className={styles.grid}>
                  <label className={styles.field}>
                    <span>Nombre del encargado <small>Opcional</small></span>
                    <input name="decisionMakerName" maxLength={LEAD_BOUNDS.decisionMakerName} />
                  </label>
                  <label className={styles.field}>
                    <span>Cargo del encargado <small>Opcional</small></span>
                    <input name="decisionMakerRole" maxLength={LEAD_BOUNDS.decisionMakerRole} />
                  </label>
                  <label className={styles.field}>
                    <span>Canal comercial autorizado <small>Opcional</small></span>
                    <input name="decisionMakerChannel" maxLength={LEAD_BOUNDS.decisionMakerChannel} />
                  </label>
                  <label className={styles.field}>
                    <span>Mejor momento para contactarlo <small>Opcional</small></span>
                    <input name="decisionMakerTime" maxLength={LEAD_BOUNDS.decisionMakerTime} />
                  </label>
                </div>
              )}
              <label className={styles.option}>
                <input type="checkbox" name="noDecisionMakerDetails" checked={noDetails} onChange={(event) => setNoDetails(event.target.checked)} />
                No dispongo de sus datos
              </label>
            </div>
          )}
          <label className={styles.option}>
            <input type="checkbox" name="consent" required />
            <span>Autorizo a RiBuzz a usar mis datos para contactarme sobre esta solicitud, de acuerdo con su <a className={styles.privacy} href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span>
          </label>
          <div className={styles.honeypot} aria-hidden="true">
            <label>Fax <input name="companyFax" tabIndex={-1} autoComplete="off" /></label>
          </div>
        </fieldset>

        {!automaticAvailable && (
          <p className={styles.notice}>El envío automático no está disponible. Puedes continuar la conversación por WhatsApp.</p>
        )}
        <div className={styles.actions}>
          {automaticAvailable && (
            <button type="submit" disabled={submission.status === "loading"}>
              {submission.status === "loading" ? "Guardando…" : submission.status === "error" ? "Reintentar registro" : "Solicitar una conversación"}
            </button>
          )}
          <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={continueOnWhatsApp}>
            Continuar por WhatsApp
          </a>
        </div>
        <p className={styles.feedback} role="status">
          {submission.status === "success" && submission.message}
        </p>
        <p className={styles.error} role="alert">
          {submission.status === "error" && submission.message}
        </p>
      </form>
    </section>
  );
}
