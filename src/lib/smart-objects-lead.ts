export const SMART_OBJECTS_ARCHETYPES = {
  guest: "Smart Guest",
  menu: "Smart Menu",
  store: "Smart Store",
} as const;

export type SmartObjectsArchetype = keyof typeof SMART_OBJECTS_ARCHETYPES;
export type SmartObjectsSource = "cartagena" | "smart-objects";

const fieldBounds = {
  establishment: 150,
  contactName: 100,
  contactRole: 100,
  whatsapp: 30,
  instagram: 180,
  website: 240,
  notes: 1000,
  decisionMakerName: 100,
  decisionMakerRole: 100,
  decisionMakerChannel: 240,
  decisionMakerTime: 100,
} as const;

export const LEAD_BOUNDS = { ...fieldBounds, interest: 100, interests: 20 } as const;

export type SmartObjectsLead = {
  id: string;
  source: SmartObjectsSource;
  archetype: SmartObjectsArchetype;
  establishment: string;
  contactName: string;
  contactRole: string;
  whatsapp: string;
  instagram: string;
  website: string;
  interests: string[];
  notes: string;
  consent: true;
  isDecisionMaker: boolean;
  decisionMakerName: string;
  decisionMakerRole: string;
  decisionMakerChannel: string;
  decisionMakerTime: string;
  noDecisionMakerDetails: boolean;
};

export const isCommercialPhone = (value: string) => {
  const digitCount = value.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(value) && digitCount >= 7 && digitCount <= 15;
};

export const isCommercialWebsite = (value: string) => {
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".") &&
      !url.username && !url.password;
  } catch {
    return false;
  }
};

export function parseSmartObjectsLead(input: Record<string, unknown>): SmartObjectsLead | null {
  const { id, source, archetype, consent, isDecisionMaker, noDecisionMakerDetails } = input;
  if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
      (source !== "cartagena" && source !== "smart-objects") ||
      (archetype !== "guest" && archetype !== "menu" && archetype !== "store") ||
      consent !== true || typeof isDecisionMaker !== "boolean" ||
      typeof noDecisionMakerDetails !== "boolean") {
    return null;
  }

  const fields = {} as Record<keyof typeof fieldBounds, string>;
  for (const field of Object.keys(fieldBounds) as (keyof typeof fieldBounds)[]) {
    const raw = input[field];
    if (typeof raw !== "string" || raw.length > fieldBounds[field]) return null;
    fields[field] = raw.trim();
  }

  if (!fields.establishment || !fields.contactName || !fields.contactRole ||
      !isCommercialPhone(fields.whatsapp) ||
      (fields.website && !isCommercialWebsite(fields.website))) {
    return null;
  }

  const interests: unknown = input.interests;
  if (!Array.isArray(interests) || interests.length > LEAD_BOUNDS.interests ||
      interests.some((value) => typeof value !== "string" || !value.trim() || value.length > LEAD_BOUNDS.interest)) {
    return null;
  }

  if (isDecisionMaker || noDecisionMakerDetails) {
    fields.decisionMakerName = "";
    fields.decisionMakerRole = "";
    fields.decisionMakerChannel = "";
    fields.decisionMakerTime = "";
  }

  return {
    ...fields,
    id,
    source,
    archetype,
    interests: [...new Set<string>(interests.map((value: string) => value.trim()))],
    consent,
    isDecisionMaker,
    noDecisionMakerDetails: !isDecisionMaker && noDecisionMakerDetails,
  };
}
