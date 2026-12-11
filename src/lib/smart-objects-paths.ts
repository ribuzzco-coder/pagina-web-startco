export const fairActivationPath = "/activaciones-ferias";

export const smartObjectsCampaignPaths = {
  "smart-objects": "/smart-objects",
  cartagena: "/experiencia-nfc",
} as const;

export const smartObjectsPaths: readonly string[] = Object.values(smartObjectsCampaignPaths);

export function hasStandaloneLandingLayout(path: string) {
  return (
    path === fairActivationPath ||
    smartObjectsPaths.includes(path) ||
    (path.startsWith("/eva/") && path.length > "/eva/".length)
  );
}
