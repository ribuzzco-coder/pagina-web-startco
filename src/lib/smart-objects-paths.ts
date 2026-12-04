export const smartObjectsPaths = ["/smart-objects", "/cartagena"];

export function isSmartObjectsPage(path: string) {
  return smartObjectsPaths.includes(path);
}
