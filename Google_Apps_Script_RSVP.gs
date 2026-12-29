/** Keroles & Mera RSVP receiver. Paste into Extensions > Apps Script in a Google Sheet. */
const SHEET_NAME = "Wedding RSVPs";
function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) { sheet = ss.insertSheet(SHEET_NAME); sheet.appendRow(["Timestamp", "Guest name", "Attendance", "Guest count", "Message"]); sheet.setFrozenRows(1); }
  sheet.appendRow([new Date(), data.guestName || "", data.attendance || "", data.guestCount || "1", data.guestMessage || ""]);
  return ContentService.createTextOutput(JSON.stringify({status:"success"})).setMimeType(ContentService.MimeType.JSON);
}
