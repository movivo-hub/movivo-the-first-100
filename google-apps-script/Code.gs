const SPREADSHEET_ID = "1Frv9ERRniQdt354OkYVEuD4ByeWYPiB-jryHeIet0qE";
const SHEET_ID = 0;
const RESPONSE_SOURCE = "movivo-first-100";
const CONSENT_VERSION = "first100-contact-v1";
const HEADERS = [
  "Data e hora",
  "Nome completo",
  "Idade",
  "WhatsApp",
  "WhatsApp normalizado",
  "Consentimento",
  "Versão do consentimento",
  "Origem",
  "Mídia",
  "Campanha",
  "Conteúdo",
  "Referência",
  "Status",
];
const VALID_AREA_CODES = new Set(
  "11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99".split(
    " ",
  ),
);

function doPost(event) {
  const requestId = clean(
    event && event.parameter ? event.parameter.request_id : "",
    100,
  );
  try {
    const result = saveRegistration(event ? event.parameter : {});
    return respond({
      source: RESPONSE_SOURCE,
      requestId,
      ok: true,
      duplicate: result.duplicate,
    });
  } catch (error) {
    console.error(error);
    return respond({
      source: RESPONSE_SOURCE,
      requestId,
      ok: false,
      message:
        error && error.publicMessage
          ? error.publicMessage
          : "Não conseguimos registrar agora. Tente novamente em alguns segundos.",
    });
  }
}

function saveRegistration(params) {
  if (clean(params.company, 200)) {
    throw publicError("Não conseguimos registrar agora. Tente novamente.");
  }

  const fullName = clean(params.full_name, 120).replace(/\s+/g, " ");
  if (
    fullName.length < 4 ||
    !/^[\p{L}\p{M}][\p{L}\p{M}'’.-]*(?:\s+[\p{L}\p{M}][\p{L}\p{M}'’.-]*)+$/u.test(
      fullName,
    )
  ) {
    throw publicError("Informe seu nome completo.");
  }

  const ageText = clean(params.age, 3);
  const age = Number(ageText);
  if (!/^\d{1,3}$/.test(ageText) || !Number.isInteger(age) || age < 18 || age > 120) {
    throw publicError("Confira a idade informada.");
  }

  const phone = clean(params.phone, 30);
  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) {
    throw publicError("Informe um WhatsApp válido com DDD.");
  }
  if (!["true", "on"].includes(String(params.consent).toLowerCase())) {
    throw publicError("Confirme seu consentimento para continuar.");
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw publicError("O cadastro está ocupado. Tente novamente em alguns segundos.");
  }
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetById(SHEET_ID);
    if (!sheet) throw new Error("A aba de cadastros não foi encontrada.");
    ensureHeaders(sheet);

    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const duplicate = sheet
        .getRange(2, 5, lastRow - 1, 1)
        .createTextFinder(normalizedPhone)
        .matchEntireCell(true)
        .findNext();
      if (duplicate) return { duplicate: true };
    }

    sheet.appendRow([
      new Date(),
      safeCell(fullName),
      age,
      safeCell(phone),
      safeCell(normalizedPhone),
      "Sim",
      clean(params.consent_version, 100) || CONSENT_VERSION,
      safeCell(clean(params.utm_source, 300)),
      safeCell(clean(params.utm_medium, 300)),
      safeCell(clean(params.utm_campaign, 300)),
      safeCell(clean(params.utm_content, 300)),
      safeCell(clean(params.referrer, 500)),
      "RECEBIDO",
    ]);
    return { duplicate: false };
  } finally {
    lock.releaseLock();
  }
}

function ensureHeaders(sheet) {
  const current = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
  const blank = current.every((value) => !value);
  if (blank) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    return;
  }
  if (current.join("|") !== HEADERS.join("|")) {
    throw new Error("Os cabeçalhos da planilha não correspondem ao cadastro MOVIVO.");
  }
}

function normalizePhone(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 13 && digits.startsWith("55")) digits = digits.slice(2);
  if (!/^\d{2}9\d{8}$/.test(digits)) return "";
  if (!VALID_AREA_CODES.has(digits.slice(0, 2))) return "";
  if (/^(\d)\1{8}$/.test(digits.slice(2))) return "";
  return `+55${digits}`;
}

function clean(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function safeCell(value) {
  const text = String(value || "");
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}

function publicError(message) {
  const error = new Error(message);
  error.publicMessage = message;
  return error;
}

function respond(payload) {
  const json = JSON.stringify(payload).replace(/</g, "\\u003c");
  return HtmlService.createHtmlOutput(
    `<!doctype html><meta charset="utf-8"><script>window.top.postMessage(${json}, "*");</script>`,
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
