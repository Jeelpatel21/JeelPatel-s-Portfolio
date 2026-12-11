/**
 * Google Apps Script Web App for "Jeel's Portfolio Sheet"
 * Spreadsheet ID: 1i_sbklOKSexJoKAhgE97xG5ofJe_rCbDS2W_gsqcMAw
 * Tab: Sheet1 | Columns: A = Name, B = Email, C = Message
 *
 * SETUP (30 seconds):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file and click Save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Set "Execute as": Me, and "Who has access": Anyone.
 * 5. Copy the Web app URL into .env.local as GOOGLE_SHEETS_WEBHOOK_URL.
 */
const SPREADSHEET_ID = "1i_sbklOKSexJoKAhgE97xG5ofJe_rCbDS2W_gsqcMAw";
const SHEET_NAME = "Sheet1";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim();
    const message = String(payload.message || "").trim();

    if (!name || !email || !message) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Missing required fields" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    // Appends strictly in your Sheet1 column order: Name | Email | Message
    sheet.appendRow([name, email, message]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, saved: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
