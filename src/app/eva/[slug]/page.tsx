"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import prospects from "@/data/eva-prospects.json";

const themes: Record<string, { bg: string; ink: string; accent: string; font: string; prompt: string }> = {
  "Moda Mujer": { bg: "#f1e7df", ink: "#2b211f", accent: "#a95255", font: "var(--font-playfair)", prompt: "Encuentra esa pieza que se siente hecha para ti." },
  "Moda Hombre": { bg: "#e7e3dc", ink: "#212a2d", accent: "#526c68", font: "var(--font-jost)", prompt: "Descubre piezas para llevar a tu manera." },
  "Joyerías": { bg: "#f2ead8", ink: "#2b2417", accent: "#98783d", font: "var(--font-playfair)", prompt: "Elige una pieza que cuente algo de ti." },
  "Accesorios": { bg: "#efe8dc", ink: "#28231e", accent: "#99714c", font: "var(--font-jost)", prompt: "Encuentra el detalle que completa tu estilo." },
  "Beauty": { bg: "#f5e7e7", ink: "#342325", accent: "#b45471", font: "var(--font-jost)", prompt: "Un pequeño ritual, elegido para ti." },
  "Swimwear": { bg: "#e0f0ec", ink: "#173b3a", accent: "#16847d", font: "var(--font-jost)", prompt: "Encuentra tu próximo plan bajo el sol." },
  "Wellness": { bg: "#e8eee4", ink: "#27352b", accent: "#65835d", font: "var(--font-assistant)", prompt: "¿Qué te ayudaría a sentirte mejor hoy?" },
  "Hogar": { bg: "#eee9df", ink: "#30291f", accent: "#9b704b", font: "var(--font-playfair)", prompt: "Dale a tu espacio un detalle que se sienta tuyo." },
  "Pets": { bg: "#f2eadf", ink: "#35291e", accent: "#b97943", font: "var(--font-jost)", prompt: "Un detalle especial para quien siempre te acompaña." },
  "Kids": { bg: "#f8edda", ink: "#342b23", accent: "#db8657", font: "var(--font-jost)", prompt: "Descubre algo para hacer sonreír a los pequeños." },
  "Zapatos": { bg: "#eee6df", ink: "#302522", accent: "#97654d", font: "var(--font-jost)", prompt: "Encuentra el par que te lleva a tu próximo plan." },
  "Gastronomía": { bg: "#f4eadb", ink: "#39281d", accent: "#a95c30", font: "var(--font-playfair)", prompt: "¿Qué antojo te gustaría descubrir?" },
};
export default function EvaBrandPage() {
  const params = useParams<{ slug: string }>();
  const brand = useMemo(() => prospects.find((p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === params.slug), [params.slug]);
  const [choice, setChoice] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!brand) return <main className="min-h-screen p-10 text-white">Esta página de marca no está disponible.</main>;
  const theme = themes[brand.category] ?? themes.Hogar;
  async function submit(form: FormData) {
    setBusy(true);
    const response = await fetch("/api/eva-leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: form.get("name"), email: form.get("email"), phone: form.get("phone"), brand: brand.name, category: brand.category, preference: choice, consent: form.get("consent") === "on" }) });
    setBusy(false);
    if (response.ok) setSent(true);
  }
  return <main style={{ background: theme.bg, color: theme.ink, fontFamily: theme.font }} className="min-h-screen px-5 py-8 sm:px-10">
    <div className="mx-auto max-w-5xl">
      <header className="flex items-center justify-between border-b border-black/10 pb-5 text-xs uppercase tracking-[.18em]"><span> {brand.name} </span><span>Feria EVA · Christmas Edition</span></header>
      <section className="grid min-h-[72vh] items-center gap-10 py-12 md:grid-cols-[1.1fr_.9fr]">
        <div><p className="text-xs uppercase tracking-[.2em] opacity-65">{brand.category} · Una selección para ti</p><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{brand.name}</h1><p className="mt-6 max-w-xl text-lg leading-relaxed opacity-80">{theme.prompt}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#experiencia" style={{ background: theme.accent }} className="rounded-full px-6 py-3 font-sans text-sm font-semibold text-white">Descubrir mi selección</a><a href="#marca" className="rounded-full border border-current/20 px-6 py-3 font-sans text-sm">Conocer la marca</a></div>
          <p className="mt-5 text-xs opacity-60">Concepto digital de cortesía · Feria EVA 2026</p>
        </div>
        <div id="experiencia" className="rounded-[2rem] border border-black/10 bg-white/45 p-6 shadow-xl sm:p-9"><p className="text-xs uppercase tracking-[.16em] opacity-60">Mini experiencia</p><h2 className="mt-3 text-3xl">¿Qué estás buscando?</h2><p className="mt-2 font-sans text-sm opacity-70">Elige una opción y te mostramos una recomendación.</p>
          <div className="mt-6 grid gap-3">{["Algo para mí", "Un regalo especial", "Quiero conocer novedades"].map((item) => <button key={item} onClick={() => setChoice(item)} style={choice === item ? { background: theme.accent, color: "white" } : {}} className="rounded-xl border border-black/10 px-4 py-3 text-left font-sans text-sm">{item}</button>)}</div>
          {choice && <div className="mt-5 rounded-xl bg-white/70 p-4 font-sans text-sm"><strong>Tu ruta:</strong> Explora la selección de {brand.name} y encuentra una opción que encaje contigo.</div>}
        </div>
      </section>
      <section id="marca" className="grid gap-8 border-t border-black/10 py-12 md:grid-cols-2"><div><p className="text-xs uppercase tracking-[.18em] opacity-60">El universo de la marca</p><h2 className="mt-3 text-3xl">Diseñado alrededor de lo que te gusta.</h2></div><p className="font-sans leading-relaxed opacity-75">Una experiencia digital para descubrir {brand.name}, explorar sus canales y recibir novedades. Los enlaces oficiales y las imágenes de marca se incorporan cuando se validan sus perfiles públicos.</p></section>
      <section className="rounded-[2rem] p-6 sm:p-10" style={{ background: theme.accent, color: "#fff" }}><h2 className="text-3xl">Recibe una sorpresa de {brand.name}</h2><p className="mt-2 font-sans text-sm opacity-85">Déjanos tus datos y participa por una experiencia especial.</p>{sent ? <p className="mt-6 font-sans">¡Listo! Quedaste registrado.</p> : <form action={submit} className="mt-6 grid gap-3 sm:grid-cols-2"><input name="name" required placeholder="Tu nombre" className="rounded-lg px-4 py-3 text-black"/><input name="email" type="email" required placeholder="Tu correo" className="rounded-lg px-4 py-3 text-black"/><input name="phone" required placeholder="WhatsApp" className="rounded-lg px-4 py-3 text-black"/><label className="flex items-center gap-2 text-xs"><input name="consent" type="checkbox" required/>Acepto el tratamiento de mis datos para esta experiencia.</label><button disabled={busy} className="rounded-full bg-white px-6 py-3 font-sans text-sm font-bold text-black sm:col-span-2">{busy ? "Enviando…" : "Participar"}</button></form>}</section>
      <footer className="flex justify-between py-8 font-sans text-xs opacity-60"><span>Una idea de RiBuzz para {brand.name}</span><span>Score prospecto: {brand.score}/100 · preliminar</span></footer>
    </div>
  </main>;
}
