import "server-only";

export function getSmartObjectsCaptureConfig() {
  const spreadsheetId = process.env.SMART_OBJECTS_SHEET_ID?.trim();
  const email = process.env.SMART_OBJECTS_GOOGLE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.SMART_OBJECTS_GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  if (spreadsheetId && /^[\w-]+$/.test(spreadsheetId) && email && privateKey) {
    return { kind: "sheets" as const, spreadsheetId, email, privateKey };
  }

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

    return { kind: "script" as const, url, secret };
  } catch {
    return null;
  }
}

export function isSmartObjectsCaptureConfigured() {
  return getSmartObjectsCaptureConfig() !== null;
}
