/**
 * GOOGLE APPS SCRIPT FOR EDITKARO.IN FORMS
 * Supports:
 * 1. Upgraded Contact Form Submissions -> Saved to "Inquiries" Sheet
 * 2. Email Newsletter Subscriptions   -> Saved to "Subscribers" Sheet
 *
 * HOW TO DEPLOY:
 * 1. Open Google Sheets -> Extensions -> Apps Script
 * 2. Copy and paste this complete code into Code.gs
 * 3. Click 'Deploy' -> 'New Deployment'
 * 4. Select type: 'Web app'
 * 5. Set 'Execute as': 'Me'
 * 6. Set 'Who has access': 'Anyone'
 * 7. Click 'Deploy', authorize permissions, and copy the Web App URL!
 * 8. Paste your Web App URL into js/main.js in GOOGLE_SHEETS_SCRIPT_URL.
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    var action = data.action || 'contact';

    if (action === 'subscribe') {
      var sheet = ss.getSheetByName("Subscribers") || ss.insertSheet("Subscribers");
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Timestamp", "Email Address"]);
        sheet.getRange("1:1").setFontWeight("bold").setBackground("#00F0FF");
      }
      sheet.appendRow([new Date(), data.email]);
      return createJsonResponse({ status: "success", message: "Email subscribed successfully" });
    } else {
      var sheet = ss.getSheetByName("Inquiries") || ss.insertSheet("Inquiries");
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Timestamp", "Full Name", "Email Address", "Phone Number", "Service Required", "Project Brief"]);
        sheet.getRange("1:1").setFontWeight("bold").setBackground("#00F0FF");
      }
      sheet.appendRow([new Date(), data.name, data.email, data.phone || "N/A", data.service || "General", data.message]);
      return createJsonResponse({ status: "success", message: "Contact inquiry logged successfully" });
    }
  } catch (error) {
    return createJsonResponse({ status: "error", message: error.toString() });
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Editkaro.in Google Sheets Web App is Active!");
}

function createJsonResponse(responseObj) {
  return ContentService.createTextOutput(JSON.stringify(responseObj))
    .setMimeType(ContentService.MimeType.JSON);
}
