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
  attendanceStatus?: string;
};
const prospects = rawProspects as unknown as Prospect[];
function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function EvaProspectsPage() {
  const researched = prospects.filter((brand) => brand.website || brand.instagram).length;
  const personalized = prospects.filter((brand) => brand.landing).length;
  const pressConfirmed = prospects.filter((brand) => brand.attendanceStatus === "mencionada-como-participante-en-prensa").length;

  return <main className="min-h-screen bg-[#f6f2eb] px-5 py-12 text-[#211d19] sm:px-10">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#98653f]">RiBuzz · Feria EVA · Diciembre 2026</p>
      <h1 className="mt-4 font-heading text-5xl sm:text-7xl">100 marcas.<br/>100 experiencias a medida.</h1>
      <p className="mt-5 max-w-2xl font-sans text-lg text-black/65">Conceptos de landing para prospectos con oportunidad de crecer en digital. El directorio distingue lo que ya tiene investigación, lo que cuenta con un concepto visual y las marcas mencionadas como participantes en fuentes públicas.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{researched}/100</strong><p className="mt-1 text-sm text-black/60">perfiles con web o Instagram documentado</p></div>
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{personalized}/100</strong><p className="mt-1 text-sm text-black/60">conceptos con copy y experiencia propios</p></div>
        <div className="rounded-2xl border border-black/10 bg-white p-5"><strong className="text-3xl">{pressConfirmed}/100</strong><p className="mt-1 text-sm text-black/60">mencionadas como participantes en prensa</p></div>
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{prospects.map((brand) => {
        const slug = slugify(brand.name);
        const hasProfile = Boolean(brand.website || brand.instagram);
        const hasConcept = Boolean(brand.landing);
        const press = brand.attendanceStatus === "mencionada-como-participante-en-prensa";
        return <Link key={brand.rank} href={"/eva/" + slug} className="rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex justify-between gap-2 text-xs text-black/50"><span>#{brand.rank} · {brand.category}</span><span>{press ? "EVA: prensa" : "EVA: por confirmar"}</span></div>
          <h2 className="mt-3 text-2xl font-semibold">{brand.name}</h2>
          <p className="mt-2 font-sans text-sm text-black/60">{hasConcept ? "Abrir concepto personalizado ↗" : "Abrir concepto inicial ↗"}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-wide">
            <span className={hasProfile ? "rounded-full px-2.5 py-1 bg-[#e5eddf] text-[#34513a]" : "rounded-full px-2.5 py-1 bg-[#eeeae4] text-[#71675d]"}>{hasProfile ? "Perfil investigado" : "Investigación pendiente"}</span>
            <span className={hasConcept ? "rounded-full px-2.5 py-1 bg-[#f2e6d8] text-[#785336]" : "rounded-full px-2.5 py-1 bg-[#eeeae4] text-[#71675d]"}>{hasConcept ? "Diseño individual" : "Diseño pendiente"}</span>
          </div>
        </Link>
      })}</div>
      <p className="mt-8 font-sans text-xs leading-relaxed text-black/45">La puntuación anterior se dejó fuera del directorio porque era un supuesto por categoría y no una evaluación individual. La selección y el ranking deben actualizarse al terminar la verificación de cada marca. Los conceptos son independientes de RiBuzz y no representan aprobación de las marcas.</p>
    </div>
  </main>
}
