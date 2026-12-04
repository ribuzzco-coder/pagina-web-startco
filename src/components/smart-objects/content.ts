import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { smartObjectsCampaignPaths } from "@/lib/smart-objects-paths";

export const campaigns = {
  cartagena: {
    title: "Smart Objects Cartagena · Prueba la experiencia NFC",
    label: "Cartagena, Colombia",
    description: "Diseñamos objetos NFC y QR a medida para hoteles, restaurantes y tiendas de Cartagena. Explora una demo y descubre qué puede hacer una pieza para tu negocio.",
    hero: "Diseñamos piezas para hoteles, mesas y vitrinas de Cartagena. Un toque con el celular abre una experiencia digital con la identidad de tu negocio.",
  },
  "smart-objects": {
    title: "Smart Objects · Tu marca a un toque",
    label: "Diseño a medida",
    description: "RiBuzz diseña objetos físicos personalizados que conectan tu marca con experiencias digitales mediante NFC y QR.",
    hero: "Diseñamos piezas físicas que llevan tu identidad al espacio y conectan a tus clientes con una experiencia digital al acercar el celular o escanear el QR.",
  },
};

export type Campaign = keyof typeof campaigns;

const sectorSlugs = { guest: "hotel", menu: "restaurante", store: "tienda" } as const;

export function getSharedSector(sector: string | string[] | undefined): Archetype | undefined {
  return archetypes.find((key) => sectorSlugs[key] === sector);
}

export function campaignLink(campaign: Campaign, archetype?: Archetype) {
  return `${smartObjectsCampaignPaths[campaign]}${archetype ? `?sector=${sectorSlugs[archetype]}` : ""}`;
}

export function campaignMetadata(campaign: Campaign, archetype?: Archetype): Metadata {
  const config = campaigns[campaign];
  const title = archetype
    ? `${sectors[archetype].name}${campaign === "cartagena" ? " Cartagena" : ""} · Prueba la experiencia`
    : config.title;
  const description = archetype ? sectors[archetype].value : config.description;
  return {
    title,
    description,
    alternates: { canonical: campaignLink(campaign) },
    openGraph: {
      title: `${title} | RiBuzz`,
      description,
      url: campaignLink(campaign, archetype),
      siteName: SITE_CONFIG.name,
      locale: "es_CO",
      type: "website",
      images: [{
        url: `/images/smart-objects/preview-${archetype ?? campaign}-v2.jpg`,
        width: 1200,
        height: 630,
        alt: archetype ? `Escena conceptual de ${sectors[archetype].name}` : "Tres piezas escultóricas de RiBuzz Smart Objects",
      }],
    },
  };
}

type PortfolioItem = { name: string; path: string; image: string };
type Sector = {
  name: string;
  choice: string;
  title: string;
  value: string;
  local: string;
  placement: string;
  cta: string;
  interests: readonly string[];
  concepts: readonly [string, string][];
  portfolio: readonly PortfolioItem[];
};

