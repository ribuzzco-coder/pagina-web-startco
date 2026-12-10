import Link from "next/link";

import { FeaturedProjects } from "@/components/sections/featured-projects";
import { HomeGrowthVisual } from "@/components/sections/home-growth-visual";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";
import { growthAreas, growthStages } from "@/lib/growth-stages";
import { smartObjectsCampaignPaths } from "@/lib/smart-objects-paths";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Crecimiento e-commerce para marcas de moda, joyería y productos",
  description: "RiBuzz ayuda a marcas de moda, joyería y otros productos a convertir visitas en compras y recompra con estrategia, e-commerce y automatización.",
  path: "/",
});

const stages = [
  { title: "Diagnóstico", output: "Detectamos dónde se traba la compra.", team: "Compartes objetivos y dudas frecuentes de tus clientes.", ribuzz: "Revisamos tu oferta, tus canales y el recorrido de compra." },
  { title: "Prioridades", output: "Una propuesta con alcance, inversión y plazos.", team: "Eliges qué resolver primero.", ribuzz: "Definimos entregables y responsables contigo." },
  { title: "Ejecución", output: "Una pieza o un proceso listo para usar.", team: "Aportas materiales y validas las decisiones de marca.", ribuzz: "Diseñamos e implementamos la solución acordada." },
  { title: "Seguimiento", output: "Qué cambió y qué probaremos después.", team: "Compartes lo que observas en ventas.", ribuzz: "Revisamos contigo las consultas y las ventas para decidir qué ajustar." },
] as const;

const purchasePath = ["Oferta", "Mensaje", "Primera compra", "Recompra"] as const;

const buyingQuestions = [
  ["¿Qué revisamos en la primera llamada?", "Conversamos sobre lo que vendes, el canal que más usas y dónde se traba la compra. Con eso podemos hablar de qué priorizar."],
  ["¿Tengo que saber qué está fallando?", "Basta con un ejemplo. Si mucha gente pregunta por WhatsApp y pocas conversaciones terminan en venta, ese recorrido nos sirve para empezar a investigar."],
  ["¿Pueden trabajar con mi equipo actual?", "Sí. Acordamos quién hace qué. Tu equipo comparte lo que escucha al vender y revisa con nosotros los cambios antes de ponerlos en marcha."],
  ["¿Puedo contratar un proyecto puntual?", "Sí. Podemos mejorar una parte de tu sistema, como el seguimiento de consultas."],
  ["¿Qué debo tener a mano para empezar?", "Tu oferta, el canal por el que más te contactan y una duda frecuente de tus clientes. Si ya mides visitas, consultas o ventas, esas cifras ayudan a poner el reto en contexto."],
  ["¿Cuánto cuesta y cuánto tarda?", "Tras revisar tu objetivo y los materiales disponibles, te entregamos una propuesta con alcance, inversión y fechas."],
  ["¿Cómo sabremos si el trabajo ayuda?", "Elegimos qué medir según el problema. Si se enfrían las conversaciones por WhatsApp, revisamos cuántas reciben respuesta y cuántas llegan a una compra."],
] as const;

