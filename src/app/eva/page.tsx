import Link from "next/link";
import rawProspects from "@/data/eva-prospects.json";

type Prospect = {
  rank: number;
  name: string;
  category: string;
  score: number;
  website?: string;
  instagram?: string;
  landing?: unknown;
  landingStatus?: string;
  attendanceStatus?: string;
  evidence?: string[];
};
const prospects = rawProspects as unknown as Prospect[];
function slugify(value: string) {
  return value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function EvaProspectsPage() {
  const channelCount = prospects.filter((brand) => brand.website || brand.instagram).length;
  const conceptCount = prospects.filter((brand) => brand.landing).length;
  const researchedBriefs = prospects.filter((brand) => brand.landingStatus === "concepto-personalizado-con-investigacion-parcial").length;
  const mentioned = prospects.filter((brand) => brand.attendanceStatus && brand.attendanceStatus !== "pendiente").length;

  return <main className="min-h-screen bg-[#f6f2eb] px-5 py-12 text-[#211d19] sm:px-10">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#98653f]">RiBuzz · Feria EVA · Diciembre 2026</p>
      <h1 className="mt-4 font-heading text-5xl sm:text-7xl">100 marcas.<br/>100 experiencias a medida.</h1>
      <p className="mt-5 max-w-2xl font-sans text-lg text-black/65">Prototipos funcionales de landing para explorar cada marca, orientar a sus visitantes y captar interés. Cada concepto tiene una ruta interactiva y formulario; la dirección visual se irá contrastando con los canales y activos oficiales de cada marca.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{conceptCount}/100</strong><p className="mt-1 text-sm text-black/60">landings con copy y experiencia interactiva</p></div>
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{researchedBriefs}/100</strong><p className="mt-1 text-sm text-black/60">conceptos con investigación individual parcial</p></div>
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{channelCount}/100</strong><p className="mt-1 text-sm text-black/60">marcas con web o Instagram identificado</p></div>
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{mentioned}/100</strong><p className="mt-1 text-sm text-black/60">mencionadas en una fuente pública sobre EVA 2026</p></div>
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{prospects.map((brand) => {
        const slug = slugify(brand.name);
        const hasChannel = Boolean(brand.website || brand.instagram);
        const hasConcept = Boolean(brand.landing);
        const researched = brand.landingStatus === "concepto-personalizado-con-investigacion-parcial";
        const mentionedAtEva = Boolean(brand.attendanceStatus && brand.attendanceStatus !== "pendiente");
        return <Link key={brand.rank} href={"/eva/" + slug} className="rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex justify-between gap-2 text-xs text-black/50"><span>#{brand.rank} · {brand.category}</span><span>{mentionedAtEva ? "EVA: mencionada" : "EVA: por confirmar"}</span></div>
          <h2 className="mt-3 text-2xl font-semibold">{brand.name}</h2>
          <p className="mt-2 font-sans text-sm text-black/60">{hasConcept ? "Abrir landing ↗" : "Abrir concepto inicial ↗"}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-wide">
            <span className={hasChannel ? "rounded-full px-2.5 py-1 bg-[#e5eddf] text-[#34513a]" : "rounded-full px-2.5 py-1 bg-[#eeeae4] text-[#71675d]"}>{hasChannel ? "Canal identificado" : "Canal por investigar"}</span>
            <span className={researched ? "rounded-full px-2.5 py-1 bg-[#f2e6d8] text-[#785336]" : "rounded-full px-2.5 py-1 bg-[#eeeae4] text-[#71675d]"}>{researched ? "Referencias de marca" : "Identidad por validar"}</span>
          </div>
        </Link>
      })}</div>
      <p className="mt-8 font-sans text-xs leading-relaxed text-black/45">Son prototipos de prospección independientes de RiBuzz y no están aprobados por las marcas. El formulario recoge datos en RiBuzz. Las propuestas con identidad pendiente usan una dirección visual provisional y se deben validar antes de presentarlas como trabajo final o publicarlas a nombre de la marca.</p>
    </div>
  </main>
}
