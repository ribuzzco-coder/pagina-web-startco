import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as crypto from "node:crypto";
import vm from "node:vm";
import ts from "typescript";

function loadTypescript(path, globals) {
  const source = readFileSync(path, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const context = { exports: {}, URL, ...globals };
  vm.runInNewContext(outputText, context);
  return context.exports;
}

const lead = {
  id: "e3e2c81d-4c0b-4529-81de-c25c567a1cf9",
  source: "cartagena",
  archetype: "guest",
  establishment: "Hotel ficticio para pruebas",
  contactName: "Contacto comercial",
  contactRole: "Recepción",
  whatsapp: "+57 300 000 0000",
  instagram: "",
  website: "ejemplo.com",
  interests: ["Reservas directas", "Wi-Fi"],
  notes: "",
  consent: true,
  isDecisionMaker: false,
  decisionMakerName: "",
  decisionMakerRole: "Administración",
  decisionMakerChannel: "reservas@example.com",
  decisionMakerTime: "",
  noDecisionMakerDetails: false,
  companyFax: "",
};
const leadParser = loadTypescript("src/lib/smart-objects-lead.ts");

function request(body = lead, site = "same-origin") {
  return new Request("https://ribuzz.com/api/smart-objects/leads", {
    method: "POST",
    headers: { origin: "https://ribuzz.com", "sec-fetch-site": site, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function routeHandler(getSmartObjectsCaptureConfig, fetch, saveSmartObjectsLeadToSheets, saveSmartObjectsLeadToSupabase = async () => "unavailable") {
  return loadTypescript("src/app/api/smart-objects/leads/route.ts", {
    Response,
    AbortSignal,
    Buffer,
    fetch,
    require(path) {
      if (path === "@/lib/smart-objects-lead") return leadParser;
      if (path === "@/lib/smart-objects-supabase") return { saveSmartObjectsLeadToSupabase };
      if (path === "@/lib/smart-objects-sheets") return { saveSmartObjectsLeadToSheets };
      if (path === "@/lib/smart-objects-capture") return { getSmartObjectsCaptureConfig };
      if (path === "@/lib/api/response") return {
        apiOk: (data, init) => Response.json({ ok: true, data }, init),
        apiError: (status, code, message) => Response.json({ ok: false, error: { code, message } }, { status }),
      };
      throw new Error(`Unexpected dependency: ${path}`);
    },
  }).POST;
}

test("validates consent and contact fields and clears unneeded decision-maker data", () => {
  assert.equal(leadParser.parseSmartObjectsLead({ ...lead, consent: false }), null);
  assert.equal(leadParser.parseSmartObjectsLead({ ...lead, whatsapp: "invalid" }), null);
  assert.equal(leadParser.parseSmartObjectsLead({ ...lead, website: "javascript://example.com" }), null);
  assert.equal(leadParser.parseSmartObjectsLead(lead).decisionMakerChannel, lead.decisionMakerChannel);
  assert.equal(leadParser.parseSmartObjectsLead({ ...lead, isDecisionMaker: true }).decisionMakerChannel, "");
  assert.equal(leadParser.parseSmartObjectsLead({ ...lead, noDecisionMakerDetails: true }).decisionMakerRole, "");
});

test("rejects cross-site, honeypot and oversized submissions before contacting Apps Script", async () => {
  const disabled = () => { throw new Error("Should not contact Apps Script"); };
  const handler = routeHandler(disabled, disabled);
  assert.equal((await handler(request(lead, "cross-site"))).status, 403);
  assert.equal((await handler(request({ ...lead, companyFax: "1" }))).status, 400);
  assert.equal((await handler(request({ ...lead, notes: "x".repeat(17_000) }))).status, 413);
});

test("reports missing setup, unconfirmed storage and a matching receipt accurately", async () => {
  const endpoint = new URL("https://script.google.com/macros/s/test/exec");
  const missing = routeHandler(() => null);
  assert.equal((await missing(request())).status, 503);

  const config = () => ({ kind: "script", url: endpoint, secret: "fictitious-test" });
  const unconfirmed = routeHandler(config, async () => Response.json({ ok: true, id: "different" }));
  assert.equal((await unconfirmed(request())).status, 502);

  const confirmed = routeHandler(config, async (url, options) => {
    const payload = JSON.parse(options.body);
    assert.equal(url, endpoint);
    assert.equal(payload.secret, "fictitious-test");
    assert.equal(payload.lead.source, "cartagena");
    assert.equal(payload.lead.archetype, "guest");
    assert.equal(payload.lead.status, "Nuevo");
    assert.ok(Number.isFinite(Date.parse(payload.lead.createdAt)));
    assert.ok(!("companyFax" in payload.lead));
    return Response.json({ ok: true, id: payload.lead.id });
  });
  const response = await confirmed(request());
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true, data: { id: lead.id } });
});

test("routes Sheets credentials to direct storage and requires confirmation", async () => {
  const config = { kind: "sheets", spreadsheetId: "test-crm", email: "qa@example.com", privateKey: "test" };
  const disabled = () => { throw new Error("Unexpected Apps Script call"); };
  const unavailable = routeHandler(() => config, disabled, async () => false);
  assert.equal((await unavailable(request())).status, 502);

  const confirmed = routeHandler(() => config, disabled, async (actualConfig, storedLead) => {
    assert.equal(actualConfig, config);
    assert.equal(storedLead.id, lead.id);
    assert.equal(storedLead.source, "cartagena");
    assert.equal(storedLead.decisionMakerChannel, lead.decisionMakerChannel);
    return true;
  });
  assert.equal((await confirmed(request())).status, 201);
});

test("Sheets stores literal strings and confirms a duplicate after an atomic batch conflict", async () => {
  const config = { spreadsheetId: "test-crm", email: "qa@example.com", privateKey: "test" };
  const storedLead = {
    ...leadParser.parseSmartObjectsLead(lead),
    notes: "=1+1",
    createdAt: new Date().toISOString(),
    status: "Nuevo",
  };
  let marker;
  let batchCalls = 0;
  const { saveSmartObjectsLeadToSheets } = loadTypescript("src/lib/smart-objects-sheets.ts", {
    AbortSignal, Buffer, URLSearchParams,
    require(path) {
      if (path === "server-only") return {};
      if (path === "node:crypto") return { ...crypto, sign: () => Buffer.from("test-signature") };
      throw new Error(`Unexpected dependency: ${path}`);
    },
    async fetch(url, options) {
      if (url === "https://oauth2.googleapis.com/token") {
        return Response.json({ access_token: "test-token" });
      }
      assert.equal(options.headers.Authorization, "Bearer test-token");
      if (url.includes("?")) {
        return Response.json({ sheets: [{ properties: { sheetId: 42, title: "Leads web" } }] });
      }
      if (url.endsWith(":batchUpdate")) {
        const [markerRequest, appendRequest] = JSON.parse(options.body).requests;
        marker = markerRequest.createDeveloperMetadata.developerMetadata;
        const { sheetId, rows } = appendRequest.appendCells;
        assert.equal(marker.metadataValue, lead.id);
        assert.equal(sheetId, 42);
        assert.equal(rows[0].values.length, 22);
        assert.deepEqual(rows[0].values[12].userEnteredValue, { stringValue: "=1+1" });
        assert.deepEqual(rows[0].values[8].userEnteredValue, { stringValue: lead.whatsapp });
        batchCalls += 1;
        return Response.json({}, { status: batchCalls === 1 ? 200 : 400 });
      }
      assert.ok(url.endsWith(`/developerMetadata/${marker.metadataId}`));
      return Response.json(marker);
    },
  });
  assert.equal(await saveSmartObjectsLeadToSheets(config, storedLead), true);
  assert.equal(await saveSmartObjectsLeadToSheets(config, storedLead), true);
  assert.equal(batchCalls, 2);
});

test("prefers Supabase and never falls back after an unconfirmed write", async () => {
  const fallback = () => { throw new Error("Unexpected Sheets fallback"); };
  const confirmed = routeHandler(fallback, undefined, undefined, async (payload) => {
    assert.equal(payload.id, lead.id);
    assert.equal(payload.source, lead.source);
    return "saved";
  });
  assert.equal((await confirmed(request())).status, 201);
  const unconfirmed = routeHandler(fallback, undefined, undefined, async () => "unconfirmed");
  assert.equal((await unconfirmed(request())).status, 502);
});