export default function HomePage() {
  return (
    <>
      <section id="home-hero" className="relative -mt-[76px] overflow-hidden bg-[#0b0b10] pt-[76px] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_25%,#351641,transparent_44%),radial-gradient(ellipse_at_24%_100%,#19152c,transparent_52%)]"
        />
        <Container className="relative grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[.96fr_1.04fr] lg:gap-12 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#8afffb]">RiBuzz · Crecimiento e-commerce</p>
            <h1 className="mt-4 max-w-[13ch] font-heading text-[clamp(2.8rem,5.6vw,5.65rem)] font-semibold leading-[.96] tracking-[-.055em]">
              De la primera compra <span className="text-[#eca6ff]">a la recompra.</span>
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-[#ddd3e4] sm:text-lg">Ayudamos a marcas de moda, joyería y otros productos a vender online. Mejoramos tu tienda y conectamos pauta, email y WhatsApp para que más clientes compren y vuelvan.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta" size="lg">Agendar llamada</Button>
              <Link href={smartObjectsCampaignPaths["smart-objects"]} data-funnel-event="hero_cta" className="rounded py-3 font-semibold text-[#f2d3ff] underline decoration-[#9278ad] underline-offset-4">Ver Smart Objects</Link>
            </div>
          </div>
          <HomeGrowthVisual />
        </Container>
      </section>

      <section className="border-y border-[#44344d] bg-[#15101d] py-10 text-white sm:py-14" aria-labelledby="buying-path">
        <Container className="grid items-end gap-6 lg:grid-cols-[1fr_.92fr] lg:gap-12">
          <div>
            <h2 id="buying-path" className="max-w-xl font-heading text-3xl font-semibold leading-tight tracking-[-.045em] sm:text-4xl">¿Dónde se pierde la próxima venta?</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-[#e3dbe9]">Revisamos desde cómo descubren tu marca hasta lo que pasa después de comprar.</p>
          </div>
          <ol aria-label="Recorrido de compra" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {purchasePath.map((step) => (
              <li key={step} className="border-t border-[#ad7abf] bg-[#22172d] px-3 py-3 text-sm font-semibold text-[#f2e7f7]">{step}</li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-[#0b0b10] py-12 text-white sm:py-16" aria-labelledby="growth-areas">
        <Container>
          <h2 id="growth-areas" className="font-heading text-3xl font-semibold sm:text-5xl">Qué trabajamos para mejorar tus ventas</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {growthAreas.map(([title, description]) => (
              <li key={title} className="border-t border-[#a98eca] pt-3">
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#e3dbe9]">{description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="activaciones" className="scroll-mt-24 border-y border-[#51415b] bg-[#171122] py-12 text-white sm:py-16">
        <Container className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold text-[#8afffb]">RiBuzz Smart Objects</p>
            <h2 className="mt-2 font-heading text-3xl font-semibold sm:text-5xl">De tu stand o empaque a tu tienda online.</h2>
            <p className="mt-3 max-w-xl text-[#e3dbe9]">Diseñamos piezas NFC y QR que abren una colección, un juego de feria o una experiencia poscompra desde el celular.</p>
          </div>
          <Link href={smartObjectsCampaignPaths["smart-objects"]} className="inline-flex min-h-11 w-fit items-center font-semibold text-[#f2d3ff] underline underline-offset-4">Explorar Smart Objects <span className="ml-2" aria-hidden="true">↗</span></Link>
        </Container>
      </section>

      <section className="bg-[#e6daf2] py-12 text-[#25192e] sm:py-16" aria-labelledby="growth-stages">
        <Container>
          <h2 id="growth-stages" className="font-heading text-3xl font-semibold sm:text-5xl">¿En qué etapa está tu marca?</h2>
          <p className="mt-3">Usa tus ventas mensuales en pesos colombianos para ubicarte y ver qué conviene priorizar.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {growthStages.map(({ id, range, title, focus }) => (
              <li key={id}>
                <Link href={`/etapas?etapa=${id}`} className="group block h-full rounded-xl border border-[#b9a3c9] bg-white/60 p-5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58317c]">
                  <span className="text-sm font-semibold text-[#563674]">{range}</span>
                  <strong className="mt-2 block font-heading text-xl">{title}</strong>
                  <span className="mt-2 block text-sm leading-relaxed text-[#493753]">{focus}</span>
                  <span className="mt-3 block text-sm font-semibold text-[#563674] underline underline-offset-4">Ver etapa <span aria-hidden="true">↗</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-[#cbb9dc] bg-[#e6daf2] pb-12 text-[#25192e] sm:pb-16" aria-labelledby="team-control">
        <Container className="grid gap-3 border-t border-[#b9a3c9] pt-6 lg:grid-cols-[1fr_1fr] lg:items-baseline lg:gap-12">
          <h2 id="team-control" className="max-w-xl font-heading text-2xl font-semibold leading-tight tracking-[-.035em] sm:text-3xl">Tu equipo conserva el control.</h2>
          <p className="max-w-lg leading-relaxed text-[#493753]">Trabajamos en tus cuentas y documentamos los cambios para que tu equipo pueda seguir operándolos.</p>
        </Container>
      </section>

      <section id="como-funciona" className="scroll-mt-20 bg-[#f4f0ed] py-14 text-[#261d2c] sm:py-20">
        <Container className="grid items-start gap-9 lg:grid-cols-[.78fr_1.22fr] lg:gap-14">
          <div>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">Así trabajamos con tu equipo.</h2>
            <Link href="/about#equipo" className="mt-5 inline-block font-semibold text-[#58317c] underline underline-offset-4">Ver cómo se organiza el equipo</Link>
          </div>
          <ol className="border-t border-[#c9c0c6]">
            {stages.map((stage) => (
              <li key={stage.title} className="border-b border-[#c9c0c6]">
                <details name="metodo" className="group">
                  <summary className="flex cursor-pointer list-none items-baseline gap-4 rounded py-4">
                    <span className="flex-1"><strong className="block font-heading text-2xl">{stage.title}</strong><span className="mt-1 block text-sm text-[#564a58]">{stage.output}</span></span>
                    <span aria-hidden="true" className="text-xl text-[#76489b] group-open:rotate-45 motion-safe:transition-transform">+</span>
                  </summary>
                  <dl className="grid gap-4 pb-5 sm:grid-cols-2">
                    <div><dt className="font-semibold">Tu equipo</dt><dd className="mt-1 text-sm leading-relaxed">{stage.team}</dd></div>
                    <div><dt className="font-semibold">RiBuzz</dt><dd className="mt-1 text-sm leading-relaxed">{stage.ribuzz}</dd></div>
                  </dl>
                </details>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="para-quien" aria-labelledby="encaje-titulo" className="scroll-mt-24 bg-[#171122] py-14 text-white sm:py-20">
        <Container>
          <h2 id="encaje-titulo" className="max-w-2xl font-heading text-4xl font-semibold leading-tight sm:text-5xl">¿Es el momento de trabajar con RiBuzz?</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="flex flex-col rounded-3xl bg-[#e6daf2] p-6 text-[#26192f] sm:p-9">
              <h3 className="font-heading text-2xl font-semibold">Tiene sentido si…</h3>
              <ul className="my-5 flex-1 list-disc space-y-3 pl-5 marker:text-[#76539c]">
                <li>Ya tienes una oferta, pero a tus clientes les cuesta entender por qué elegirte.</li>
                <li>Inviertes en contenido o atraes consultas y necesitas saber dónde se pierde la venta.</li>
                <li>Buscas un equipo que te ayude a elegir prioridades, ejecutar y revisar qué funciona.</li>
              </ul>
              <Link href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta" className="w-fit font-semibold underline underline-offset-4">Agendar llamada <span aria-hidden="true">↗</span></Link>
            </article>
            <article className="flex flex-col rounded-3xl border border-[#705f80] p-6 sm:p-9">
              <h3 className="font-heading text-2xl font-semibold">Puedes empezar por tu cuenta si…</h3>
              <ul className="my-5 flex-1 list-disc space-y-3 pl-5 text-[#e0d5e6] marker:text-[#bc9dd5]">
                <li>Sigues explorando ideas y aún no sabes qué producto o servicio quieres ofrecer.</li>
                <li>Tu equipo todavía no puede compartir contexto ni dedicar tiempo a revisar decisiones.</li>
              </ul>
              <Link href={SITE_CONFIG.giftsPath} className="w-fit font-semibold text-[#dcc3ff] underline underline-offset-4">Explorar los recursos de RiBuzz <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
        </Container>
      </section>

      <FeaturedProjects />
      <div className="bg-[#191021] pb-10 text-[#ead4ff]">
        <Container><Link href="/proyectos" className="font-semibold underline underline-offset-4">Ver todos los casos <span aria-hidden="true">↗</span></Link></Container>
      </div>

      <section id="antes-de-decidir" className="scroll-mt-24 bg-[#f4f0ed] py-14 text-[#261d2c] sm:py-20">
        <Container className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="max-w-lg font-heading text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Antes de decidir</h2>
          </div>
          <div className="divide-y divide-[#c9c0c6] border-y border-[#c9c0c6]">
            {buyingQuestions.map(([question, answer]) => (
              <details key={question} name="contratar" className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 font-heading text-lg font-semibold">
                  {question}<span aria-hidden="true" className="text-[#76489b] group-open:rotate-45 motion-safe:transition-transform">+</span>
                </summary>
                <p className="max-w-xl pb-5 leading-relaxed text-[#564a58]">{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#e3d4f7] py-16 text-[#21152e] sm:py-24">
        <Container className="grid items-end gap-8 lg:grid-cols-[1fr_.82fr]">
          <div>
            <h2 className="mt-4 max-w-xl font-heading text-4xl font-semibold leading-[1.03] tracking-[-.045em] sm:text-6xl">Lo que hoy vendes es el punto de partida.</h2>
          </div>
          <div>
            <ol className="space-y-3 border-l-2 border-[#a584bd] pl-5 leading-relaxed">
              <li><strong>Elige un horario.</strong> Puedes abrir la agenda directamente.</li>
              <li><strong>Cuéntanos cómo vendes.</strong> Revisamos contigo qué tiene sentido mejorar primero.</li>
            </ol>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Button href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Button>
              <a className="font-semibold underline underline-offset-4" href={SITE_CONFIG.whatsappUrl}>Preguntar por WhatsApp</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
