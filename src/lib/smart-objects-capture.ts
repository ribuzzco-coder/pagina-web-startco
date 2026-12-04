import "server-only";

export function getSmartObjectsCaptureConfig() {
  const rawUrl = process.env.SMART_OBJECTS_SCRIPT_URL;
  const secret = process.env.SMART_OBJECTS_SCRIPT_SECRET;
  if (!rawUrl || !secret?.trim()) return null;

  try {
    const url = new URL(rawUrl);
    if (url.origin !== "https://script.google.com" ||
        !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) ||
        url.username || url.password || url.search || url.hash) {
      return null;
    }

    return { url, secret };
  } catch {
    return null;
  }
}

export function isSmartObjectsCaptureConfigured() {
  return getSmartObjectsCaptureConfig() !== null;
}
