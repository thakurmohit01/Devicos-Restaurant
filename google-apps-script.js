/**
 * Google Apps Script — Table Reservation Webhook
 * Client: Devicos Restaurant & D Lounge Bar (5, Mall Road, Shimla)
 *
 * How to use:
 * 1. Open a new Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and click Save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Set "Execute as": Me, and "Who has access": Anyone.
 * 5. Copy the Web App /exec URL into your website's .env file as VITE_GOOGLE_SCRIPT_URL.
 */

var HEADERS = [
  'Timestamp',
  'Booking Ref',
  'Name',
  'Phone',
  'Email',
  'Date',
  'Time',
  'Guests',
  'Seating',
  'Occasion',
  'Special Requests',
  'Status',
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        success: false,
        error: 'Empty request payload.',
      });
    }

    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Automatically initialize the header row if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#181412');
      headerRange.setFontColor('#C9A45C');
      sheet.setFrozenRows(1);
    }

    var rowValues = [
      data.timestamp || new Date().toISOString(),
      data.bookingRef || '',
      data.name || '',
      data.phone || '',
      data.email || '',
      data.date || '',
      data.time || '',
      data.guests || '',
      data.seating || 'No Preference',
      data.occasion || 'Casual Dining',
      data.specialRequests || 'None',
      'Pending Confirmation',
    ];

    sheet.appendRow(rowValues);

    return createJsonResponse({
      success: true,
      bookingRef: data.bookingRef || '',
      status: 'Pending Confirmation',
      message: 'Reservation logged successfully.',
    });
  } catch (err) {
    return createJsonResponse({
      success: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return createJsonResponse({
    success: true,
    service: 'Devicos Restaurant & D Lounge Bar — Table Booking Webhook',
    status: 'Active',
  });
}

function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
