# 📊 Google Sheets Setup Guide — Provider Sign-Up

This guide connects the Provider Sign-Up form to a Google Sheet using **Google Apps Script** (FREE, no API keys needed).

---

## Step 1: Create a Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Click **"+ Blank"** to create a new spreadsheet
3. Name it **"CareSmile — Provider Sign-Ups"**
4. In **Row 1**, add these column headers:

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Timestamp | Name | Email | Phone | Location | Specialty | License |

---

## Step 2: Open Apps Script

1. In your Google Sheet, click **Extensions → Apps Script**
2. A new tab opens with the Apps Script editor
3. Delete any default code in the editor

---

## Step 3: Paste This Code

Copy and paste this ENTIRE code block into the Apps Script editor:

```javascript
// doPost handles POST requests from your website
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the JSON data from the form
    var data = JSON.parse(e.postData.contents);
    
    // Add a new row with the provider data
    sheet.appendRow([
      new Date(),                    // Timestamp
      data.name || '',               // Name
      data.email || '',              // Email
      data.phone || '',              // Phone
      data.location || '',           // Location
      data.specialty || '',          // Specialty
      data.license || ''             // License
    ]);
    
    // Return success
    return ContentService
      .createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({status: 'error', message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// doGet handles GET requests (optional - for testing)
function doGet(e) {
  return ContentService
    .createTextOutput('CareSmile Provider API is running!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

---

## Step 4: Deploy as Web App

1. Click the **Deploy** button (top right) → **New deployment**
2. Click the ⚙️ gear icon → Select **Web app**
3. Fill in:
   - **Description:** "CareSmile Provider Form API"
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone
4. Click **Deploy**
5. **Copy the Web App URL** — it looks like:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

---

## Step 5: Update Your Website

1. Open `app.js` in your project
2. Find this line:
   ```javascript
   const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
   ```
3. Replace with your actual URL:
   ```javascript
   const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbx.../exec';
   ```
4. Save and push to GitHub!

---

## Step 6: Test It! 🧪

1. Go to your live site
2. Fill out the Provider Sign-Up form
3. Submit it
4. Check your Google Sheet — a new row should appear!

---

## How It Works

```
User fills form → Website sends JSON to Apps Script URL
→ Apps Script adds row to Google Sheet → Data appears instantly!
```

**No server needed. No API keys. Completely free.** ♪

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Form submits but no data in sheet | Make sure the Web App URL is correct and ends with `/exec` |
| "Access denied" error | Re-deploy the Apps Script — sometimes access settings reset |
| Data appears but is empty | Check that the form field names match (name, email, phone, location) |
| Sheet not updating | Try reloading the sheet — sometimes there's a slight delay |

---

## Updating the Apps Script

If you need to modify the script later:

1. Go to your Google Sheet → **Extensions → Apps Script**
2. Make your changes
3. Click **Deploy → Manage deployments → Edit** (pencil icon)
4. Change **Version** to "New version"
5. Click **Deploy**

The same URL will now serve the updated script!
