export type DemoArchetype = "guest" | "menu" | "store";
export type DemoLocale = "es" | "en";

type Module = {
  label: string;
  heading: string;
  intro: string;
  entries: Array<{ title: string; description: string; detail?: string }>;
};

type Demo = {
  name: string;
  brand: string;
  tagline: string;
  modules: Module[];
};

export const demos: Record<DemoArchetype, Record<DemoLocale, Demo>> = {
  guest: {
    es: {
      name: "Smart Guest",
      brand: "Casa Brisa",
      tagline: "Tu estadía, desde el primer toque.",
      modules: [
        {
          label: "Tu estadía",
          heading: "Qué gusto tenerte aquí",
          intro: "Los datos que más se consultan, disponibles desde la habitación.",
          entries: [
            { title: "Entrada y salida", description: "Check-in desde las 3:00 p. m. · Salida hasta las 12:00 p. m." },
            { title: "Red Wi-Fi", description: "Selecciona la red de huéspedes y solicita la clave en recepción." },
            { title: "Recepción", description: "Este módulo puede abrir el canal de recepción del hotel." },
          ],
        },
        {
          label: "Servicios",
          heading: "Haz más con tu estadía",
          intro: "Da visibilidad a los servicios que el huésped puede descubrir después de llegar.",
          entries: [
            { title: "Desayuno en el patio", description: "Todos los días de 7:00 a 10:30 a. m." },
            { title: "Servicio a la habitación", description: "Un espacio para mostrar la carta y el canal de pedidos del hotel." },
            { title: "Recorre el barrio", description: "Selección del equipo de recepción de cafés, galerías y paseos cercanos." },
          ],
        },
        {
          label: "Reserva directa",
          heading: "Vuelve a Casa Brisa",
          intro: "Una ruta clara desde el recuerdo de una buena estadía hasta la siguiente reserva.",
          entries: [
            { title: "Consulta disponibilidad", description: "Aquí se puede conectar el motor de reservas o el canal directo del hotel." },
            { title: "Comparte tu experiencia", description: "Este espacio puede enlazar al perfil de reseñas del alojamiento." },
          ],
        },
      ],
    },
    en: {
      name: "Smart Guest",
      brand: "Casa Brisa",
      tagline: "Make yourself at home with one tap.",
      modules: [
        {
          label: "Your stay",
          heading: "We’re glad you’re here",
          intro: "Find essential information from the comfort of your room.",
          entries: [
            { title: "Arrival and departure", description: "Check in from 3:00 p.m. · Check out by noon." },
            { title: "Wi-Fi", description: "Select the guest network and ask the front desk for the password." },
            { title: "Front desk", description: "This module can open the hotel’s front desk contact channel." },
          ],
        },
        {
          label: "Services",
          heading: "Make the most of your stay",
          intro: "Discover more of what the hotel has to offer after check-in.",
          entries: [
            { title: "Breakfast in the courtyard", description: "Every day from 7:00 to 10:30 a.m." },
            { title: "Room service", description: "See where the hotel’s menu and ordering channel can live." },
            { title: "Explore the neighborhood", description: "Front desk picks for nearby cafés, galleries, and walks." },
          ],
        },
        {
          label: "Book direct",
          heading: "Come back to Casa Brisa",
          intro: "Give guests a direct path from a memorable stay to their next visit.",
          entries: [
            { title: "Check availability", description: "Connect the hotel’s booking engine or direct reservations channel here." },
            { title: "Share your experience", description: "This space can link to the property’s review page." },
          ],
        },
      ],
    },
  },
  menu: {
    es: {
      name: "Smart Menu",
      brand: "Mesa Salina",
      tagline: "Cocina de costa y sobremesa.",
      modules: [
        {
          label: "Para empezar",
          heading: "Una mesa para compartir",
          intro: "Carta de muestra · Precios referenciales en pesos colombianos.",
          entries: [
            { title: "Arepitas de maíz", description: "Suero costeño y cebolla encurtida. Contiene lácteos.", detail: "$18.000" },
            { title: "Tiradito de pesca local", description: "Maracuyá, ají dulce y crocante de plátano. Contiene pescado.", detail: "$36.000" },
          ],
        },
        {
          label: "Principales",
          heading: "De la costa a la mesa",
          intro: "Muestra ingredientes y alérgenos junto a cada plato.",
          entries: [
            { title: "Pesca del día", description: "Arroz de coco y ensalada de mango verde. Contiene pescado.", detail: "$59.000" },
            { title: "Arroz de huerta", description: "Vegetales asados, hierbas frescas y marañón. Contiene frutos secos.", detail: "$42.000" },
          ],
        },
        {
          label: "Bebidas",
          heading: "Algo fresco",
          intro: "Una categoría propia para la carta de la barra.",
          entries: [
            { title: "Soda de tamarindo", description: "Tamarindo, limón y hierbabuena.", detail: "$16.000" },
            { title: "Brisa de corozo", description: "Corozo, cítricos y ron.", detail: "$29.000" },
          ],
        },
        {
          label: "Reservas",
          heading: "Planea la próxima visita",
          intro: "La experiencia de mesa también puede conectar con reservas y eventos.",
          entries: [
            { title: "Reserva de mesa", description: "Este módulo puede llevar al canal de reservas del restaurante." },
            { title: "Eventos privados", description: "Presenta el espacio, la capacidad y un canal para consultar." },
          ],
        },
      ],
    },
    en: {
      name: "Smart Menu",
      brand: "Mesa Salina",
      tagline: "Coastal cooking and long lunches.",
      modules: [
        {
          label: "To start",
          heading: "Made for sharing",
          intro: "Sample menu · Illustrative prices in Colombian pesos.",
          entries: [
            { title: "Corn arepitas", description: "Coastal sour cream and pickled onions. Contains dairy.", detail: "$18,000" },
            { title: "Local fish tiradito", description: "Passion fruit, sweet pepper, and crisp plantain. Contains fish.", detail: "$36,000" },
          ],
        },
        {
          label: "Mains",
          heading: "From coast to table",
          intro: "Show ingredients and allergens alongside each dish.",
          entries: [
            { title: "Catch of the day", description: "Coconut rice and green mango salad. Contains fish.", detail: "$59,000" },
            { title: "Garden rice", description: "Roasted vegetables, fresh herbs, and cashews. Contains tree nuts.", detail: "$42,000" },
          ],
        },
        {
          label: "Drinks",
          heading: "Something refreshing",
          intro: "Give the bar menu a category of its own.",
          entries: [
            { title: "Tamarind soda", description: "Tamarind, lime, and mint.", detail: "$16,000" },
            { title: "Corozo breeze", description: "Corozo fruit, citrus, and rum.", detail: "$29,000" },
          ],
        },
        {
          label: "Reservations",
          heading: "Plan your next visit",
          intro: "Connect the table experience to reservations and events.",
          entries: [
            { title: "Book a table", description: "This module can open the restaurant’s reservations channel." },
            { title: "Private events", description: "Show the space, capacity, and where to enquire." },
          ],
        },
      ],
    },
  },
  store: {
    es: {
      name: "Smart Store",
      brand: "Forma Serena",
      tagline: "Diseño local para llevar contigo.",
      modules: [
        {
          label: "Catálogo",
          heading: "Lo que encontraste en tienda",
          intro: "Productos de muestra · Explora detalles y variantes.",
          entries: [
            { title: "Bolso Marea", description: "Bolso tejido de asa corta. Tonos arena y coral.", detail: "$165.000" },
            { title: "Aretes Orilla", description: "Par de acabado dorado con forma orgánica.", detail: "$89.000" },
          ],
        },
        {
          label: "Colecciones",
          heading: "Encuentra tu próxima pieza",
          intro: "Una pieza de vitrina puede abrir directamente una colección.",
          entries: [
            { title: "Días al sol", description: "Accesorios livianos para un día de paseo." },
            { title: "Texturas de origen", description: "Piezas que cuentan la historia de sus técnicas y creadores." },
          ],
        },
        {
          label: "Compra y envíos",
          heading: "Vuelve a comprar desde casa",
          intro: "El cliente puede retomar la conversación después del viaje.",
          entries: [
            { title: "Asesoría por WhatsApp", description: "Conecta el canal comercial para consultar disponibilidad o variantes." },
            { title: "Compra en línea", description: "Enlaza el e-commerce y muestra las condiciones de envío disponibles." },
          ],
        },
      ],
    },
    en: {
      name: "Smart Store",
      brand: "Forma Serena",
      tagline: "Local design to take with you.",
      modules: [
        {
          label: "Catalog",
          heading: "Find what you saw in store",
          intro: "Sample products · Explore details and options.",
          entries: [
            { title: "Marea bag", description: "Short-handle woven bag. Sand and coral colors.", detail: "$165,000" },
            { title: "Orilla earrings", description: "Organic-shaped pair with a gold-tone finish.", detail: "$89,000" },
          ],
        },
        {
          label: "Collections",
          heading: "Discover your next piece",
          intro: "A window display object can open a collection directly.",
          entries: [
            { title: "Days in the sun", description: "Lightweight accessories for a day out." },
            { title: "Textures of origin", description: "Pieces that tell the story of their techniques and makers." },
          ],
        },
        {
          label: "Shopping and shipping",
          heading: "Shop again from home",
          intro: "Give customers a way to reconnect after their trip.",
          entries: [
            { title: "WhatsApp assistance", description: "Connect your business channel for availability and product questions." },
            { title: "Shop online", description: "Link to your shop and share the available shipping options." },
          ],
        },
      ],
    },
  },
};
