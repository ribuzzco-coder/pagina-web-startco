import "server-only";

import { createHash, sign } from "node:crypto";
import type { getSmartObjectsCaptureConfig } from "./smart-objects-capture";
import type { SmartObjectsLead } from "./smart-objects-lead";

type SheetsConfig = Extract<ReturnType<typeof getSmartObjectsCaptureConfig>, { kind: "sheets" }>;
type StoredLead = SmartObjectsLead & { createdAt: string; status: "Nuevo" };

const tokenUrl = "https://oauth2.googleapis.com/token";
const markerKey = "ribuzz-smart-objects-lead";
const tabName = "Leads web";

async function accessToken(config: SheetsConfig, signal: AbortSignal) {
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const assertion = [
    encode({ alg: "RS256", typ: "JWT" }),
    encode({
      iss: config.email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: tokenUrl,
      iat: now,
      exp: now + 300,
    }),
  ].join(".");
  const signature = sign("RSA-SHA256", Buffer.from(assertion), config.privateKey).toString("base64url");
  const response = await fetch(tokenUrl, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${assertion}.${signature}`,
    }),
    cache: "no-store",
    signal,
  });
  const body = response.ok ? await response.json() : null;
  if (typeof body?.access_token !== "string" || !body.access_token) throw new Error("Sheets authentication failed");
  return body.access_token;
}

export async function saveSmartObjectsLeadToSheets(config: SheetsConfig, lead: StoredLead) {
  const signal = AbortSignal.timeout(15_000);
  const token = await accessToken(config, signal);
  const base = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}`;
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const options = { headers, signal, cache: "no-store" as const };
  const query = new URLSearchParams({ ranges: tabName, fields: "sheets(properties(sheetId,title))" });
  const workbook = await fetch(`${base}?${query}`, options);
  const data = workbook.ok ? await workbook.json() : null;
  const sheet = data?.sheets?.[0]?.properties;
  if (sheet?.title !== tabName || !Number.isInteger(sheet.sheetId)) return false;

  const values = [
    lead.id, lead.createdAt, lead.source, lead.archetype, lead.status,
    lead.establishment, lead.contactName, lead.contactRole, lead.whatsapp,
    lead.instagram, lead.website, lead.interests.join(", "), lead.notes, "Sí",
    lead.isDecisionMaker ? "Sí" : "No",
    lead.isDecisionMaker ? lead.contactName : lead.decisionMakerName,
    lead.isDecisionMaker ? lead.contactRole : lead.decisionMakerRole,
    lead.isDecisionMaker ? lead.whatsapp : lead.decisionMakerChannel,
    lead.decisionMakerTime, lead.noDecisionMakerDetails ? "Sí" : "No", "", "",
  ].map((stringValue) => ({ userEnteredValue: { stringValue } }));

  // Sheets applies the marker and the row in one atomic batch. The marker's
  // unique numeric ID prevents concurrent retries from appending twice.
  const hash = createHash("sha256").update(lead.id).digest();
  for (const offset of [0, 4, 8]) {
    const metadataId = 1 + hash.readUInt32BE(offset) % 2_147_483_647;
    const result = await fetch(`${base}:batchUpdate`, {
      ...options,
      method: "POST",
      body: JSON.stringify({
        requests: [
          { createDeveloperMetadata: { developerMetadata: {
            metadataId, metadataKey: markerKey, metadataValue: lead.id,
            location: { sheetId: sheet.sheetId }, visibility: "DOCUMENT",
          } } },
          { appendCells: { sheetId: sheet.sheetId, rows: [{ values }], fields: "userEnteredValue" } },
        ],
      }),
    });
    if (result.ok) return true;

    const previous = await fetch(`${base}/developerMetadata/${metadataId}`, options);
    if (!previous.ok) return false;
    const marker = await previous.json();
    if (marker.metadataKey === markerKey && marker.metadataValue === lead.id &&
        marker.location?.sheetId === sheet.sheetId) return true;
    // A different marker at this ID is a hash collision. Try the next ID.
  }

  return false;
}
