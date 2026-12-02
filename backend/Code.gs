/**
 * 27-Day Sales & Business Development Challenge
 * Google Apps Script Backend
 *
 * SETUP: See README.md for full deployment instructions.
 */

const SHEET_NAME = 'Enrollments';
const recentSubmissions = {};
const RATE_LIMIT_MS = 60000;
const MAX_REASON_LENGTH = 2000;
const MAX_FIELD_LENGTH = 500;

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      message: '27-Day Sales Challenge Enrollment API is running',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    let data = {};

    if (e.postData && e.postData.type === 'application/json') {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    } else if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = parseUrlEncoded(e.postData.contents);
      }
    }

    const result = processEnrollment(data);

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    console.error('doPost error:', error);
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: 'Server error. Please try again later.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function processEnrollment(data) {
  const clean = {
    fullName: sanitize(data.fullName, MAX_FIELD_LENGTH),
    email: sanitize(data.email, MAX_FIELD_LENGTH).toLowerCase(),
    whatsapp: sanitize(data.whatsapp, 30),
    profession: sanitize(data.profession, 50),
    experience: sanitize(data.experience, 30),
    preference: sanitize(data.preference, 50),
    reason: sanitize(data.reason, MAX_REASON_LENGTH),
    linkedin: sanitize(data.linkedin, MAX_FIELD_LENGTH),
    fiverr: sanitize(data.fiverr, MAX_FIELD_LENGTH),
    upwork: sanitize(data.upwork, MAX_FIELD_LENGTH)
  };

  const validation = validateData(clean);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const now = Date.now();
  if (recentSubmissions[clean.email] && (now - recentSubmissions[clean.email]) < RATE_LIMIT_MS) {
    return { success: false, error: 'Please wait a moment before submitting again.' };
  }
  recentSubmissions[clean.email] = now;

  const sheet = getEnrollmentSheet();
  if (!sheet) {
    return { success: false, error: 'Unable to access enrollment database.' };
  }

  const existing = findEmailRow(sheet, clean.email);
  if (existing > 0) {
    updateRow(sheet, existing, clean);
    return {
      success: true,
      message: 'Your enrollment has been updated.',
      updated: true
    };
  }

  const timestamp = new Date();
  sheet.appendRow([
    timestamp,
    clean.fullName,
    clean.email,
    clean.whatsapp,
    clean.profession,
    clean.experience,
    clean.preference,
    clean.linkedin,
    clean.fiverr,
    clean.upwork,
    clean.reason
  ]);

  return {
    success: true,
    message: 'Enrollment received successfully.'
  };
}

function sanitize(value, maxLength) {
  if (value === null || value === undefined) return '';
  let str = String(value).trim();
  if (str.charAt(0) === '=' || str.charAt(0) === '+' || str.charAt(0) === '-' || str.charAt(0) === '@') {
    str = "'" + str;
  }
  if (maxLength && str.length > maxLength) {
    str = str.substring(0, maxLength);
  }
  return str;
}

function validateData(data) {
  if (!data.fullName || data.fullName.length < 2) {
    return { valid: false, error: 'Full name is required (minimum 2 characters).' };
  }

  if (!data.email || !isValidEmail(data.email)) {
    return { valid: false, error: 'A valid email address is required.' };
  }

  if (!data.whatsapp || data.whatsapp.replace(/\D/g, '').length < 10) {
    return { valid: false, error: 'A valid WhatsApp number is required.' };
  }

  const validProfessions = ['Student', 'Freelancer', 'Entrepreneur', 'Job Holder', 'Agency Owner', 'Other'];
  if (!data.profession || validProfessions.indexOf(data.profession) === -1) {
    return { valid: false, error: 'Please select a valid profession.' };
  }

  const validExperience = ['Beginner', 'Intermediate', 'Experienced'];
  if (!data.experience || validExperience.indexOf(data.experience) === -1) {
    return { valid: false, error: 'Please select a valid experience level.' };
  }

  const validPreference = ['Free Enrollment', 'Interested in Paid Upgrade'];
  if (!data.preference || validPreference.indexOf(data.preference) === -1) {
    return { valid: false, error: 'Please select a valid enrollment preference.' };
  }

  if (!data.reason || data.reason.length < 10) {
    return { valid: false, error: 'Please share why you want to join (minimum 10 characters).' };
  }

  return { valid: true };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getEnrollmentSheet() {
  let ss;
  try {
    ss = SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {
    ss = null;
  }

  if (!ss) {
    console.error('No spreadsheet available');
    return null;
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    createHeaders(sheet);
  }

  const firstRow = sheet.getRange(1, 1, 1, 11).getValues()[0];
  if (!firstRow[0] || firstRow[0] === '') {
    createHeaders(sheet);
  }

  return sheet;
}

function createHeaders(sheet) {
  const headers = [
    'Timestamp', 'Full Name', 'Email', 'WhatsApp', 'Profession',
    'Experience', 'Enrollment Preference', 'LinkedIn', 'Fiverr', 'Upwork', 'Reason'
  ];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
  for (let i = 1; i <= headers.length; i++) {
    sheet.autoResizeColumn(i);
  }
}

function findEmailRow(sheet, email) {
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][2]).toLowerCase() === email.toLowerCase()) {
      return i + 1;
    }
  }
  return -1;
}

function updateRow(sheet, rowNum, data) {
  const timestamp = new Date();
  sheet.getRange(rowNum, 1, 1, 11).setValues([[
    timestamp, data.fullName, data.email, data.whatsapp, data.profession,
    data.experience, data.preference, data.linkedin, data.fiverr, data.upwork, data.reason
  ]]);
}

function parseUrlEncoded(str) {
  const result = {};
  if (!str) return result;
  const pairs = str.split('&');
  for (let i = 0; i < pairs.length; i++) {
    const pair = pairs[i].split('=');
    const key = decodeURIComponent(pair[0] || '');
    const value = decodeURIComponent((pair[1] || '').replace(/\+/g, ' '));
    result[key] = value;
  }
  return result;
}

function setupSheet() {
  const sheet = getEnrollmentSheet();
  if (sheet) {
    Logger.log('Sheet ready: ' + sheet.getName());
  } else {
    Logger.log('Failed to create/access sheet');
  }
}
