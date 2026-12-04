const LEAD_SHEET = 'Leads web';
const LEAD_HEADERS = [
  'ID', 'Fecha y hora (UTC)', 'Origen', 'Arquetipo', 'Estado',
  'Establecimiento', 'Persona contactada', 'Cargo', 'WhatsApp',
  'Instagram', 'Página web', 'Intereses', 'Observaciones',
  'Consentimiento', '¿Es decisor?', 'Nombre del decisor', 'Cargo del decisor',
  'Canal comercial autorizado', 'Mejor momento de contacto',
  '¿Datos del decisor no disponibles?', 'Próxima acción', 'Fecha de seguimiento'
];

function doPost(e) {
  let body;
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > 15000) return json_({ ok: false, error: 'invalid_request' });
    body = JSON.parse(raw);
  } catch (error) {
    return json_({ ok: false, error: 'invalid_request' });
  }

  const properties = PropertiesService.getScriptProperties();
  const secret = properties.getProperty('SMART_OBJECTS_SCRIPT_SECRET');
  if (!secret || !body || !matchesSecret_(body.secret, secret)) {
    return json_({ ok: false, error: 'unauthorized' });
  }

  const lead = body.lead;
  if (!validLead_(lead)) return json_({ ok: false, error: 'invalid_lead' });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const id = properties.getProperty('SMART_OBJECTS_SHEET_ID');
    const sheet = id && SpreadsheetApp.openById(id).getSheetByName(LEAD_SHEET);
    if (!sheet) return json_({ ok: false, error: 'crm_unavailable' });

    const headers = sheet.getRange(1, 1, 1, LEAD_HEADERS.length).getDisplayValues()[0];
    if (headers.some((header, index) => header !== LEAD_HEADERS[index])) {
      return json_({ ok: false, error: 'invalid_headers' });
    }

    const rowCount = sheet.getLastRow();
    const prior = rowCount > 1 && sheet
      .getRange(2, 1, rowCount - 1, 1)
      .createTextFinder(lead.id)
      .matchEntireCell(true)
      .findNext();

    if (!prior) {
      sheet.appendRow([
        lead.id, safeCell_(lead.createdAt), lead.source, lead.archetype, 'Nuevo',
        safeCell_(lead.establishment), safeCell_(lead.contactName), safeCell_(lead.contactRole),
        safeCell_(lead.whatsapp, true), safeCell_(lead.instagram), safeCell_(lead.website),
        safeCell_(lead.interests.join(', ')), safeCell_(lead.notes), 'Sí',
        lead.isDecisionMaker ? 'Sí' : 'No',
        safeCell_(lead.isDecisionMaker ? lead.contactName : lead.decisionMakerName),
        safeCell_(lead.isDecisionMaker ? lead.contactRole : lead.decisionMakerRole),
        safeCell_(lead.isDecisionMaker ? lead.whatsapp : lead.decisionMakerChannel, true),
        safeCell_(lead.decisionMakerTime), lead.noDecisionMakerDetails ? 'Sí' : 'No',
        '', ''
      ]);
      SpreadsheetApp.flush();
    }
    return json_({ ok: true, id: lead.id });
  } catch (error) {
    // Keep submitted data and configuration out of execution logs.
    return json_({ ok: false, error: 'storage_failed' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function validLead_(lead) {
  return !!lead &&
    typeof lead.id === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(lead.id) &&
    typeof lead.createdAt === 'string' && Number.isFinite(Date.parse(lead.createdAt)) &&
    ['cartagena', 'smart-objects'].includes(lead.source) &&
    ['guest', 'menu', 'store'].includes(lead.archetype) &&
    ['establishment', 'contactName', 'contactRole', 'whatsapp'].every(
      (key) => typeof lead[key] === 'string' && lead[key].trim() && lead[key].length <= 200
    ) &&
    Array.isArray(lead.interests) && lead.interests.length <= 25 &&
    lead.interests.every((interest) => typeof interest === 'string' && interest.length <= 200) &&
    lead.consent === true && typeof lead.isDecisionMaker === 'boolean';
}

function matchesSecret_(provided, expected) {
  if (typeof provided !== 'string' || provided.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= provided.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}

function safeCell_(value, forceText) {
  if (typeof value !== 'string' || !value) return '';
  const prefix = forceText || /^[\s\u200b-\u200f\ufeff]*[=+\-@]|^[\r\n\t]/.test(value);
  return prefix ? "'" + value : value;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