export const sectors = {
  guest: {
    name: "Smart Guest",
    choice: "Tengo un hotel",
    title: "Un concierge al alcance del huésped.",
    value: "Reúne el Wi-Fi, recepción y los servicios del hotel en una pieza que forma parte de la habitación. Dale al huésped un canal para volver a reservar contigo.",
    local: "Una pieza en la habitación de un hotel boutique de Getsemaní puede abrir el Wi-Fi, recomendar un plan en el centro y ofrecer la próxima reserva directa.",
    placement: "Recepción, mesas de noche, lobby, spa y rooftop.",
    cta: "Diseñemos tu concierge",
    interests: ["Wi-Fi e información de estadía", "Recepción y room service", "Experiencias y venta cruzada", "Reservas directas", "Reseñas de Google", "Idiomas y seguimiento"],
    concepts: [
      ["Arco de bienvenida", "Miniatura arquitectónica para el mostrador de recepción."],
      ["Relieve de habitación", "Pieza compacta con relieve para una mesa de noche."],
      ["Pliegue de lobby", "Escultura de sobremesa para descubrir servicios y experiencias."],
    ],
    portfolio: [
      { name: "Hotel Marie Real Cartagena", path: "/hotelmarierealcartagena", image: "/images/hotel-marie/rotar-1.jpg" },
      { name: "Hotel Caribbean Cartagena", path: "/hotelcaribbeancartagena", image: "/images/hotel-caribbean/rotar-1.webp" },
      { name: "Hotel Caribe Plaza", path: "/hotelcaribeplaza", image: "/images/hotel-caribe/terraza-1.jpg" },
      { name: "Hotel Virrey Cartagena", path: "/hotelvirreycartagena", image: "/images/hotel-virrey/rotar-1.jpg" },
      { name: "Hotel Caribe Coveñas", path: "/hotelcaribecovenas", image: "/images/hotel-covenas/rotar-1.jpg" },
    ],
  },
  menu: {
    name: "Smart Menu",
    choice: "Tengo un restaurante",
    title: "Una experiencia que empieza en la mesa.",
    value: "Haz que tus clientes recorran la carta en su idioma, encuentren información sobre alérgenos y sepan cómo reservar o volver. Los pedidos pueden integrarse cuando el sistema del local lo permita.",
    local: "En un rooftop del Centro Histórico, la misma pieza puede abrir la carta bilingüe, mostrar los cocteles de la casa y recibir consultas para un evento privado.",
    placement: "Mesas, barra, caja y zonas de espera. Diseñamos según el espacio disponible, la limpieza y la estabilidad que exige el servicio.",
    cta: "Diseñemos tu carta conectada",
    interests: ["Carta bilingüe y bebidas", "Ingredientes y alérgenos", "Reservas y eventos", "Promociones y fidelización", "Reseñas y redes", "Integración de pedidos"],
    concepts: [
      ["Semilla de sobremesa", "Forma escultórica baja inspirada en un ingrediente de la casa."],
      ["Onda de barra", "Relieve orgánico y discreto para explorar la carta de bebidas."],
      ["Cítrico de mesa", "Volumen compacto para mesas con espacio limitado."],
    ],
    portfolio: [],
  },
  store: {
    name: "Smart Store",
    choice: "Tengo un local comercial",
    title: "La relación sigue después de la visita.",
    value: "Abre el catálogo y los canales de compra desde el mostrador, la vitrina o el empaque. Ayuda a que quien descubrió tu marca vuelva a comprar desde su ciudad.",
    local: "Una boutique o joyería del Centro puede compartir una colección con el viajero para que consulte tallas, pida asesoría y pregunte por envíos al volver a casa.",
    placement: "Mostradores, vitrinas, probadores, exhibidores y empaques.",
    cta: "Diseñemos tu pieza de tienda",
    interests: ["Catálogo y colecciones", "Tallas y asesoría por WhatsApp", "E-commerce y envíos", "Fidelización y recompra", "Reseñas y redes", "Captación de clientes"],
    concepts: [
      ["Volumen de vitrina", "Escultura de mostrador inspirada en los productos de la marca."],
      ["Lazo de colección", "Pieza de exhibición que abre una colección específica."],
      ["Sello de empaque", "Relieve con la firma visual de la marca para seguir comprando después de la visita."],
    ],
    portfolio: [
      { name: "Nuna Amautta", path: "/nunaamautta", image: "/images/nunaamautta/nov-2025/nuna-nov-2025-3.jpg" },
      { name: "Fiammata", path: "/fiammata", image: "/images/fiammata/rotar-1.webp" },
      { name: "KYND", path: "/kynd", image: "/images/brand-landings/kynd/hero-striped-top.jpg" },
      { name: "Bionda y Mora", path: "/biondaymora", image: "/images/biondaymora/site/campaign-mobile.jpg" },
      { name: "Furtivo Barber Shop", path: "/furtivo", image: "/images/furtivo/logo.png" },
    ],
  },
} satisfies Record<string, Sector>;

export type Archetype = keyof typeof sectors;
export const archetypes = Object.keys(sectors) as Archetype[];
