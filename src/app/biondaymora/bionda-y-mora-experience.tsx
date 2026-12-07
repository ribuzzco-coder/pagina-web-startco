"use client";

import Image from "next/image";
import { DM_Serif_Display } from "next/font/google";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";

import styles from "./bionda-y-mora.module.css";

const display = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-bionda-display", display: "swap" });
const PRIVACY_URL = "https://biondaymora.com/policies/privacy-policy";

type LeadForm = {
  name: string; email: string; phone: string; birthday: string; shoeSize: string;
  purchaseStatus: "purchased" | "interested"; productInterest: string;
  consent: boolean; whatsappConsent: boolean;
};
type Prize = { id: string; label: string; validationCode: string; shopifyCode?: string; redemptionUrl?: string };
const EMPTY_FORM: LeadForm = { name: "", email: "", phone: "", birthday: "", shoeSize: "", purchaseStatus: "interested", productInterest: "", consent: false, whatsappConsent: false };
const SYMBOLS: Record<string, string> = { scarf: "PAÑOLETA", accessory: "ACCESORIO", "voucher-50000": "$50.000" };
const PRIZES = [
  { id: "scarf", name: "Pañoleta", detail: "Un detalle para llevar contigo" },
  { id: "accessory", name: "Accesorio", detail: "Un acento para tu estilo" },
  { id: "voucher-50000", name: "$50.000", detail: "Para tu próxima compra" },
] as const;

function PrizeIcon({ kind, className = "" }: { kind: string; className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "scarf" ? <><path d="M13 8c4 3 18 3 22 0l-5 15 4 17-10-6-10 6 4-17-5-15Z"/><path d="M18 23c4 3 8 3 12 0M19 13l5 4 5-4"/></>
      : kind === "accessory" ? <><path d="M11 8c1 12 5 20 13 23 8-3 12-11 13-23"/><path d="M24 31c-5 0-8 3-8 6 0 3 3 5 8 5s8-2 8-5c0-3-3-6-8-6Z"/><path d="M24 34v5"/></>
      : <><path d="M8 13h32v8c-3 0-5 2-5 3s2 3 5 3v8H8v-8c3 0 5-2 5-3s-2-3-5-3v-8Z"/><path d="M24 13v22" strokeDasharray="2 3"/><path d="M17 19v10M31 19v10"/></>}
  </svg>;
}

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 && digits.startsWith("3") ? `+57${digits}` : value.trim();
}

