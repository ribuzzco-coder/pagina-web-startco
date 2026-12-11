import Link from "next/link";
import prospects from "@/data/eva-prospects.json";

function slugify(value: string) { return value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }\n\nexport default function EvaProspectsPage() {
  return <main className="min-h-screen bg-[#f6f2eb] px-5 py-12 text-[#211d19] sm:px-10">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#98653f]">RiBuzz · Feria EVA 2026</p>
      <h1 className="mt-4 font-heading text-5xl sm:text-7xl">100 marcas.<br/>100 ideas de crecimiento.</h1>
      <p className="mt-5 max-w-2xl font-sans text-lg text-black/65">Una selección preliminar para explorar oportunidades de e-commerce, conversión y recompra. La puntuación es una hipótesis de encaje basada en la categoría y los datos públicos del mapa; falta validar canales, equipo y prioridad comercial con cada marca.</p>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{prospects.map((brand) => {
        const slug = slugify(brand.name);
        return <Link key={brand.rank} href={`/eva/${slug}`} className="rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex justify-between text-xs text-black/50"><span>#{brand.rank} · {brand.category}</span><span>{brand.score}/100*</span></div>
          <h2 className="mt-3 text-2xl font-semibold">{brand.name}</h2>
          <p className="mt-2 font-sans text-sm text-black/60">Abrir concepto de landing ↗</p>
        </Link>
      })}</div>
      <p className="mt-8 font-sans text-xs text-black/45">*Calificación preliminar por encaje de categoría. No equivale a auditoría individual ni confirma intención de compra.</p>
    </div>
  </main>
}
