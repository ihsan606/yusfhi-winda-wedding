var RSVP_HEADERS = [
  "id",
  "createdAt",
  "name",
  "attendance",
  "wish",
  "publishConsent",
  "anonymous",
  "moderation",
  "approvedAt",
  "clientTokenHash",
];

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function normalizeText_(value) {
  return String(value || "").normalize("NFC").replace(/\r\n/g, "\n").trim();
}

function sanitizeCell_(value) {
  var text = String(value || "");
  var first = text.replace(/^[\u0000-\u001f\u007f-\u009f\s]+/, "").charAt(0);
  return ["=", "+", "-", "@"].indexOf(first) >= 0 ? "'" + text : text;
}

function countCodePoints_(value) {
  return Array.from(value).length;
}

function hash_(value) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, value);
  return bytes.map(function (byte) {
    var normalized = byte < 0 ? byte + 256 : byte;
    return ("0" + normalized.toString(16)).slice(-2);
  }).join("");
}

function sheet_() {
  var spreadsheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if (!spreadsheetId) throw new Error("SPREADSHEET_ID is not configured");
  var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  var sheet = spreadsheet.getSheetByName("RSVP") || spreadsheet.insertSheet("RSVP");
  if (sheet.getLastRow() === 0) sheet.appendRow(RSVP_HEADERS);
  return sheet;
}

function consumeRateLimit_(key) {
  var cache = CacheService.getScriptCache();
  var cacheKey = "rate:" + key;
  var attempts = Number(cache.get(cacheKey) || "0");
  if (attempts >= 3) return false;
  cache.put(cacheKey, String(attempts + 1), 600);
  return true;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(5000)) return json_({ ok: false, code: "UNAVAILABLE" });

    var params = e && e.parameter ? e.parameter : {};
    var allowed = [
      "name",
      "attendance",
      "wish",
      "publishConsent",
      "anonymous",
      "website",
      "clientToken",
    ];
    var unknown = Object.keys(params).some(function (key) {
      return allowed.indexOf(key) < 0;
    });
    if (unknown) return json_({ ok: false, code: "VALIDATION" });

    var submission = {
      name: normalizeText_(params.name),
      attendance: String(params.attendance || ""),
      wish: normalizeText_(params.wish),
      publishConsent: params.publishConsent === "true",
      anonymous: params.anonymous === "true",
      website: String(params.website || ""),
      clientToken: normalizeText_(params.clientToken),
    };
    var valid =
      countCodePoints_(submission.name) >= 2 &&
      countCodePoints_(submission.name) <= 80 &&
      ["hadir", "tidak_hadir", "ragu"].indexOf(submission.attendance) >= 0 &&
      countCodePoints_(submission.wish) >= 1 &&
      countCodePoints_(submission.wish) <= 500 &&
      submission.website === "" &&
      countCodePoints_(submission.clientToken) >= 8 &&
      countCodePoints_(submission.clientToken) <= 128;
    if (!valid) return json_({ ok: false, code: "VALIDATION" });

    var tokenHash = hash_(submission.name.toLowerCase() + ":" + submission.clientToken);
    if (!consumeRateLimit_(tokenHash)) return json_({ ok: false, code: "RATE_LIMIT" });

    var duplicateKey = "duplicate:" + hash_(submission.name.toLowerCase() + ":" + submission.wish);
    var cache = CacheService.getScriptCache();
    if (cache.get(duplicateKey)) return json_({ ok: false, code: "RATE_LIMIT" });
    cache.put(duplicateKey, "1", 300);

    sheet_().appendRow([
      Utilities.getUuid(),
      new Date().toISOString(),
      sanitizeCell_(submission.name),
      submission.attendance,
      sanitizeCell_(submission.wish),
      submission.publishConsent,
      submission.anonymous,
      "pending",
      "",
      tokenHash,
    ]);
    return json_({ ok: true });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, code: "UNAVAILABLE" });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function doGet(e) {
  try {
    if (!e || !e.parameter || e.parameter.action !== "wishes") {
      return json_({ ok: false, code: "VALIDATION" });
    }
    var values = sheet_().getDataRange().getValues();
    if (values.length < 2) return json_({ items: [], nextCursor: null });
    var headers = values[0];
    var rows = values.slice(1).map(function (valuesRow) {
      var row = {};
      headers.forEach(function (header, index) {
        row[header] = valuesRow[index];
      });
      return row;
    });
    var items = rows
      .filter(function (row) {
        return row.moderation === "approved" && row.publishConsent === true;
      })
      .sort(function (a, b) {
        return String(b.approvedAt).localeCompare(String(a.approvedAt)) ||
          String(b.id).localeCompare(String(a.id));
      })
      .slice(0, 10)
      .map(function (row) {
        return {
          id: String(row.id),
          displayName: row.anonymous === true ? "Anonim" : String(row.name),
          wish: String(row.wish),
        };
      });
    return json_({ items: items, nextCursor: null });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, code: "UNAVAILABLE" });
  }
}

function handleModerationEdit(e) {
  if (!e || !e.range || e.range.getSheet().getName() !== "RSVP") return;
  var header = e.range.getSheet().getRange(1, e.range.getColumn()).getValue();
  if (header !== "moderation" || e.value !== "approved") return;
  var approvedAtColumn = RSVP_HEADERS.indexOf("approvedAt") + 1;
  var approvedAt = e.range.getSheet().getRange(e.range.getRow(), approvedAtColumn);
  if (!approvedAt.getValue()) approvedAt.setValue(new Date().toISOString());
}

function installTriggers() {
  var spreadsheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if (!spreadsheetId) throw new Error("Set SPREADSHEET_ID first");
  ScriptApp.getProjectTriggers()
    .filter(function (trigger) {
      return trigger.getHandlerFunction() === "handleModerationEdit";
    })
    .forEach(function (trigger) {
      ScriptApp.deleteTrigger(trigger);
    });
  ScriptApp.newTrigger("handleModerationEdit")
    .forSpreadsheet(SpreadsheetApp.openById(spreadsheetId))
    .onEdit()
    .create();
}
