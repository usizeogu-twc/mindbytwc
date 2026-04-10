/**
 * MindByTWC — Google Apps Script Backend
 *
 * Handles:
 *  POST  →  Write a new submission to the correct sheet
 *  GET   →  Return all rows from Clients or Network Members sheet
 *
 * Sheet names:
 *   "Clients"         — all client enquiries (mentor, anchor, productivity, diagnosis)
 *   "Network Members" — anchor network provider applications
 *
 * Setup:
 *  1. Open a new Google Sheet
 *  2. Extensions → Apps Script → paste this code → Save
 *  3. Deploy → New Deployment → Web App
 *     - Execute as: Me
 *     - Who has access: Anyone
 *  4. Copy the Web App URL → paste into Vercel as GOOGLE_SCRIPT_URL_MIND
 */

var SECRET_TOKEN = 'UsiTwcMind2026'
var CLIENTS_SHEET = 'Clients'
var MEMBERS_SHEET = 'Network Members'

/* ── POST: write a new row ─────────────────────────────────────── */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents)
    var ss = SpreadsheetApp.getActiveSpreadsheet()

    // Decide which sheet to write to
    var isProvider = data.type === 'network-member'
    var sheetName = isProvider ? MEMBERS_SHEET : CLIENTS_SHEET

    var sheet = ss.getSheetByName(sheetName)
    if (!sheet) {
      sheet = ss.insertSheet(sheetName)
    }

    if (isProvider) {
      appendMember(sheet, data)
    } else {
      appendClient(sheet, data)
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON)

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

/* ── GET: read rows ────────────────────────────────────────────── */
function doGet(e) {
  try {
    var token = e.parameter.token
    if (token !== SECRET_TOKEN) {
      return ContentService
        .createTextOutput(JSON.stringify({ error: 'Unauthorised' }))
        .setMimeType(ContentService.MimeType.JSON)
    }

    var type = e.parameter.type
    var sheetName = type === 'members' ? MEMBERS_SHEET : CLIENTS_SHEET

    var ss = SpreadsheetApp.getActiveSpreadsheet()
    var sheet = ss.getSheetByName(sheetName)

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON)
    }

    var rows = sheet.getDataRange().getValues()
    if (rows.length < 2) {
      return ContentService
        .createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON)
    }

    var headers = rows[0]
    var result = rows.slice(1).map(function(row) {
      var obj = {}
      headers.forEach(function(h, i) { obj[h] = row[i] })
      return obj
    })

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON)

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

/* ── Append a client row ───────────────────────────────────────── */
function appendClient(sheet, d) {
  var headers = [
    'Submitted At', 'Service', 'Type',
    'First Name', 'Last Name', 'Email', 'Phone',
    'What Brings You', 'Needs', 'Current Challenge',
    'Service Type', 'Group Size', 'Readiness',
    'Business Name', 'Business Type', 'Package Interest',
    'Weighs On You', 'Describes', 'Support Type',
    'Diagnosis Primary', 'Diagnosis Secondary',
    'Additional Info'
  ]
  ensureHeaders(sheet, headers)

  sheet.appendRow([
    d.submittedAt || new Date().toISOString(),
    d.service || '',
    d.type || 'client',
    d.firstName || '',
    d.lastName || '',
    d.email || '',
    d.phone || '',
    d.whatBringsYou || '',
    d.needs || '',
    d.currentChallenge || '',
    d.serviceType || '',
    d.groupSize || '',
    d.readiness || '',
    d.businessName || '',
    d.businessType || '',
    d.packageInterest || '',
    Array.isArray(d.weighsOnYou) ? d.weighsOnYou.join(', ') : (d.weighsOnYou || ''),
    Array.isArray(d.describes) ? d.describes.join(', ') : (d.describes || ''),
    d.supportType || '',
    (d.diagnosis && d.diagnosis.primary) ? d.diagnosis.primary : '',
    (d.diagnosis && d.diagnosis.secondary) ? d.diagnosis.secondary : '',
    d.additionalInfo || ''
  ])
}

/* ── Append a network member row ───────────────────────────────── */
function appendMember(sheet, d) {
  var headers = [
    'Submitted At', 'Service', 'Type',
    'First Name', 'Last Name', 'Email', 'Phone',
    'Organisation', 'Role', 'Specialisms',
    'Cultural Competency', 'Service Delivery', 'Location',
    'Website', 'Bio', 'Additional Info'
  ]
  ensureHeaders(sheet, headers)

  sheet.appendRow([
    d.submittedAt || new Date().toISOString(),
    d.service || 'Anchor Network',
    d.type || 'network-member',
    d.firstName || '',
    d.lastName || '',
    d.email || '',
    d.phone || '',
    d.organisation || '',
    d.role || '',
    d.specialisms || '',
    d.culturalCompetency || '',
    d.serviceType || '',
    d.location || '',
    d.website || '',
    d.bio || '',
    d.additionalInfo || ''
  ])
}

/* ── Helper: add header row if sheet is empty ──────────────────── */
function ensureHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers)
    // Bold the header row
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold')
  }
}
