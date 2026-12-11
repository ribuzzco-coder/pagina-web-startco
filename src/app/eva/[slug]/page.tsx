"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import LamachamexScratchCard from "@/components/LamachamexScratchCard";
import { useParams } from "next/navigation";
import rawProspects from "@/data/eva-prospects.json";

type LandingProfile = {
  layout: string; background: string; ink: string; accent: string; surface: string;
  eyebrow: string; headline: string; body: string; cta: string; ctaHref?: string; routes?: string[];
  experienceTitle: string; experiencePrompt: string; options: string[];
  recommendations: string[]; note: string;
};
type Prospect = {
  rank: number; name: string; category: string; score: number; logoImage?: string;
  instagram?: string; website?: string; tiktok?: string; socialHub?: string;
  heroImage?: string; curatedHeroImage?: string; curatedHeroImageMobile?: string; curatedGallery?: {url:string;alt:string}[]; imageCurationStatus?: string; imageSource?: string; confidence: string;
  curatedProducts?: { url: string; name: string; href: string; price?: string }[];
  researchStatus?: string; attendanceStatus?: string; attendanceWeek?: number; evidence?: string[];
  landing?: LandingProfile;
};
type BrandAssets = {
  heroImage?: string; logoImage?: string; title?: string; description?: string;
  sourceUrl?: string; galleryImages?: { url: string; alt: string }[]; products?: { url: string; name: string; href: string; price?: string }[];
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
function isBrandImage(value: string) { return !/(no-image|placeholder|logo|wordmark|favicon|icon|avatar|sprite|pixel|tracking|payment|badge|\\.svg(?:[?#]|$))/i.test(value); }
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
  "Tienda / web":"Tienda / web", "Instagram":"Instagram", "TikTok":"TikTok", "Canales":"Contacto"
};

export default function EvaBrandPage() {
  const params = useParams<{ slug: string }>();
  const brand = useMemo(() => prospects.find((item) => slugify(item.name) === params.slug), [params.slug]);
  const [choice, setChoice] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [scratchPrize, setScratchPrize] = useState("");
  const [assets, setAssets] = useState<BrandAssets | null>(null);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  useEffect(() => {
    let active = true;
    setAssets(null);
    setHeroImageIndex(0);
    fetch(`/api/eva-brand-assets?slug=${encodeURIComponent(params.slug)}`)
      .then((response) => response.ok ? response.json() : null)
      .then((result: BrandAssets | null) => { if (active && result) setAssets(result); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [params.slug]);

  if (!brand) return <main className="min-h-screen bg-[#171717] p-10 text-white">Esta página no está disponible.</main>;

  const brandName = brand.name;
  const brandLabel = brand.name === "Entresueños" ? "Tacit" : brand.name;
  const brandCategory = brand.category;
  const profile = brand.landing ?? fallbacks[brand.category] ?? fallbacks.Hogar;
  const channels = [
    brand.website ? { label:"Tienda / web", href:brand.website } : null,
    brand.instagram ? { label:"Instagram", href:brand.instagram } : null,
    brand.tiktok ? { label:"TikTok", href:brand.tiktok } : null,
    brand.socialHub ? { label:"Canales", href:brand.socialHub } : null,
  ].filter((item): item is {label:string;href:string} => Boolean(item));
  const curatedImages = brand.name === "LaMachaMex" ? (brand.curatedProducts ?? []).map((product) => ({url:product.url,alt:product.name})) : [];
  const officialImages = brand.name === "LaMachaMex"
    ? [...(brand.heroImage ? [{url:brand.heroImage,alt:"Campaña de "+brand.name}] : []), ...curatedImages]
    : [
        ...(brand.curatedHeroImage ? [{url:brand.curatedHeroImage,alt:"Imagen seleccionada de "+brand.name}] : []),
        ...(brand.curatedGallery ?? []),
        ...(brand.heroImage ? [{url:brand.heroImage,alt:"Imagen de "+brand.name}] : []),
        ...(assets?.title !== "Instagram" && assets?.heroImage && assets.heroImage !== brand.heroImage && assets.heroImage !== assets.logoImage && isBrandImage(assets.heroImage) ? [{url:assets.heroImage,alt:"Imagen destacada de "+brand.name}] : []),
        ...(assets?.title !== "Instagram" ? assets?.galleryImages ?? [] : []),
      ].filter((item,index,array) => isBrandImage(item.url) && array.findIndex((other) => other.url === item.url) === index);
  const liveHero = assets?.title !== "Instagram" && assets?.heroImage && assets.heroImage !== assets.logoImage && isBrandImage(assets.heroImage) ? assets.heroImage : undefined;
  const logoImage = brand.logoImage ?? (assets?.title !== "Instagram" ? assets?.logoImage : undefined);
  const isLaMacha = brand.name === "LaMachaMex";
  const heroCandidates = (isLaMacha ? [brand.heroImage, ...curatedImages.map((image) => image.url)] : [brand.curatedHeroImage, brand.heroImage, liveHero, ...(brand.curatedGallery ?? []).map((image) => image.url), ...(assets?.title !== "Instagram" ? assets?.galleryImages ?? [] : []).map((image) => image.url)]).filter((url, index, list): url is string => typeof url === "string" && list.indexOf(url) === index && url !== logoImage && isBrandImage(url));
  const heroImage = heroCandidates[heroImageIndex];
  const featuredProducts: { url: string; name: string; href: string; price?: string }[] = brand.curatedProducts?.length
    ? brand.curatedProducts.slice(0,6)
    : assets?.title !== "Instagram" && assets?.products?.length ? assets.products.slice(0,6) : officialImages.slice(0,6).map((image,index)=>({url:image.url,name:image.alt || brand.name+" · "+String(index+1).padStart(2,"0"),href:channels[0]?.href || image.url}));
  const nntRoutes = [
    "https://www.nntlab.com.co/collections/colombia",
    "https://www.nntlab.com.co/products/santal",
    "https://www.nntlab.com.co/products/signature-scents-discovery-set",
  ];
  const dellaTerraRoutes = [
    "https://dellaterra.co/collections/all",
    "https://dellaterra.co/collections/biodegradable-fiber",
    "https://dellaterra.co/collections/tierra-y-tiempo",
  ];
  const recommendationLinks = profile.routes?.length
    ? profile.routes
    : brand.name === "Della Terra"
      ? dellaTerraRoutes
      : brand.name === "NNT Lab"
        ? nntRoutes
        : profile.options.map(() => channels[0]?.href ?? "");
  const primaryCtaHref = profile.ctaHref
    ?? (brand.name === "Della Terra"
      ? "https://dellaterra.co/collections/all"
      : brand.name === "NNT Lab"
        ? "https://www.nntlab.com.co/collections/perfumes"
        : brand.name === "LaMachaMex"
          ? "#coleccion"
          : channels[0]?.href);
  const art = layoutArt[profile.layout] ?? layoutArt.atelier;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand) return;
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
      if (brand.name === "LaMachaMex") {
        const samples = [
          "Muestra de salsa de arándanos · Místico Nocturno",
          "Muestra de salsa con cebolla asada · Rayo Asador",
          "Muestra de salsa con habanero · Dragón Inmortal",
        ];
        setScratchPrize(samples[Math.max(0, Math.min(choice ?? 0, samples.length - 1))]);
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar tu registro. Intenta más tarde.");
    } finally { setBusy(false); }
  }

  return <main className="min-h-screen text-[#1d1a13]" style={{background:profile.background,fontFamily:"var(--font-jost), sans-serif"}}>
    <div className={brand.name === "LaMachaMex" ? "mx-auto min-h-screen w-full max-w-[480px] shadow-[0_24px_80px_rgba(46,39,26,0.12)]" : "mx-auto min-h-screen w-full max-w-[1280px] overflow-hidden shadow-[0_32px_100px_rgba(28,25,20,.14)]"} style={{background:profile.surface,color:profile.ink}}>
      <section id="inicio" className="relative">
        <div className="relative overflow-hidden px-5 pb-5 pt-4 sm:px-4" style={{background:profile.background}}>
          <div className="absolute inset-0 opacity-50" style={{background:`linear-gradient(135deg, ${profile.surface} 0%, ${profile.background} 48%, ${profile.accent} 150%)`}} />
          <div className="relative grid min-h-[68svh] grid-cols-1 grid-rows-[auto_1fr] gap-3 sm:grid-cols-[.72fr_1fr]">
            <div className="col-span-1 flex min-w-0 items-center justify-between sm:col-span-2">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="min-w-0 truncate text-[.58rem] font-bold uppercase tracking-[.16em] sm:text-[.66rem] sm:tracking-[.22em]" style={{color:profile.accent}}>01 / {profile.eyebrow}</span>
                <span className="hidden h-px w-8 sm:block" style={{background:`${profile.accent}66`}} />
              </div>
              {logoImage ? <img src={logoImage} alt={brand.name} className="h-auto max-h-12 w-auto max-w-24 object-contain sm:max-w-32" referrerPolicy="no-referrer"/> : <span className="text-xs font-bold uppercase tracking-[.18em]">{brand.name === "Entresueños" ? "Tacit" : brand.name}</span>}
            </div>
            <div className={"relative col-span-1 mx-auto w-full overflow-hidden sm:col-span-2 "+(brand.name === "BSOUL" ? "aspect-[9/16] min-h-[31rem] max-h-[40rem] rounded-[1.25rem] sm:aspect-auto sm:min-h-[23rem] sm:max-h-none sm:rounded-[45%_45%_1.25rem_1.25rem]" : ["Casa Alba","Entresueños"].includes(brand.name) ? "aspect-[2/3] min-h-0 max-h-[930px] w-full max-w-[620px] "+art.shape+" sm:aspect-[2/3] sm:min-h-0 sm:max-h-[930px]" : brand.name === "Ronner" ? "aspect-[4/5] min-h-[30rem] max-h-[39rem] "+art.shape+" sm:aspect-auto sm:min-h-[23rem] sm:max-h-none" : "min-h-[23rem] "+art.shape)} style={{background:profile.surface,borderRadius:brand.name === "BSOUL" ? undefined : art.radius}}>
              {heroImage ? <picture className="absolute inset-0 h-full w-full">{brand.curatedHeroImageMobile&&<source media="(max-width: 749px)" srcSet={brand.curatedHeroImageMobile}/>}<img src={heroImage} alt={`Campaña de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover" style={{objectPosition:brand.name === "LaMachaMex"?"68% center":brand.name === "Della Terra"?"center 42%":brand.name === "Casa Alba"?"center 38%":brand.name === "Ronner"?"center 22%":brand.name === "Entresueños"?"center 32%":profile.layout==="glow"||profile.layout==="bodycare"||profile.layout==="hairritual"?"center 35%":"center"}} loading="eager" referrerPolicy="no-referrer" onError={()=>setHeroImageIndex((index)=>index+1)}/></picture> :
                <div className="absolute inset-0 flex items-center justify-center" style={{background:`radial-gradient(circle at 70% 28%, ${profile.accent}88, transparent 35%), linear-gradient(145deg, ${profile.background}, ${profile.surface})`}}>
                  {logoImage ? <img src={logoImage} alt={brand.name} className="max-h-40 w-3/5 object-contain" referrerPolicy="no-referrer"/> : <span className="px-8 text-center text-5xl font-semibold tracking-tight">{brand.name}</span>}
                </div>}
              <div className="absolute inset-0" style={{background:"linear-gradient(180deg, rgba(0,0,0,.04) 0%, rgba(0,0,0,.16) 48%, rgba(0,0,0,.72) 100%)"}} />
              <div className={"absolute bottom-4 left-4 right-4 text-white "+(brand.name === "BSOUL" ? "flex flex-col items-center text-center sm:items-start sm:text-left" : "")}>
                <p className="text-[.62rem] font-bold uppercase tracking-[.2em] text-white/75">{brand.category} · {brandLabel}</p>
                <h1 className="mt-2 max-w-[18rem] text-[1.55rem] font-semibold leading-[1.04] tracking-[-.035em] sm:text-[1.8rem] sm:leading-[1.02]">{profile.headline}</h1>
                
                {primaryCtaHref&&<a href={primaryCtaHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 border border-white/70 px-3 py-2 text-[.62rem] font-bold uppercase tracking-[.16em] text-white transition hover:bg-white/10">{profile.cta || "Descubrir"} ↗</a>}
              </div>
              <span className="absolute right-3 top-3 text-[.62rem] font-bold uppercase tracking-[.18em] text-white/85">{brand.name === "LaMachaMex" || !brand.attendanceWeek ? "LANDING DE MARCA" : `${String(brand.rank).padStart(2,"0")} / EVA`}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 border-y" style={{borderColor:`${profile.accent}33`}}>
          {profile.options.slice(0,3).map((note,index)=><div key={note} className="border-r px-3 py-4 last:border-r-0" style={{borderColor:`${profile.accent}33`}}>
            <p className="text-[.62rem] font-bold uppercase leading-4 tracking-[.13em]" style={{color:profile.accent}}>{note}</p>
          </div>)}
        </div>
      </section>

      {channels.length>0&&<section id="canales" className="px-5 py-6">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {channels.map((channel,index)=>{
            const visual=officialImages[(index+1)%Math.max(officialImages.length,1)];
            const label=channelNames[channel.label] ?? channel.label;
            const caption=channel.label==="Tienda / web"?"Novedades y colección":channel.label==="Instagram"?"Diario visual y comunidad":channel.label==="TikTok"?"Videos y momentos":"Atención y disponibilidad";
            return <a key={channel.label} href={channel.href} target="_blank" rel="noreferrer" className={"group relative block min-h-[9rem] overflow-hidden "+art.shape} style={{background:profile.accent,borderRadius:art.radius}}>
              {visual&&<img src={visual.url} alt={visual.alt||`Imagen de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" referrerPolicy="no-referrer"/>}
              <div className="absolute inset-0" style={{background:"linear-gradient(90deg, rgba(0,0,0,.76), rgba(0,0,0,.12))"}} />
              <div className="absolute inset-0 flex items-end justify-between gap-4 p-4 text-white">
                <span><span className="block text-[.62rem] font-bold uppercase tracking-[.2em] text-white/70">0{index+1}</span><span className="mt-2 block text-base font-bold uppercase tracking-[.13em]">{label}</span><span className="mt-1 block text-xs leading-4 text-white/75">{caption}</span></span><span aria-hidden="true" className="text-lg transition group-hover:translate-x-1">↗</span>
              </div>
            </a>;
          })}
        </div>
      </section>}

      {featuredProducts.length>0&&<section id="the-edit" className="border-t px-5 py-7" style={{borderColor:`${profile.accent}33`}}>
        <div className="flex items-end justify-between gap-4">
          <div><p className="text-[.66rem] font-bold uppercase tracking-[.22em]" style={{color:profile.accent}}>{art.label}</p><h2 className="mt-2 text-2xl font-bold leading-none">{brand.name === "LaMachaMex" ? "Sabores para descubrir" : brand.name === "Della Terra" ? "Piezas para recorrer" : profile.cta || "Piezas para conocer"}</h2></div>
          {channels[0]&&<a href={channels[0].href} target="_blank" rel="noreferrer" className="text-[.62rem] font-bold uppercase tracking-[.14em]" style={{color:profile.accent}}>Ver todo ↗</a>}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product,index)=><a key={product.href} href={product.href} target="_blank" rel="noreferrer" className="group block">
            <div className={"relative overflow-hidden "+(brand.name === "BSOUL" ? "aspect-[3/4] p-0" : "aspect-square p-2")+" "+art.shape} style={{background:brand.name === "LaMachaMex"?"#fff4bd":profile.background,borderRadius:art.radius}}>
              <img src={product.url} alt={product.name} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]" loading="lazy" referrerPolicy="no-referrer"/>
            </div>
            <p className="mt-3 text-[.68rem] font-bold uppercase leading-4 tracking-[.08em]">{product.name}</p>{product.price&&<p className="mt-1 text-xs opacity-65">{product.price}</p>}
          </a>)}
        </div>
      </section>}

      <section id="historia" className="grid grid-cols-1 border-t sm:grid-cols-[.88fr_1.12fr]" style={{borderColor:`${profile.accent}33`}}>
        <div className={"relative min-h-64 overflow-hidden "+art.shape} style={{background:profile.background,borderRadius:art.radius}}>
          {officialImages[1]&&<img src={officialImages[1].url} alt={officialImages[1].alt||`Detalle editorial de ${brand.name}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer"/>}
        </div>
        <div className="flex flex-col justify-center px-5 py-6">
          <p className="text-[.66rem] font-bold uppercase tracking-[.22em]" style={{color:profile.accent}}>La marca</p>
          
          <p className="mt-4 text-base font-medium leading-6 opacity-80">{(assets?.title !== "Instagram" ? assets?.description : undefined)||profile.body}</p>
          {channels[0]&&<a href={channels[0].href} target="_blank" rel="noreferrer" className="mt-4 text-[.62rem] font-bold uppercase tracking-[.14em]" style={{color:profile.accent}}>Conocer la marca ↗</a>}
        </div>
      </section>

      <section id="coleccion" className="border-t px-5 py-7" style={{borderColor:`${profile.accent}33`}}>
        <p className="text-[.66rem] font-bold uppercase tracking-[.22em]" style={{color:profile.accent}}>{brand.name === "LaMachaMex" ? "Encuentra tu sabor" : `Una experiencia de ${brand.name}`}</p>
        <h2 className="mt-2 text-2xl font-bold leading-tight">{profile.experienceTitle}</h2>
        <p className="mt-2 text-sm leading-5 opacity-70">{profile.experiencePrompt}</p>
        <div className="mt-5 grid gap-2">
          {profile.options.slice(0,3).map((option,index)=><button type="button" key={option} onClick={()=>setChoice(index)} aria-pressed={choice===index} className="flex items-center justify-between gap-3 border px-4 py-3 text-left transition" style={{borderColor:choice===index?profile.accent:`${profile.accent}55`,background:choice===index?`${profile.accent}12`:"transparent"}}>
            <span><span className="mr-3 text-[.62rem] font-bold tracking-[.16em]" style={{color:profile.accent}}>0{index+1}</span><span className="text-sm font-semibold">{option}</span></span><span aria-hidden="true">{choice===index?"✓":"↗"}</span>
          </button>)}
        </div>
        {choice!==null&&<div className="mt-4 border-l-2 px-4 py-3" style={{borderColor:profile.accent,background:`${profile.accent}0C`}}>
          <p className="text-sm leading-5">{profile.recommendations[choice]}</p>
          {recommendationLinks[choice]&&<a href={recommendationLinks[choice]} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[.62rem] font-bold uppercase tracking-[.14em]" style={{color:profile.accent}}>{brand.name === "NNT Lab" ? "Ver esta ruta en NNT LAB ↗" : brand.name === "LaMachaMex" ? "Ver sabores en la tienda ↗" : brand.name === "Della Terra" ? "Explorar esta ruta en Della Terra ↗" : "Seguir explorando ↗"}</a>}
        </div>}
      </section>

      <section id="contacto" className="border-t px-5 py-7" style={{borderColor:`${profile.accent}33`}}>
        <div className="text-center">
          <p className="text-[.66rem] font-bold uppercase tracking-[.22em]" style={{color:profile.accent}}>{brand.name === "LaMachaMex" ? "Raspa y descubre" : "Un siguiente paso"}</p>
          <h2 className="mt-3 text-2xl font-bold leading-tight">{brand.name === "LaMachaMex" ? "Deja tus datos y descubre tu muestra." : `¿Quieres saber más de ${brandLabel}?`}</h2>
          <p className="mt-2 text-sm leading-5 opacity-70">{brand.name === "LaMachaMex" ? "Elige tu nivel de picante arriba. Al completar este formulario, podrás raspar la tarjeta y descubrir la muestra de esta propuesta." : "Déjanos tus datos y te compartimos novedades y recomendaciones."}</p>
        </div>
        {sent ? brand.name === "LaMachaMex"
          ? <div className="mt-6 border-2 px-4 py-5" style={{borderColor:profile.ink,background:`${profile.accent}0B`}}>
              <p className="text-center text-xs font-black uppercase tracking-[.16em]" style={{color:profile.accent}}>Registro confirmado · Ahora sí</p>
              <LamachamexScratchCard prize={scratchPrize}/>
              <p className="mt-5 text-[.62rem] leading-4 opacity-60">Prototipo de campaña de RiBuzz. Muestra, inventario, cobertura, vigencia, entrega y tratamiento de datos requieren aprobación de LaMachaMex antes de una activación real.</p>
            </div>
          : <p className="mt-5 text-center text-sm font-semibold">Gracias. Recibimos tu interés.</p>
        : <form onSubmit={submit} className="mt-5 grid gap-2">
          <input name="name" required minLength={2} placeholder="Tu nombre" className="border bg-transparent px-4 py-3 text-sm outline-none" style={{borderColor:`${profile.accent}55`,color:profile.ink}}/>
          <input name="email" type="email" required placeholder="Tu correo" className="border bg-transparent px-4 py-3 text-sm outline-none" style={{borderColor:`${profile.accent}55`,color:profile.ink}}/>
          <input name="phone" type="tel" required placeholder="WhatsApp" className="border bg-transparent px-4 py-3 text-sm outline-none" style={{borderColor:`${profile.accent}55`,color:profile.ink}}/>
          <label className="flex gap-2 py-1 text-[.66rem] leading-4 opacity-75"><input name="consent" type="checkbox" required className="mt-0.5"/>{brand.name === "LaMachaMex" ? "Autorizo a RiBuzz a tratar mis datos y contactarme sobre este concepto de activación." : "Autorizo a RiBuzz a tratar mis datos para contactarme sobre esta experiencia."}</label>
          {brand.name === "LaMachaMex" && choice === null && <p className="text-xs font-semibold" style={{color:profile.accent}}>Primero elige tu nivel de picante en la sección anterior.</p>}
          {error&&<p role="alert" className="text-sm">{error}</p>}
          <button disabled={busy || (brand.name === "LaMachaMex" && choice === null)} className="w-full border px-5 py-4 text-sm font-bold uppercase tracking-[.14em] transition disabled:opacity-60" style={{borderColor:profile.ink,background:profile.ink,color:profile.surface}}>{busy?"Guardando…":brand.name === "LaMachaMex"?"Continuar al raspa y gana":"Quiero recibir novedades"}</button>
        </form>}
        {channels.find((item)=>item.label==="Canales")&&<a href={channels.find((item)=>item.label==="Canales")!.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center border px-5 py-4 text-sm font-bold uppercase tracking-[.14em]" style={{borderColor:profile.accent,color:profile.accent}}>Escríbenos ↗</a>}
      </section>

      <p className="border-t px-5 py-4 text-center text-[.58rem] leading-4 opacity-50" style={{borderColor:`${profile.accent}33`}}>Concepto independiente de RiBuzz. No es un sitio oficial ni implica afiliación o aprobación de {brand.name}. La asistencia a Feria EVA debe confirmarse con la marca u organización.</p>
    </div>
  </main>;
}
