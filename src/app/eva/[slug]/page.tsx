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
  instagram?: string; website?: string; tiktok?: string; socialHub?: string;
  heroImage?: string; imageSource?: string; confidence: string;
  researchStatus?: string; attendanceStatus?: string; evidence?: string[];
  landing?: LandingProfile;
};
type BrandAssets = {
  heroImage?: string; logoImage?: string; title?: string; description?: string;
  sourceUrl?: string; galleryImages?: { url: string; alt: string }[];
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
function isDarkColor(value: string) {
  const hex = value.replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return false;
  const channels = [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255).map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722 < 0.42;
}
function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
const btn = "inline-flex items-center gap-2 rounded-full border border-current/20 px-4 py-2.5 text-sm transition hover:-translate-y-0.5 hover:bg-white/70";

const layoutArt: Record<string, { radius: string; shape: string; label: string }> = {
  chromatic: { radius: "2.5rem", shape: "rounded-[2.5rem]", label: "COLOR / OBJETO" },
  glow: { radius: "48% 48% 1.25rem 1.25rem", shape: "rounded-[48%_48%_1.25rem_1.25rem]", label: "RITUAL / LUZ" },
  hairritual: { radius: "1.25rem 7rem 1.25rem 1.25rem", shape: "rounded-[1.25rem_7rem_1.25rem_1.25rem]", label: "RITUAL / CUIDADO" },
  bodycare: { radius: "7rem 7rem 1.25rem 1.25rem", shape: "rounded-[7rem_7rem_1.25rem_1.25rem]", label: "CUERPO / RITUAL" },
  olfactive: { radius: "50%", shape: "rounded-full", label: "NOTAS / MEMORIA" },
  goodvibes: { radius: "45% 45% 1.25rem 1.25rem", shape: "rounded-[45%_45%_1.25rem_1.25rem]", label: "DÍAS / MOMENTOS" },
  gemstone: { radius: "50% 50% 1rem 1rem", shape: "rounded-[50%_50%_1rem_1rem]", label: "PIEZA / HISTORIA" },
  threads: { radius: "3rem 0.5rem 3rem 0.5rem", shape: "rounded-[3rem_0.5rem_3rem_0.5rem]", label: "FORMA / TEXTURA" },
  atelier: { radius: "0.5rem 0.5rem 0.5rem 0.5rem", shape: "rounded-sm", label: "ATELIER / EDICIÓN" },
  timeless: { radius: "0", shape: "rounded-none", label: "OBJETO / TIEMPO" },
  earth: { radius: "50% 50% 1.25rem 1.25rem", shape: "rounded-[50%_50%_1.25rem_1.25rem]", label: "ORIGEN / NATURALEZA" },
};

const channelNames: Record<string, string> = {
  "Tienda / web":"Shop / Página web", "Instagram":"Instagram", "TikTok":"TikTok", "Canales":"Más canales"
};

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
      .then((result: BrandAssets | null) => { if (active && result) setAssets(result); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [params.slug]);

  if (!brand) return <main className="min-h-screen bg-[#171717] p-10 text-white">Esta página no está disponible.</main>;

  const brandName = brand.name;
  const brandCategory = brand.category;
  const profile = brand.landing ?? fallbacks[brand.category] ?? fallbacks.Hogar;
  const channels = [
    brand.website ? { label:"Tienda / web", href:brand.website } : null,
    brand.instagram ? { label:"Instagram", href:brand.instagram } : null,
    brand.tiktok ? { label:"TikTok", href:brand.tiktok } : null,
    brand.socialHub ? { label:"Canales", href:brand.socialHub } : null,
  ].filter((item): item is {label:string;href:string} => Boolean(item));
  const officialImages = [
    ...(brand.heroImage ? [{url:brand.heroImage,alt:`Imagen de ${brand.name}`}] : []),
    ...(assets?.heroImage && assets.heroImage !== brand.heroImage && assets.heroImage !== assets.logoImage && !/logo|wordmark/i.test(assets.heroImage) ? [{url:assets.heroImage,alt:`Imagen destacada de ${brand.name}`}] : []),
    ...(assets?.galleryImages ?? []),
  ].filter((item,index,array) => array.findIndex((other) => other.url === item.url) === index);
  const heroImage = brand.heroImage || assets?.heroImage;
  const logoImage = assets?.logoImage;
  const art = layoutArt[profile.layout] ?? layoutArt.atelier;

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

  return <main style={{background:profile.background,color:profile.ink,fontFamily:"var(--font-jost), sans-serif"}} className="min-h-screen">
    <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10">
      <a href="#inicio" aria-label={`${brand.name} — inicio`} className="flex min-h-10 items-center rounded-full px-3 py-1.5 shadow-sm" style={{background:isDarkColor(profile.background)?profile.surface:"#fff"}}>
        {logoImage ? <img src={logoImage} alt={brand.name} className={`max-h-10 max-w-36 object-contain ${isDarkColor(profile.background)?"brightness-0 invert":"brightness-0"}`} referrerPolicy="no-referrer"/> : <span className="text-lg font-semibold uppercase tracking-[.16em]" style={{color:profile.ink}}>{brand.name}</span>}
      </a>
      <nav aria-label="Navegación de marca" className="flex items-center gap-2 text-[10px] uppercase tracking-[.14em] sm:gap-6 sm:text-xs">
        <a href="#inicio" className="opacity-70 hover:opacity-100">01 / Home</a>
        {channels[0] && <a href={channels[0].href} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100">02 / Shop ↗</a>}
        <a href="#historia" className="hidden opacity-70 hover:opacity-100 sm:inline">03 / Historia</a>
      </nav>
    </header>

    <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
      <section id="inicio" className="grid min-h-[76vh] items-center gap-8 pb-14 pt-8 md:grid-cols-[.92fr_1.08fr] md:gap-12 md:pb-20 md:pt-10">
        <div className="order-2 md:order-1">
          <p className="text-[10px] uppercase tracking-[.26em]" style={{color:profile.accent}}>01 / {profile.eyebrow}</p>
          <h1 className="mt-6 max-w-2xl text-5xl leading-[.96] tracking-[-.055em] sm:text-7xl lg:text-[5.6rem]">{profile.headline}</h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed opacity-75 sm:text-lg">{profile.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {channels[0] && <a href={channels[0].href} target="_blank" rel="noreferrer" className="rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg" style={{background:profile.accent}}>Shop now ↗</a>}
            <a href="#coleccion" className={btn}>Descubrir la marca ↓</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-current/15 pt-4 text-[10px] uppercase tracking-[.18em] opacity-55">
            {profile.options.slice(0,3).map((item,index)=><span key={item}>0{index+1} &nbsp; {item}</span>)}
          </div>
        </div>
        <div className="relative order-1 min-h-[52vh] overflow-hidden md:order-2 md:min-h-[72vh]" style={{background:profile.surface,borderRadius:art.radius}}>
          {heroImage ? <img src={heroImage} alt={`Campaña e identidad de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover" loading="eager" referrerPolicy="no-referrer"/> :
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center" style={{background:`radial-gradient(circle at 75% 25%, ${profile.accent}55, transparent 35%), ${profile.surface}`}}>
              <span className="max-w-sm text-5xl leading-tight tracking-[-.06em] opacity-70 sm:text-7xl">{brand.name}</span>
            </div>}
          {officialImages[1] && <div className="absolute bottom-20 right-5 z-10 h-28 w-24 overflow-hidden rounded-2xl border-4 border-white shadow-2xl transition duration-500 hover:-translate-y-2 sm:bottom-24 sm:right-8 sm:h-44 sm:w-36"><img src={officialImages[1].url} alt={`Detalle visual de ${brand.name}`} className="h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer"/><span className="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-1 text-center text-[8px] uppercase tracking-[.14em] text-white">{art.label}</span></div>}\n          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"/>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-8">
            <div><p className="text-[10px] uppercase tracking-[.22em] opacity-80">{brand.category}</p><p className="mt-2 text-2xl tracking-tight sm:text-4xl">{brand.name}</p></div>
            <span className="text-xs uppercase tracking-[.2em] opacity-70">0{brand.rank} / EVA</span>
          </div>
        </div>
      </section>

      {channels.length > 0 && <section id="canales" className="border-t border-current/15 py-14 sm:py-20">
        <div className="mb-7 flex items-end justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[.24em] opacity-55">02 / Encuéntranos</p><h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">La marca, en todos sus espacios.</h2></div><span className="hidden text-xs opacity-50 sm:block">Canales oficiales ↗</span></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel,index)=>{
            const visual=officialImages[(index+1)%Math.max(officialImages.length,1)];
            return <a key={channel.label} href={channel.href} target="_blank" rel="noreferrer" className="group relative flex min-h-64 flex-col justify-between overflow-hidden p-5 text-white" style={{background:profile.accent,borderRadius:art.radius}}>
              {visual && <img src={visual.url} alt={visual.alt || `${channel.label} de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" referrerPolicy="no-referrer"/>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/10"/>
              <div className="relative flex justify-between text-[10px] uppercase tracking-[.2em]"><span>0{index+1}</span><span>↗</span></div>
              <div className="relative"><p className="text-xs uppercase tracking-[.16em] opacity-75">{channel.label==="Tienda / web"?"Explora la colección":"Síguenos y conversemos"}</p><h3 className="mt-2 text-2xl">{channelNames[channel.label] ?? channel.label}</h3></div>
            </a>;
          })}
        </div>
      </section>}

      {officialImages.length>1 && <section id="the-edit" className="border-t border-current/15 py-14 sm:py-20">
        <div className="mb-7 flex items-end justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[.24em] opacity-55">03 / The edit</p><h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">Un vistazo al universo {brand.name}.</h2></div><span className="hidden text-xs opacity-50 sm:block">Imágenes de sus canales públicos</span></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {officialImages.slice(0,6).map((image,index)=><figure key={image.url} className={`group relative overflow-hidden ${index===0?"col-span-2 row-span-2 min-h-[28rem]":"min-h-52 sm:min-h-64"}`} style={{background:profile.surface,borderRadius:art.radius}}>
            <img src={image.url} alt={image.alt || `Visual ${index+1} de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" loading="lazy" referrerPolicy="no-referrer"/>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-4 pb-4 pt-12 text-xs text-white">{image.alt || `Selección visual 0${index+1}`}</figcaption>
          </figure>)}
        </div>
      </section>}

      <section id="historia" className="grid gap-6 border-t border-current/15 py-14 sm:py-20 md:grid-cols-[1.05fr_.95fr] md:gap-12">
        <div className="relative min-h-[24rem] overflow-hidden" style={{background:profile.surface,borderRadius:art.radius}}>
          {officialImages[1] ? <img src={officialImages[1].url} alt={officialImages[1].alt || `Universo visual de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer"/> : <div className="absolute inset-0" style={{background:`radial-gradient(circle at 75% 25%, ${profile.accent}80, transparent 35%), ${profile.surface}`}}/>}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"/>
          <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[.2em] text-white/80">Made to be discovered · {brand.name}</span>
        </div>
        <div className="flex flex-col justify-center py-5 md:py-10">
          <p className="text-[10px] uppercase tracking-[.24em]" style={{color:profile.accent}}>04 / La historia</p>
          <h2 className="mt-4 max-w-lg text-4xl leading-[1.02] tracking-[-.04em] sm:text-6xl">Diseñada con intención. Elegida para hacerte sentir.</h2>
          <p className="mt-6 text-lg leading-relaxed opacity-80">{assets?.description || profile.body}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-55">{profile.note}</p>
          <div className="mt-7">{channels[0]&&<a href={channels[0].href} target="_blank" rel="noreferrer" className={btn}>Conocer la propuesta ↗</a>}</div>
        </div>
      </section>

      <section id="coleccion" className="border-t border-current/15 py-14 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[10px] uppercase tracking-[.24em] opacity-55">05 / Tu selección</p><h2 className="mt-4 max-w-md text-4xl leading-tight tracking-[-.04em] sm:text-5xl">{profile.experienceTitle}</h2><p className="mt-3 max-w-sm text-sm leading-relaxed opacity-65">{profile.experiencePrompt}</p></div>
          <div className="grid gap-3 sm:grid-cols-3">{profile.options.slice(0,3).map((option,index)=>{
            const visual=officialImages[(index+2)%Math.max(officialImages.length,1)];
            return <button type="button" key={option} onClick={()=>setChoice(index)} aria-pressed={choice===index} className="group relative min-h-64 overflow-hidden p-5 text-left text-white transition hover:-translate-y-1 sm:min-h-80" style={{background:profile.accent,borderRadius:profile.layout==="chromatic"?"1.5rem":"0.75rem"}}>
              {visual&&<img src={visual.url} alt={visual.alt||option} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" referrerPolicy="no-referrer"/>}
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10"/>
              <span className="relative flex h-full min-h-56 flex-col justify-between sm:min-h-72"><span className="text-[10px] uppercase tracking-[.2em]">0{index+1} / {choice===index?"Selected":"Explore"}</span><span className="text-xl leading-tight sm:text-2xl">{option}<span className="ml-2 opacity-70">↗</span></span></span>
            </button>;
          })}</div>
          {choice!==null&&<div className="grid gap-4 rounded-[1.5rem] p-5 text-sm leading-relaxed sm:grid-cols-[1fr_auto] sm:items-center md:col-start-2" style={{background:profile.surface,border:`1px solid ${profile.accent}44`}}><div><span className="text-[10px] uppercase tracking-[.2em]" style={{color:profile.accent}}>Tu ruta · 0{choice+1}</span><p className="mt-2 text-base">{profile.recommendations[choice]}</p></div>{channels[0]&&<a href={channels[0].href} target="_blank" rel="noreferrer" className="w-fit rounded-full px-5 py-3 text-xs font-semibold text-white" style={{background:profile.accent}}>Seguir explorando ↗</a>}</div>}
        </div>
      </section>

      <section id="contacto" className="relative mb-8 overflow-hidden p-6 text-white sm:mb-12 sm:p-10" style={{background:profile.accent,borderRadius:profile.layout==="chromatic"?"2rem":"1rem"}}>
        {officialImages[3]&&<img src={officialImages[3].url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" referrerPolicy="no-referrer"/>}<div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"/><div className="relative">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[10px] uppercase tracking-[.22em] opacity-75">06 / Sigue la conversación</p><h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Recibe novedades de {brand.name}.</h2><p className="mt-3 text-sm leading-relaxed opacity-80">Déjanos tus datos para recibir información sobre esta experiencia. RiBuzz administra este formulario; la marca no recibe tus datos automáticamente.</p></div>
          {sent?<p className="self-center text-lg font-medium">Gracias. Registramos tu interés con RiBuzz.</p>:<form onSubmit={submit} className="grid content-start gap-3 sm:grid-cols-2"><input name="name" required minLength={2} placeholder="Tu nombre" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none"/><input name="email" type="email" required placeholder="Tu correo" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none"/><input name="phone" type="tel" required placeholder="WhatsApp" className="rounded-xl bg-white px-4 py-3 text-sm text-[#211d19] outline-none sm:col-span-2"/><label className="flex gap-2 text-xs leading-relaxed sm:col-span-2"><input name="consent" type="checkbox" required className="mt-0.5 accent-black"/>Autorizo a RiBuzz a tratar mis datos para contactarme sobre esta experiencia.</label>{error&&<p role="alert" className="text-sm sm:col-span-2">{error}</p>}<button disabled={busy} className="rounded-full bg-[#211d19] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:col-span-2">{busy?"Guardando…":"Quiero recibir novedades"}</button></form>}
        </div>
        </div>
      </section>
      <p className="pb-8 text-center text-[10px] leading-relaxed opacity-45">Concepto independiente de RiBuzz; no es un sitio oficial ni implica afiliación o aprobación de {brand.name}. La asistencia a Feria EVA debe confirmarse con la marca u organización.</p>
    </div>
  </main>;
}
