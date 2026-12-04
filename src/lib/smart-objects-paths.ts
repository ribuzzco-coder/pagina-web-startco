export const smartObjectsCampaignPaths = {
  "smart-objects": "/smart-objects",
  cartagena: "/experiencia-nfc",
} as const;

export const smartObjectsPaths: readonly string[] = Object.values(smartObjectsCampaignPaths);

export function isSmartObjectsPage(path: string) {
  return smartObjectsPaths.includes(path);
}
