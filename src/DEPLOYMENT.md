# 🚀 InsightAIP Landing Page - Deployment Guide

## 📋 Google Apps Script Setup

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "InsightAIP Waitlist" (or any name you prefer)

### Step 2: Deploy Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Paste this code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add headers if first row is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Issue', 'Institute', 'Domain', 'Expectations']);
    }
    
    // Add the data row
    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.issue || '',
      data.institute || '',
      data.domain || '',
      data.expectations || ''
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (disk icon)
5. Click **Deploy** → **New deployment**
6. Click the gear icon ⚙️ → Select **Web app**
7. Configure:
   - **Description**: InsightAIP Waitlist Form
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
8. Click **Deploy**
9. **Copy the deployment URL** (looks like: `https://script.google.com/macros/s/AKfycby.../exec`)
10. Click **Done**

### Step 3: Update Environment Variable
Update the `.env` file with your new deployment URL:

```env
VITE_GOOGLE_SCRIPT_URL=YOUR_NEW_DEPLOYMENT_URL_HERE
```

---

## 🌐 Vercel Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. Go to [Vercel](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **Add New** → **Project**
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
6. Add Environment Variable:
   - Key: `VITE_GOOGLE_SCRIPT_URL`
   - Value: Your Google Apps Script deployment URL
7. Click **Deploy**
8. Wait 2-3 minutes for deployment ✅

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# When prompted, add environment variable:
# VITE_GOOGLE_SCRIPT_URL = your_deployment_url
```

---

## 📊 Data Collection Flow

### How It Works:
1. **Page 1 (Hero)**: User enters Name + Email → Saved to localStorage
2. **Page 2 (Problem)**: User enters Issue/Problem → Saved to localStorage
3. **Page 6 (Tell Us More)**: User enters Institute + Domain + Expectations → **All data submitted to Google Sheets**

### Google Sheets Columns:
| Column | Source | Example |
|--------|--------|---------|
| Timestamp | Auto | 2024-01-15 14:30:00 |
| Name | Page 1 | John Doe |
| Email | Page 1 | john@example.com |
| Issue | Page 2 | AI tools don't track my progress |
| Institute | Page 6 | MIT |
| Domain | Page 6 | Computer Science |
| Expectations | Page 6 | Personalized learning paths |

---

## 🔧 Troubleshooting

### Forms not submitting to Google Sheets?
1. Check if the Apps Script deployment URL is correct
2. Ensure "Who has access" is set to **Anyone**
3. Check browser console for errors (F12)
4. Verify the script is deployed as **Web app**, not as **Add-on**

### Vercel build failing?
1. Check that all dependencies are in `package.json`
2. Ensure `VITE_GOOGLE_SCRIPT_URL` is set in Vercel environment variables
3. Check build logs in Vercel dashboard

### Data not appearing in Google Sheets?
1. Hard refresh the Google Sheet (Ctrl+Shift+R)
2. Check the Apps Script execution logs (View → Logs)
3. Test the script with a simple HTTP POST using Postman

---

## ✅ Post-Deployment Checklist

- [ ] Google Apps Script deployed and URL copied
- [ ] `.env` file updated with deployment URL
- [ ] Vercel environment variable added
- [ ] Test all 3 forms (Hero, Problem, Tell Us More)
- [ ] Verify data appears in Google Sheets
- [ ] Check mobile responsiveness
- [ ] Test horizontal scroll navigation
- [ ] Verify all animations work
- [ ] Check console for errors

---

## 🎯 Custom Domain (Optional)

### Add Custom Domain in Vercel:
1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Domains**
3. Add your domain (e.g., `insightaip.com`)
4. Update DNS records as instructed by Vercel
5. Wait for DNS propagation (5-30 minutes)

---

## 📞 Support

If you face any issues:
1. Check the browser console (F12)
2. Check Vercel build logs
3. Check Google Apps Script execution logs
4. Verify all environment variables are set correctly

---

**🎉 Your InsightAIP landing page is now live!**