function validate(form: LeadForm) {
  const errors: Partial<Record<keyof LeadForm, string>> = {};
  if (form.name.trim().length < 2) errors.name = "Escribe tu nombre.";
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Escribe un correo válido.";
  if (!/^573\d{9}$/.test(normalizePhone(form.phone).replace(/\D/g, ""))) errors.phone = "Escribe un celular colombiano válido.";
  if (form.birthday) {
    const date = new Date(`${form.birthday}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== form.birthday || date.getTime() > Date.now()) errors.birthday = "Selecciona una fecha válida.";
  }
  if (form.productInterest.trim().length < 2) errors.productInterest = "Elige el producto que más te interesa.";
  if (!form.consent) errors.consent = "Acepta el tratamiento de datos para participar.";
  return errors;
}

function ScratchTile({ symbol, index, onReveal, revealed }: { symbol: string; index: number; onReveal: () => void; revealed: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const points = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * scale);
    canvas.height = Math.round(rect.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(scale, scale);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#aa8d70"); gradient.addColorStop(0.5, "#d8c3ab"); gradient.addColorStop(1, "#9a795c");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "#3a2d1e"; ctx.textAlign = "center"; ctx.font = "600 13px sans-serif";
    ctx.fillText("RASPA AQUÍ", rect.width / 2, rect.height / 2 - 14);
  }, [revealed]);

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || revealed) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(event.clientX - rect.left, event.clientY - rect.top, 23, 0, Math.PI * 2); ctx.fill();
    points.current += 1;
    if (points.current >= 16) { drawing.current = false; onReveal(); }
  }

  return <div className={`${styles.scratchTile} ${revealed ? styles.scratchTileRevealed : ""}`}>
    <span className={styles.scratchNumber}>0{index + 1}</span>
    <PrizeIcon kind={symbol} className={styles.tileIcon} />
    <strong>{SYMBOLS[symbol]}</strong>
    {!revealed && <canvas ref={canvasRef} className={styles.scratchCanvas} aria-hidden="true" onPointerDown={event => { drawing.current = true; event.currentTarget.setPointerCapture(event.pointerId); scratch(event); }} onPointerMove={scratch} onPointerUp={() => { drawing.current = false; }} />}
    {!revealed && <button type="button" className={styles.scratchAccessible} onClick={onReveal} aria-label={`Revelar casilla ${index + 1}`}>Revelar casilla {index + 1}</button>}
  </div>;
}

export function BiondaYMoraExperience() {
  const [step, setStep] = useState<"form" | "game">("form");
  const resultRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<LeadForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadForm, string>>>({});
  const [prize, setPrize] = useState<Prize | null>(null);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("bionda-gift-v2") || "null");
        if (saved?.noPrize === true || (saved?.prize?.id && Object.hasOwn(SYMBOLS, saved.prize.id) && saved.prize.validationCode)) {
          setPrize(saved.noPrize ? null : saved.prize); setForm(current => ({ ...current, name: saved.name || "" })); setRevealed(saved.revealed ? [0, 1, 2] : []); setStep("game");
        }
      } catch { /* Local storage is optional. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function update<K extends keyof LeadForm>(field: K, value: LeadForm[K]) {
    setForm(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
    if (submitting) return;
    setSubmitting(true); setSubmitError("");
    try {
      const qr = new URLSearchParams(window.location.search).get("qr")?.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 50);
      const sourcePath = qr ? `/biondaymora/regalo?qr=${qr}` : "/biondaymora/regalo";
      const response = await fetch("/api/gift-leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...form, phone: normalizePhone(form.phone), birthday: form.birthday || undefined, brand: "biondaymora", sourcePath }) });
      const payload = await response.json();
      const assigned = payload.data?.prize as Prize | null | undefined;
      if (!response.ok || !payload.ok || payload.data?.saved !== true || assigned === undefined || (assigned !== null && (!assigned.id || !Object.hasOwn(SYMBOLS, assigned.id)))) throw new Error("No pudimos guardar tus datos. Intenta de nuevo.");
      setPrize(assigned); setRevealed([]); setStep("game");
      try { localStorage.setItem("bionda-gift-v2", JSON.stringify({ name: form.name.trim().split(/\s+/)[0], prize: assigned, noPrize: assigned === null, revealed: false })); } catch { /* Optional. */ }
    } catch (error) { setSubmitError(error instanceof Error ? error.message : "No pudimos completar el registro."); }
    finally { setSubmitting(false); }
  }

  function reveal(index: number) {
    if (revealed.includes(index)) return;
    const next = [...revealed, index]; setRevealed(next);
    if (next.length === 3) {
      try { localStorage.setItem("bionda-gift-v2", JSON.stringify({ name: form.name.trim().split(/\s+/)[0], prize, noPrize: prize === null, revealed: true })); } catch { /* Optional. */ }
    }
  }

  const firstName = form.name.trim().split(/\s+/)[0] || "tú";
  const symbols = prize ? [prize.id, prize.id === "scarf" ? "accessory" : "scarf", prize.id] : ["scarf", "accessory", "voucher-50000"];
  const complete = revealed.length === 3;

  useEffect(() => {
    if (!complete) return;
    const frame = requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }));
    return () => cancelAnimationFrame(frame);
  }, [complete]);

  return <main className={`${styles.page} ${display.variable}`}>
    <div className={styles.announcement}>Diseñado y hecho en Colombia <span>Un detalle para acompañarte</span></div>
    <header className={styles.header}><a href="/biondaymora" className={styles.brand}><Image src="/images/biondaymora/site/wordmark.png" alt="Bionda y Mora" width={220} height={52} priority className={styles.logo} /></a><a href="/biondaymora" className={styles.headerNote}>Volver a Bionda y Mora</a></header>
    {step === "form" ? <section className={styles.formStage}>
      <div className={styles.photoPanel}><Image src="/images/biondaymora/site/hero-2026-mobile.jpg" alt="Botas y accesorios Bionda y Mora" fill priority sizes="(max-width: 900px) 100vw, 48vw" className={styles.photo} /><div className={styles.photoShade} /><div className={styles.photoCopy}><p className={styles.eyebrowLight}>Experiencia de feria</p><h1>Raspa y descubre <span>tu suerte.</span></h1><p>Regístrate y revela tres casillas. Si encuentras un par, podrás redimir tu premio por WhatsApp con la marca.</p><a href="#bionda-form" className={styles.heroAction}>Quiero participar ↓</a></div></div>
      <div className={styles.formPanel} id="bionda-form"><div className={styles.formCard}><span className={styles.formNumber}>01</span><p className={styles.eyebrow}>Tu entrada al juego</p><h2>Queremos conocerte</h2><p className={styles.formIntro}>Una participación por celular. Descubre tu premio en menos de un minuto.</p>
        <div className={styles.prizeShowcase}><div className={styles.prizeShowcaseHeading}><span>Premios en juego</span><span aria-hidden="true">✳</span></div><div className={styles.prizeCards}>{PRIZES.map(item => <div className={styles.prizeCard} key={item.id}><PrizeIcon kind={item.id} className={styles.prizeIcon} /><strong>{item.name}</strong><small>{item.detail}</small></div>)}</div><p>Probabilidad de ganar: 20 %. Si ganas, redime hasta el 31 de enero de 2027.</p></div>
        <form className={styles.form} onSubmit={submit} noValidate>
          <label className={styles.field}><span>Nombre</span><input autoComplete="name" value={form.name} onChange={e => update("name", e.target.value)} placeholder="¿Cómo te llamas?" aria-invalid={!!errors.name} />{errors.name && <small>{errors.name}</small>}</label>
          <label className={styles.field}><span>WhatsApp / celular</span><input type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+57 300 000 0000" aria-invalid={!!errors.phone} />{errors.phone && <small>{errors.phone}</small>}</label>
          <label className={styles.field}><span>¿Ya compraste en Bionda y Mora?</span><select value={form.purchaseStatus} onChange={e => update("purchaseStatus", e.target.value as LeadForm["purchaseStatus"])}><option value="interested">Aún no, estoy descubriendo la marca</option><option value="purchased">Sí, ya compré</option></select></label>
          <label className={styles.field}><span>{form.purchaseStatus === "purchased" ? "¿Qué producto compraste?" : "¿Qué producto te interesa?"}</span><select value={form.productInterest} onChange={e => update("productInterest", e.target.value)} aria-invalid={!!errors.productInterest}><option value="">Selecciona una opción</option><option value="Botas">Botas</option><option value="Sandalias">Sandalias</option><option value="Accesorios">Accesorios</option><option value="Botas y accesorios">Botas y accesorios</option></select>{errors.productInterest && <small>{errors.productInterest}</small>}</label>
          <details className={styles.optionalDetails}><summary>¿Quieres compartir algo más? <span>Opcional</span></summary>
          <label className={styles.field}><span>Correo electrónico <em>(opcional)</em></span><input type="email" inputMode="email" autoComplete="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="tu@correo.com" aria-invalid={!!errors.email} />{errors.email && <small>{errors.email}</small>}</label>
          <label className={styles.field}><span>Cumpleaños <em>(opcional)</em></span><input type="date" autoComplete="bday" max={new Date().toISOString().slice(0, 10)} value={form.birthday} onChange={e => update("birthday", e.target.value)} aria-invalid={!!errors.birthday} />{errors.birthday && <small>{errors.birthday}</small>}</label>
          <label className={styles.field}><span>Talla de calzado <em>(opcional)</em></span><select value={form.shoeSize} onChange={e => update("shoeSize", e.target.value)}><option value="">Prefiero no decirlo</option>{[34,35,36,37,38,39,40,41,42].map(size => <option key={size} value={size}>{size}</option>)}</select></label>
          </details>
          <label className={styles.consent}><input type="checkbox" checked={form.consent} onChange={e => update("consent", e.target.checked)} /><span>Acepto el <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">tratamiento de mis datos</a> para participar y, si gano, recibir y redimir el premio.</span></label>{errors.consent && <p className={styles.submitError} role="alert">{errors.consent}</p>}
          <label className={`${styles.consent} ${styles.whatsappConsent}`}><input type="checkbox" checked={form.whatsappConsent} onChange={e => update("whatsappConsent", e.target.checked)} /><span><strong>Quiero recibir por WhatsApp</strong> novedades, acceso anticipado y promociones de Bionda y Mora. Puedo retirar este permiso cuando quiera. Es opcional para participar.</span></label>
          {submitError && <p className={styles.submitError} role="alert">{submitError}</p>}
          <button className={styles.primaryButton} type="submit" disabled={submitting}>{submitting ? "Guardando…" : "Comenzar a raspar →"}</button>
        </form><p className={styles.privacy}>Solo usaremos WhatsApp para promociones si marcas la autorización anterior.</p>
      </div></div>
    </section> : <section className={styles.scratchStage}>
      <div className={styles.scratchIntro}><p className={styles.eyebrow}>Tu momento de suerte</p><h1>Hola, {firstName}. <span>Descubre tu suerte.</span></h1><p>Desliza el dedo sobre cada casilla. Si aparecen dos símbolos iguales, ganas ese premio.</p><div className={styles.scratchLegend}><span>01. Raspa tres casillas</span><span>02. Busca un par</span><span>03. Descubre el resultado</span></div></div>
      <div className={styles.scratchArea}><div className={styles.scratchBoard}><p>BIONDA &amp; MORA <span>RASPA Y GANA</span></p><div className={styles.scratchProgress} role="progressbar" aria-label="Casillas reveladas" aria-valuenow={revealed.length} aria-valuemin={0} aria-valuemax={3}><span style={{ width: `${revealed.length / 3 * 100}%` }} /></div><div className={styles.scratchGrid}>{symbols.map((symbol, index) => <ScratchTile key={index} symbol={symbol} index={index} revealed={revealed.includes(index)} onReveal={() => reveal(index)} />)}</div><small>{complete ? prize ? "¡Encontraste el par!" : "Tres símbolos diferentes: esta vez no hubo premio." : `${revealed.length} de 3 casillas reveladas · Desliza o toca «Revelar casilla»`}</small></div>
        {complete && prize && <div className={styles.resultCard} ref={resultRef} aria-live="polite">
          <p className={styles.resultKicker}>Tu par ganador</p>
          <PrizeIcon kind={prize.id} className={styles.resultIcon} /><h2>{prize.label}</h2>
          <p>Redime tu premio hasta el 31 de enero de 2027. Escríbenos por WhatsApp; verificaremos tu premio con el celular que registraste.</p>
          <strong>{prize.validationCode}</strong>
          <a className={styles.redemptionAction} href={`https://wa.me/573153827248?text=${encodeURIComponent(`Hola, soy ${form.name.trim() || firstName}. Gané ${prize.label} en el raspa y gana de Bionda y Mora. El código del premio es ${prize.validationCode}. Quiero redimirlo antes del 31 de enero de 2027.`)}`} target="_blank" rel="noopener noreferrer">Enviar mensaje para redimir →</a>
        </div>}
        {complete && !prize && <div className={`${styles.resultCard} ${styles.noPrizeCard}`} ref={resultRef} aria-live="polite">
          <p className={styles.resultKicker}>Gracias por jugar</p>
          <span className={styles.noPrizeSymbol} aria-hidden="true">✳</span>
          <h2>Esta vez no hubo premio</h2>
          <p>Gracias por compartir este momento con Bionda y Mora. Descubre la colección y encuentra la pieza que va contigo.</p>
          <a className={styles.redemptionAction} href="/biondaymora">Conoce la colección →</a>
        </div>}
      </div>
    </section>}
    <footer className={styles.footer}><p>© Bionda y Mora</p><p>Diseñado y hecho en Colombia</p></footer>
  </main>;
}
