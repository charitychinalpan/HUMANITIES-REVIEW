// Google Apps Script: saves student scores to a Google Sheet and shows them to the teacher.
// Paste this whole file into Extensions > Apps Script of your Google Sheet.
const USER = 'charichin_26';
const PASS = 'PUT_YOUR_PASSCODE_HERE';   // type your own passcode here; it stays private in your script
const SHEET = 'Scores';
const SECTIONS = ['8A', '8B', '8C', '8D', '8E', '8F'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET);
  if (!s) { s = ss.insertSheet(SHEET); s.appendRow(['id', 'time', 'name', 'section', 'score', 'max']); }
  return s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return out_({ ok: true }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const s = sheet_();
    if (d.action === 'scores') {                       // teacher login + read
      if (d.u !== USER || d.p !== PASS) return out_({ ok: false });
      const v = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, 6).getValues() : [];
      return out_({ ok: true, rows: v.map(r => ({ id: r[0], at: r[1], name: r[2], section: r[3], score: r[4], max: r[5] })) });
    }
    // student saves a score
    if (!SECTIONS.includes(d.section)) return out_({ ok: false });
    const score = Number(d.score), max = Number(d.max);
    if (!(score >= 0 && score <= max && max === 45)) return out_({ ok: false });
    let name = String(d.name).trim().slice(0, 80);
    if (/^[=+\-@]/.test(name)) name = "'" + name;       // stop spreadsheet formulas
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const ids = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().flat() : [];
    if (!ids.includes(String(d.id))) s.appendRow([String(d.id), new Date().toISOString(), name, d.section, score, max]);
    lock.releaseLock();
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false });
  }
}
