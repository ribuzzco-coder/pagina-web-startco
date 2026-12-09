export const growthStages = [
  { id: "arranque", range: "Menos de $10 M", title: "Lo montamos", situation: "Tienes un producto validado y buscas que las ventas se repitan.", focus: "Aclarar la oferta y probar un primer recorrido de compra.", work: "Definimos el mensaje, armamos la página y probamos el canal de entrada." },
  { id: "operacion", range: "$10 M a menos de $40 M", title: "Lo hacemos", situation: "Ya vendes, con gran parte de las ventas en un solo canal.", focus: "Ordenar la adquisición y crear un flujo de recompra.", work: "Ponemos en marcha campañas, contenido y seguimiento de clientes." },
  { id: "equipo", range: "$40 M a menos de $100 M", title: "Lo hacemos contigo", situation: "El negocio crece y tu equipo empieza a asumir más tareas.", focus: "Abrir canales y documentar cómo operar cada uno.", work: "Ejecutamos con tu equipo y dejamos procesos para que pueda asumirlos." },
  { id: "escala", range: "$100 M o más", title: "Te acompañamos", situation: "Ya cuentas con una operación comercial y quieres ampliar su alcance.", focus: "Fortalecer el equipo, la producción y la medición.", work: "Ayudamos a organizar la operación y revisamos las decisiones de crecimiento contigo." },
] as const;

export const growthAreas = [
  ["Estrategia", "Elegimos qué cliente, producto y canal merecen prioridad."],
  ["Contenido", "Creamos mensajes que ayudan a decidir una compra."],
  ["Pauta", "Probamos campañas y ajustamos según lo que venden."],
  ["Conversión", "Mejoramos el recorrido desde la primera visita hasta la recompra."],
  ["Datos", "Usamos ventas e inversión para decidir dónde ajustar."],
] as const;

export type GrowthStage = (typeof growthStages)[number];
export type GrowthStageId = GrowthStage["id"];

export function findGrowthStage(value: string | string[] | undefined) {
  return growthStages.find(({ id }) => id === value);
}

export const stageExamples = {
  arranque: { project: "Arkos Wear", reason: "Mira cómo una propuesta de valor se traduce en decisiones para la portada de una tienda." },
  operacion: { project: "Bionda y Mora", reason: "Explora cómo una landing organiza compra, reseñas, WhatsApp y una activación de regreso." },
  equipo: { project: "Nuna Amautta", reason: "Ve cómo conectamos contenido de campaña, historia y acceso a la colección." },
  escala: { project: "Deliche", reason: "Usa este catálogo como referencia para revisar decisiones repetibles en fichas, carrito y recorrido de compra." },
} as const satisfies Record<GrowthStageId, { project: string; reason: string }>;

export function stageDiagnosisLink(stage: GrowthStage) {
  return `/diagnostico?etapa=${stage.id}#diagnostico-form`;
}
