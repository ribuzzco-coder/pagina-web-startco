"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import rawProspects from "@/data/eva-prospects.json";

type LandingProfile = {
  layout: string; background: string; ink: string; accent: string; surface: string;
  eyebrow: string; headline: string; body: string; cta: string;
  experienceTitle: string; experiencePrompt: string; options: string[];
  recommendations: string[]; note: string;
};
type Prospect = {
  rank: number; name: string; category: string; score: number;
  instagram?: string; website?: string; tiktok?: string; socialHub?: string; heroImage?: string; imageSource?: string;
  confidence: string; researchStatus?: string; attendanceStatus?: string;
  evidence?: string[]; landing?: LandingProfile;
};
type BrandAssets = {
  heroImage?: string;
  logoImage?: string;
  title?: string;
  description?: string;
  sourceUrl?: string;
};
const prospects = rawProspects as unknown as Prospect[];

const fallbacks: Record<string, LandingProfile> = {
  "Moda Mujer": { layout:"atelier", background:"#f1e7df", ink:"#2b211f", accent:"#a95255", surface:"#fffaf6", eyebrow:"Diseño para llevar a tu manera", headline:"Una pieza puede cambiar cómo se siente el día.", body:"Explora una selección y encuentra el detalle que encaja con tu estilo.", cta:"Descubrir mi selección", experienceTitle:"¿Qué estás buscando?", experiencePrompt:"Elige una ruta para empezar a explorar.", options:["Una pieza para mí","Un regalo especial","Quiero ver novedades"], recommendations:["Explora piezas que puedas combinar a tu manera.","Encuentra un detalle para regalar con intención.","Mira las novedades y colecciones disponibles."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Moda Hombre": { layout:"timeless", background:"#e7e3dc", ink:"#212a2d", accent:"#526c68", surface:"#f7f5f0", eyebrow:"Diseño para todos los días", headline:"Tu estilo, a tu propio ritmo.", body:"Recorre las piezas y encuentra algo que acompañe tu forma de moverte.", cta:"Encontrar mi estilo", experienceTitle:"¿Qué necesitas hoy?", experiencePrompt:"Elige cómo quieres empezar.", options:["Algo esencial","Una pieza protagonista","Quiero ver novedades"], recommendations:["Busca básicos y piezas para rotar en tu día a día.","Explora diseños con un carácter más marcado.","Conoce las últimas colecciones."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Joyerías": { layout:"gemstone", background:"#f2ead8", ink:"#2b2417", accent:"#98783d", surface:"#fbf7ed", eyebrow:"Detalles con significado", headline:"Una pieza para guardar una historia.", body:"Descubre detalles que convierten un momento en algo que puedes llevar contigo.", cta:"Encontrar una pieza", experienceTitle:"¿Qué historia quieres contar?", experiencePrompt:"Elige una intención para explorar.", options:["Algo personal","Un regalo especial","Quiero ver novedades"], recommendations:["Explora piezas para hacerlas parte de tu historia.","Encuentra un regalo que tenga un significado propio.","Mira las piezas recién llegadas."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Accesorios": { layout:"threads", background:"#efe8dc", ink:"#28231e", accent:"#99714c", surface:"#fffaf3", eyebrow:"El detalle que completa", headline:"A veces todo empieza por un detalle.", body:"Explora accesorios pensados para acompañar tus planes y tu forma de vestir.", cta:"Elegir mi detalle", experienceTitle:"¿Qué buscas complementar?", experiencePrompt:"Selecciona una ruta para descubrir la colección.", options:["Mi look de todos los días","Un plan especial","Un regalo"], recommendations:["Encuentra accesorios fáciles de combinar.","Explora una pieza para darle un giro a tu próximo plan.","Descubre ideas para regalar."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Beauty": { layout:"glow", background:"#f5e7e7", ink:"#342325", accent:"#b45471", surface:"#fffafa", eyebrow:"Un ritual que se sienta tuyo", headline:"El cuidado también puede ser un momento para ti.", body:"Encuentra una ruta de exploración y conoce los productos que pueden acompañar tu rutina.", cta:"Encontrar mi ritual", experienceTitle:"¿Qué quieres explorar?", experiencePrompt:"Elige una prioridad para comenzar.", options:["Mi rutina diaria","Quiero probar algo nuevo","Estoy buscando un regalo"], recommendations:["Empieza por los esenciales para tu día a día.","Mira los lanzamientos y explora otros formatos.","Encuentra una idea para sorprender a alguien."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Swimwear": { layout:"goodvibes", background:"#e0f0ec", ink:"#173b3a", accent:"#16847d", surface:"#f8fffc", eyebrow:"Listo para el próximo plan", headline:"Haz espacio para un día bajo el sol.", body:"Encuentra el estilo y la pieza que te acompañan en tu siguiente escapada.", cta:"Armar mi plan", experienceTitle:"¿Qué plan tienes en mente?", experiencePrompt:"Elige el ambiente de tu próxima salida.", options:["Playa tranquila","Días de viaje","Quiero un regalo"], recommendations:["Explora prendas para desconectarte y disfrutar.","Busca piezas versátiles para empacar y repetir.","Descubre opciones para regalar verano."], note:"Concepto digital de RiBuzz; dirección visual y enlaces pendientes de validación." },
  "Wellness": { layout:"glow", background:"#e8eee4", ink:"#27352b", accent:"#65835d", surface:"#f7faf5", eyebrow:"Un pequeño ritual cotidiano", headline:"¿Qué te ayudaría a sentirte mejor hoy?", body:"Explora opciones para integrar más bienestar a tu día a día.", cta:"Encontrar mi ruta", experienceTitle:"¿Qué quieres priorizar?", experiencePrompt:"Escoge una intención para conocer la oferta.", options:["Descanso y calma","Movimiento y energía","Un regalo consciente"], recommendations:["Explora opciones que acompañen tus pausas.","Busca alternativas para integrar a tu rutina activa.","Encuentra un detalle pensado para el bienestar."], note:"Concepto digital de RiBuzz; enlaces y beneficios pendientes de validación." },
  "Hogar": { layout:"timeless", background:"#eee9df", ink:"#30291f", accent:"#9b704b", surface:"#faf7f0", eyebrow:"Hazlo sentir más tuyo", headline:"Un espacio también cuenta quién eres.", body:"Encuentra objetos que suman carácter, calma y detalle a tu casa.", cta:"Explorar mi espacio", experienceTitle:"¿Qué rincón quieres transformar?", experiencePrompt:"Elige por dónde te gustaría empezar.", options:["Un detalle para la sala","Algo para regalar","Quiero cambiar el ambiente"], recommendations:["Descubre objetos para darle un acento a tu espacio.","Encuentra un regalo con intención y personalidad.","Explora piezas que pueden renovar el ambiente."], note:"Concepto digital de RiBuzz; identidad y enlaces pendientes de validación." },
  "Pets": { layout:"goodvibes", background:"#f2eadf", ink:"#35291e", accent:"#b97943", surface:"#fffaf3", eyebrow:"Para quien siempre te acompaña", headline:"Un detalle especial para su compañero favorito.", body:"Descubre ideas pensadas para compartir más momentos con tu mascota.", cta:"Encontrar una idea", experienceTitle:"¿Qué le gustaría a tu compañero?", experiencePrompt:"Elige una pista para comenzar.", options:["Algo para jugar","Un gusto especial","Quiero conocer la marca"], recommendations:["Explora opciones para sumar juego a la rutina.","Busca productos y detalles para consentirlo.","Conoce la historia y los canales de la marca."], note:"Concepto digital de RiBuzz; catálogo y enlaces pendientes de validación." },
  "Kids": { layout:"goodvibes", background:"#f8edda", ink:"#342b23", accent:"#db8657", surface:"#fffaf0", eyebrow:"Pequeños momentos, grandes sonrisas", headline:"Algo especial para sus próximos descubrimientos.", body:"Encuentra una pieza pensada para acompañar a los más pequeños.", cta:"Descubrir opciones", experienceTitle:"¿Para qué momento buscas?", experiencePrompt:"Elige el plan para encontrar inspiración.", options:["Un regalo de cumpleaños","Algo para todos los días","Quiero ver novedades"], recommendations:["Explora ideas para celebrar.","Descubre productos pensados para acompañar su rutina.","Conoce las últimas novedades."], note:"Concepto digital de RiBuzz; enlaces y datos de marca pendientes de validación." },
  "Zapatos": { layout:"atelier", background:"#eee6df", ink:"#302522", accent:"#97654d", surface:"#faf6f2", eyebrow:"El siguiente paso empieza aquí", headline:"Encuentra el par para tu próximo plan.", body:"Recorre una selección de estilos para acompañar cada paso.", cta:"Encontrar mi par", experienceTitle:"¿A dónde te lleva el día?", experiencePrompt:"Elige una ocasión para empezar a explorar.", options:["Un día largo","Una ocasión especial","Quiero algo versátil"], recommendations:["Busca comodidad y estilo para acompañarte todo el día.","Explora diseños que completan un look especial.","Encuentra un par que puedas llevar en más de un plan."], note:"Concepto digital de RiBuzz; catálogo y enlaces pendientes de validación." },
  "Gastronomía": { layout:"bodycare", background:"#f4eadb", ink:"#39281d", accent:"#a95c30", surface:"#fff9f0", eyebrow:"Un antojo merece su momento", headline:"¿Qué sabor te gustaría descubrir?", body:"Explora una ruta rápida para encontrar tu próximo favorito.", cta:"Elegir mi antojo", experienceTitle:"¿Qué se te antoja?", experiencePrompt:"Elige una pista para conocer la propuesta.", options:["Algo picante","Algo para compartir","Quiero probar lo nuevo"], recommendations:["Descubre los productos con más carácter.","Encuentra opciones para poner al centro de la mesa.","Mira las novedades de la marca."], note:"Concepto digital de RiBuzz; productos y enlaces pendientes de validación." }
};
function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
const external = "inline-flex items-center gap-2 rounded-full border border-current/20 px-4 py-2 text-sm transition hover:-translate-y-0.5 hover:bg-white/70";

export default function EvaBrandPage() {
  const params = useParams<{ slug: string }>();
  const brand = useMemo(() => prospects.find((item) => slugify(item.name) === params.slug), [params.slug]);
  const [choice, setChoice] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [assets, setAssets] = useState<BrandAssets | null>(null);

  useEffect(() => {
    let active = true;
    setAssets(null);
    fetch(`/api/eva-brand-assets?slug=${encodeURIComponent(params.slug)}`)
      .then((response) => response.ok ? response.json() : null)
      .then((result: BrandAssets | null) => {
        if (active && result) setAssets(result);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [params.slug]);

  if (!brand) return <main className="min-h-screen bg-[#171717] p-10 text-white">Esta página no está disponible.</main>;

  const brandName = brand.name;
  const brandCategory = brand.category;
  const profile = brand.landing ?? fallbacks[brand.category] ?? fallbacks.Hogar;
  const officialLinks = [
    brand.website ? { label:"Tienda / web", href:brand.website } : null,
    brand.instagram ? { label:"Instagram", href:brand.instagram } : null,
    brand.tiktok ? { label:"TikTok", href:brand.tiktok } : null,
    brand.socialHub ? { label:"Canales", href:brand.socialHub } : null,
  ].filter((item): item is {label:string;href:string} => Boolean(item));
  const isDark = ["chromatic","olfactive"].includes(profile.layout);
  const heroImage = brand.heroImage || assets?.heroImage;
  const logoImage = assets?.logoImage;
  const imageSource = brand.imageSource || assets?.sourceUrl;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/eva-leads", {
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify({ name:form.get("name"), email:form.get("email"), phone:form.get("phone"), brand:brandName, category:brandCategory, preference:choice === null ? "" : profile.options[choice], consent:form.get("consent") === "on" })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message ?? "No se pudo guardar tu registro. Intenta más tarde.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar tu registro. Intenta más tarde.");
    } finally { setBusy(false); }
  }

  return <main style={{background:profile.background,color:profile.ink,fontFamily:"var(--font-jost), sans-serif"}} className="min-h-screen px-4 py-5 sm:px-8 sm:py-8">
    <div className="mx-auto max-w-6xl">

      <section id="inicio" className={`relative isolate grid min-h-[76vh] items-center gap-8 overflow-hidden py-12 md:grid-cols-[1.05fr_.95fr] md:py-16 ${profile.layout === "chromatic" ? "rounded-[2rem] px-5 sm:px-10" : ""}`}>
        {profile.layout === "chromatic" && <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-70"><div className="absolute -right-16 -top-24 h-80 w-80 rounded-full blur-3xl" style={{background:profile.accent}}/><div className="absolute bottom-0 right-1/3 h-52 w-52 rounded-full blur-3xl" style={{background:"#6855ff"}}/></div>}
        {profile.layout === "olfactive" && <div aria-hidden className="pointer-events-none absolute right-0 top-12 -z-10 h-80 w-80 rounded-full border border-current/10 md:h-[32rem] md:w-[32rem]"><div className="absolute inset-8 rounded-full border border-current/10"/><div className="absolute inset-16 rounded-full border border-current/10"/></div>}
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[.22em]" style={{color:profile.accent}}>{profile.eyebrow}</p>
          <h1 className={`mt-5 max-w-3xl text-5xl leading-[.98] sm:text-7xl ${profile.layout === "chromatic" ? "font-black tracking-[-.06em]" : "tracking-[-.04em]"}`}>{profile.headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-75">{profile.body}</p>
          {assets?.description && <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-60"><span className="font-semibold">Desde su canal oficial: </span>{assets.description}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#experiencia" style={{background:profile.accent,color:isDark?"#181515":"#fff"}} className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg">{profile.cta} <span aria-hidden>↗</span></a>
            {brand.website && <a href={brand.website} target="_blank" rel="noreferrer" className={external}>Visitar tienda oficial <span aria-hidden>↗</span></a>}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{officialLinks.filter((link)=>link.label!=="Tienda / web").map(link=><a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={external}>{link.label} ↗</a>)}</div>
          <p className="mt-8 max-w-lg text-xs leading-relaxed opacity-55">Concepto independiente creado por RiBuzz. No es un sitio oficial ni implica afiliación o aprobación de {brand.name}.</p>
        </div>
        <div className={`relative min-h-[360px] overflow-hidden rounded-[2rem] p-6 shadow-2xl sm:p-9 ${profile.layout === "olfactive" ? "border border-white/10" : "border border-black/5"}`} style={{background:profile.surface}}>
          {heroImage && <img src={heroImage} alt={`Imagen de referencia de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />}
          {heroImage && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />}
          <div aria-hidden className="absolute right-[-40px] top-[-40px] h-48 w-48 rounded-full opacity-20" style={{background:profile.accent}}/>
          <div className="relative flex h-full min-h-[310px] flex-col justify-between" style={brand.heroImage ? {color:"#fff"} : undefined}>
            {logoImage && <div className="relative z-10 mb-5 inline-flex max-h-14 max-w-44 items-center rounded-xl bg-white/90 p-2"><img src={logoImage} alt={`Logo de ${brand.name}`} className="max-h-10 max-w-40 object-contain" loading="lazy" referrerPolicy="no-referrer" /></div>}
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[.2em] opacity-50"><span>{profile.layout === "olfactive" ? "Scent notes" : "Brand edit"}</span><span>0{brand.rank}</span></div>
            <div className="py-10">
              <span className="text-xs uppercase tracking-[.18em] opacity-55">{brand.category}</span>
              <p className={`mt-3 text-4xl leading-tight sm:text-5xl ${profile.layout === "chromatic" ? "font-black uppercase tracking-[-.05em]" : ""}`}>{brand.name}</p>
              <div className="mt-6 h-px w-20" style={{background:profile.accent}}/>
            </div>
            <div className="flex items-end justify-between gap-4 text-xs opacity-65"><span>Descubrimiento<br/>personalizado</span><span className="text-3xl" style={{color:profile.accent}}>✳</span></div>
          </div>
        {imageSource && <a href={imageSource} target="_blank" rel="noreferrer" className="absolute bottom-3 right-5 text-[9px] text-white/70">Imagen: fuente oficial ↗</a>}</div>
      </section>

      <section id="experiencia" className="grid gap-6 border-y border-current/15 py-12 md:grid-cols-[.75fr_1.25fr] md:py-16">
        <div><p className="text-xs uppercase tracking-[.2em] opacity-55">Tu recorrido</p><h2 className="mt-4 text-3xl leading-tight sm:text-4xl">{profile.experienceTitle}</h2><p className="mt-3 max-w-sm text-sm leading-relaxed opacity-65">{profile.experiencePrompt}</p></div>
        <div className="grid gap-3 sm:grid-cols-3">{profile.options.map((option,index)=><button type="button" key={option} onClick={()=>setChoice(index)} aria-pressed={choice===index} className="min-h-28 rounded-2xl border p-4 text-left transition hover:-translate-y-1" style={{borderColor:choice===index?profile.accent:"color-mix(in srgb, currentColor 18%, transparent)",background:choice===index?profile.accent:profile.surface,color:choice===index?(isDark?"#181515":"#fff"):profile.ink}}><span className="block text-xs opacity-55">0{index+1}</span><span className="mt-5 block text-base font-medium">{option}</span></button>)}</div>
        {choice!==null && <div className="rounded-2xl p-5 text-sm leading-relaxed md:col-start-2" style={{background:profile.surface,borderLeft:`3px solid ${profile.accent}`}}><span className="text-xs uppercase tracking-[.18em] opacity-55">Tu ruta sugerida</span><p className="mt-2">{profile.recommendations[choice]}</p>{brand.website&&<a href={brand.website} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold underline underline-offset-4">Seguir explorando ↗</a>}</div>}
      </section>

      <section className="grid gap-8 py-12 md:grid-cols-2 md:py-16">
        <div><p className="text-xs uppercase tracking-[.2em] opacity-55">Sobre esta propuesta</p><h2 className="mt-4 text-3xl">Una puerta de entrada pensada para {brand.name}.</h2></div>
        <div><p className="text-sm leading-relaxed opacity-75">{profile.note}</p><p className="mt-4 text-xs leading-relaxed opacity-55">La identidad y el contenido se ajustan con información pública disponible. La asistencia a Feria EVA diciembre 2026 debe confirmarse con la organización o la marca.</p></div>
      </section>

      <section className="rounded-[2rem] p-6 sm:p-10" style={{background:profile.accent,color:isDark?"#1c1719":"#fff"}}>
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs uppercase tracking-[.2em] opacity-70">Siguiente paso</p><h2 className="mt-3 text-3xl">¿Quieres recibir esta ruta de {brand.name}?</h2><p className="mt-3 text-sm leading-relaxed opacity-80">Este concepto lo administra RiBuzz. Si dejas tus datos, autorizas a RiBuzz a contactarte sobre esta experiencia. La marca no recibe estos datos automáticamente.</p></div>
          {sent?<p className="self-center text-lg font-medium">Gracias. Registramos tu interés con RiBuzz.</p>:<form onSubmit={submit} className="grid content-start gap-3 sm:grid-cols-2"><input name="name" required minLength={2} placeholder="Tu nombre" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none"/><input name="email" type="email" required placeholder="Tu correo" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none"/><input name="phone" type="tel" required placeholder="WhatsApp" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none sm:col-span-2"/><label className="flex gap-2 text-xs leading-relaxed sm:col-span-2"><input name="consent" type="checkbox" required className="mt-0.5 accent-black"/>Autorizo a RiBuzz a tratar mis datos para contactarme sobre este concepto digital.</label>{error&&<p role="alert" className="text-sm sm:col-span-2">{error}</p>}<button disabled={busy} className="rounded-full bg-[#211d19] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:col-span-2">{busy?"Guardando…":"Quiero recibir la ruta"}</button></form>}
        </div>
      </section>
    </div>
  </main>;
}
