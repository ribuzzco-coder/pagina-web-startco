const SPREADSHEET_ID = "1m_qaB5qF6h0iYXBjmFNyJGxGsLeKoRRkeeylEF_Xv7k";
const SHEET_NAME = "Registros";
const LAMACHAMEX_SHEET_NAME = "LaMachaMex";

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function safeCell(value) {
  const text = String(value == null ? "" : value);
  return /^\s*[=+@-]/.test(text) ? "'" + text : text;
}

function doPost(e) {
  const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

  if (data.brand === "lamachamex") {
    if (data.consent !== true || !data.name || !data.email || !data.phone || !data.preference) {
      return jsonResponse({ ok: false, error: "Registro no permitido" });
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(LAMACHAMEX_SHEET_NAME);
      if (!sheet) throw new Error("No existe la hoja " + LAMACHAMEX_SHEET_NAME);
      sheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.name,
        data.email,
        data.phone,
        data.preference,
        data.samplePrize || "",
        "Sí",
        data.consentAt || data.submittedAt || new Date().toISOString(),
        data.consentVersion || "lamachamex-muestra-propuesta-v1",
        data.sourcePath || "/eva/lamachamex",
        "",
      ].map(safeCell));
      return jsonResponse({ ok: true });
    } finally {
      lock.releaseLock();
    }
  }

  if (data.brand !== "biondaymora" || data.consent !== true || !data.phone) {
    return jsonResponse({ ok: false, error: "Registro no permitido" });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("No existe la hoja " + SHEET_NAME);
    if (!sheet.getRange(1, 11).getValue()) {
      sheet.getRange(1, 11, 1, 6).setValues([[
        "Autorización WhatsApp", "Fecha autorización WhatsApp",
        "Versión consentimiento", "Fecha consentimiento", "Origen", "Talla de calzado",
      ]]);
    }
    if (!sheet.getRange(1, 16).getValue()) sheet.getRange(1, 16).setValue("Talla de calzado");
    const rows = sheet.getLastRow();
    const phone = String(data.phone).replace(/\D/g, "");
    const existing = rows > 1 && sheet.getRange(2, 3, rows - 1, 11).getValues()
      .find(row => String(row[0]).replace(/\D/g, "") === phone && row[10] === data.consentVersion);
    if (existing) {
      return jsonResponse({ ok: true, duplicate: true, prize: existing[4], validationCode: existing[5] });
    }
    sheet.appendRow([
      data.name, data.email, data.phone, data.birthday, "Bionda y Mora",
      data.productInterest, data.prize, data.validationCode,
      data.purchaseStatus === "purchased" ? "Ya compró" : "Persona interesada",
      data.submittedAt,
      data.whatsappConsent === true ? "Sí" : "No",
      data.whatsappConsentAt || "",
      data.consentVersion || "",
      data.consentAt || "",
      data.sourcePath || "",
      data.shoeSize || "",
    ].map(safeCell));
    return jsonResponse({ ok: true });
  } finally { lock.releaseLock(); }
}
