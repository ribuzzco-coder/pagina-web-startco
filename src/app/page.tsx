import Link from "next/link";

import { FeaturedProjects } from "@/components/sections/featured-projects";
import { HeroTopics } from "@/components/sections/hero-topics";
import { Button } from "@/components/ui/button";
import { JourneyDiagram } from "@/components/ui/journey-diagram";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Crecimiento e-commerce para marcas de moda, joyería y productos",
  description: "RiBuzz ayuda a marcas de moda, joyería y otros productos a convertir visitas en compras y recompra con estrategia, e-commerce y automatización.",
  path: "/",
});

const questions = [
  ["¿Qué revisamos en la llamada?", "Tu tienda, el canal por el que vendes y un ejemplo de dónde se frena la compra. Con eso decidimos qué conviene revisar primero."],
  ["¿Pueden trabajar con mi equipo?", "Sí. Definimos qué aporta cada equipo y documentamos los cambios para que puedas seguir operándolos."],
  ["¿Cuándo sabré cuánto cuesta?", "Después de entender tu objetivo, te proponemos un alcance con inversión y fechas. También podemos trabajar en un proyecto puntual."],
] as const;

const fitSignals = [
  ["Ya inviertes más de $4 millones COP al mes", "Suma lo que destinan a la tienda online, el marketing y la pauta. Buscamos marcas que ya dedican recursos a vender y pueden sostener la inversión mientras prueban cambios."],
  ["Tienes clientes que vuelven a comprar", "Tu producto ya está en el mercado y puedes señalar quién vuelve y por qué. Esa recompra nos da una base para trabajar en adquisición y retención."],
  ["Quieres escalar y puedes dedicarle tiempo", "Tienes margen para invertir, revisar resultados y tomar decisiones. Alguien de tu equipo puede compartir datos, aprobar cambios y solucionar trabas de operación."],
  ["Conoces tu producto y lo que aporta", "Sabes qué le mejora a la vida de tu cliente, te importa la calidad de lo que vendes y puedes contarnos por qué la gente te elige."],
  ["Tienes ambición, aunque todavía no tengas el plan", "Puedes traer un reto concreto: la pauta ya cuesta más, la tienda recibe visitas que no compran o la recompra no crece. En la llamada decidimos dónde vale la pena profundizar."],
] as const;

export default function HomePage() {
  return (
    <>
      <section id="home-hero" className="relative -mt-[76px] overflow-hidden bg-[#0b0b10] pt-[76px] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,#1b1530,transparent_55%)]"
        />
        <Container className="relative grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[.96fr_1.04fr] lg:gap-12 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#cec6e0]">RiBuzz · Crecimiento e-commerce</p>
            <h1 className="mt-4 max-w-[13ch] font-heading text-[clamp(2.8rem,5.6vw,5.65rem)] font-semibold leading-[.96] tracking-[-.055em]">
              Haz que más clientes <span className="text-[#cec6e0]">compren y vuelvan.</span>
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-[#ddd3e4] sm:text-lg">Mejoramos la tienda online, la pauta y el seguimiento por email o WhatsApp de marcas de moda, joyería y otros productos.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta" size="lg">Agendar llamada</Button>
              <Link href="#como-funciona" data-funnel-event="hero_cta" className="rounded py-3 font-semibold text-[#f2d3ff] underline decoration-[#9278ad] underline-offset-4">Cómo trabajamos</Link>
            </div>
            <p className="mt-3 text-sm text-[#cec6e0]">En la llamada vemos por dónde empezar para vender mejor.</p>
          </div>
          <HeroTopics label="Explora RiBuzz" topics={[
            { label: "Método", icon: "tap", title: "Encuentra dónde se frena la venta", detail: "Revisamos qué pasa entre descubrir tu marca, comprar y volver.", href: "#como-funciona", action: "Ver cómo trabajamos" },
            { label: "Encaje", icon: "discover", title: "¿Ya vendes y quieres escalar?", detail: "Revisa si tu marca tiene la inversión, la recompra y el tiempo para dar el siguiente paso.", href: "#para-quien", action: "Ver requisitos" },
            { label: "Casos", icon: "open", title: "Mira el trabajo en marcas reales", detail: "Explora qué problema tenía cada marca y qué hicimos con su equipo.", href: "#trabajos", action: "Explorar casos" },
          ]} />
        </Container>
      </section>

      <section className="scroll-mt-24 border-y border-[#333044] bg-[#151027] py-12 text-white sm:py-16">
        <Container id="como-funciona" className="grid scroll-mt-24 items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">De identificar el problema a resolverlo.</h2>
            <p className="mt-3 max-w-md text-[#cec6e0]">Trabajamos contigo para encontrar dónde se pierde la venta, aplicar un cambio y revisar qué mejoró.</p>
            <Link href="/etapas" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#e4dff7] underline underline-offset-4">Ver qué necesita tu marca según su etapa</Link>
          </div>
          <div className="rounded-2xl border border-[#333044] bg-[#100c20] px-2 py-6 sm:p-8">
            <JourneyDiagram label="Cómo trabaja RiBuzz" steps={[
              { icon: "discover", label: "Diagnóstico" },
              { icon: "message", label: "Plan" },
              { icon: "tap", label: "Ejecución" },
              { icon: "repeat", label: "Medición" },
            ]} />
          </div>
        </Container>
      </section>

      <section id="para-quien" className="scroll-mt-24 bg-[#0b0b10] py-12 text-white sm:py-16" aria-labelledby="fit-title">
        <Container className="grid items-start gap-7 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 id="fit-title" className="font-heading text-3xl font-semibold sm:text-4xl">¿Tu marca está lista para trabajar con RiBuzz?</h2>
            <p className="mt-3 max-w-sm text-[#cec6e0]">Trabajamos con marcas que ya venden y quieren construir su siguiente etapa de crecimiento.</p>
            <div className="mt-5">
              <Button href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Button>
            </div>
          </div>
          <div className="divide-y divide-[#333044] border-y border-[#333044]">
            {fitSignals.map(([signal, detail]) => (
              <details key={signal} name="encaje" className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a38afa]">
                  {signal}<span aria-hidden="true" className="text-[#cec6e0] group-open:rotate-45 motion-safe:transition-transform">+</span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-[#cec6e0]">{detail}</p>
              </details>
            ))}
            <details name="encaje" className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a38afa]">
                Cuándo conviene esperar<span aria-hidden="true" className="text-[#cec6e0] group-open:rotate-45 motion-safe:transition-transform">+</span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-[#cec6e0]">Si estás validando qué vender, apenas consigues tus primeras compras o aún no puedes sostener la inversión y el tiempo que requiere escalar, primero consolida tu oferta y busca señales de recompra.</p>
            </details>
          </div>
        </Container>
      </section>

      <FeaturedProjects />

      <section id="antes-de-decidir" className="scroll-mt-24 bg-[#0b0b10] py-12 text-white sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Veamos qué conviene mejorar primero.</h2>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <Button href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Button>
              <a className="text-sm font-semibold text-[#cec6e0] underline underline-offset-4" href={SITE_CONFIG.whatsappUrl}>Consultar por WhatsApp</a>
            </div>
          </div>
          <div className="divide-y divide-[#333044] border-y border-[#333044]">
            {questions.map(([question, answer]) => (
              <details key={question} name="contratar" className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold">
                  {question}<span aria-hidden="true" className="motion-safe:transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-[#cec6e0]">{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
