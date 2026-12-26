const NOTIFY_EMAIL = ''; // Email notification chahiye to yahan apni email likhein

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const v = JSON.parse(e.postData.contents);
    const guest = String(v.guest || '').trim().slice(0, 90);
    const message = String(v.message || '').trim().slice(0, 800);
    if (!v.id || !guest || !['rsvp', 'blessing'].includes(v.type)) return reply(false);

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName('Replies') || book.insertSheet('Replies');
    if (sheet.getLastRow() === 0) sheet.appendRow(['Time', 'Type', 'Name', 'Attendance', 'Guests', 'Message', 'ID']);
    const id = String(v.id).slice(0, 40);
    if (sheet.createTextFinder(id).matchEntireCell(true).findNext()) return reply(true);

    const safe = s => /^[=+\-@]/.test(s) ? "'" + s : s; // formula injection se bachav
    const rsvp = v.type === 'rsvp';
    sheet.appendRow([new Date(), v.type, safe(guest), rsvp ? (v.attendance === 'yes' ? 'Yes' : 'No') : '',
      rsvp ? Math.max(0, Math.min(50, Number(v.count) || 0)) : '', safe(message), safe(id)]);

    if (NOTIFY_EMAIL) {
      try { MailApp.sendEmail(NOTIFY_EMAIL, 'Wedding ' + v.type + ': ' + guest, guest + '\n' + message); }
      catch (err) { console.error(err); }
    }
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(saved) {
  return ContentService.createTextOutput(JSON.stringify({saved: saved})).setMimeType(ContentService.MimeType.JSON);
}
