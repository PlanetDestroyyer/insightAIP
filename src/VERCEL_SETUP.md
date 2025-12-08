# 🚀 Vercel Deployment - Complete Setup

## ✅ Pre-Deployment Checklist

Your app is now **production-ready** with:
- ✅ Progressive form data collection
- ✅ LocalStorage management utilities
- ✅ Environment variable configuration
- ✅ Google Sheets integration
- ✅ Proper error handling
- ✅ Clean architecture

---

## 📝 Step 1: Update Google Apps Script

### Copy This Code:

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

### Deploy Steps:
1. Open your Google Sheet
2. **Extensions** → **Apps Script**
3. Paste the code above
4. Click **Deploy** → **New deployment**
5. Type: **Web app**
6. Settings:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Click **Deploy**
8. **COPY THE URL** (save it!)

---

## 🌐 Step 2: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Production-ready InsightAIP landing page"

# Add remote (replace with your repo)
git remote add origin https://github.com/YOUR_USERNAME/insightaip.git

# Push
git push -u origin main
```

---

## 🎯 Step 3: Deploy on Vercel

### Option A: Via Dashboard (Easier)

1. Go to https://vercel.com
2. Click **Add New** → **Project**
3. **Import** your GitHub repository
4. Framework will auto-detect as **Vite**
5. **Add Environment Variable**:
   ```
   Name: VITE_GOOGLE_SCRIPT_URL
   Value: [paste your Google Apps Script URL here]
   ```
6. Click **Deploy**
7. Wait 2-3 minutes ✨
8. Done! Your site is live 🎉

### Option B: Via CLI (Advanced)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts and add environment variable when asked:
# VITE_GOOGLE_SCRIPT_URL = your_deployment_url
```

---

## 🔧 Step 4: Configure Environment Variable

If you didn't add it during deployment:

1. Go to **Vercel Dashboard**
2. Select your project
3. Click **Settings** → **Environment Variables**
4. Add:
   - **Key**: `VITE_GOOGLE_SCRIPT_URL`
   - **Value**: Your Google Apps Script URL
   - **Environment**: Production (select)
5. Click **Save**
6. **Redeploy** your app (Deployments → ⋯ → Redeploy)

---

## 🧪 Step 5: Test Everything

### Test Checklist:
- [ ] Visit your deployed URL
- [ ] Page 1: Fill name + email → Submit
- [ ] Check browser console → Should see "Saved to localStorage"
- [ ] Page 2: Fill issue/problem → Submit
- [ ] Page 6: Fill institute + domain + expectations → Submit
- [ ] Check Google Sheet → New row should appear with ALL 7 columns
- [ ] Test mobile responsiveness
- [ ] Test horizontal scrolling
- [ ] Check all animations work

---

## 📊 Understanding Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                    USER JOURNEY                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Page 1 (Hero)                                          │
│  └─→ Name + Email  ────→  localStorage                  │
│                                                          │
│  Page 2 (Problem)                                       │
│  └─→ Issue         ────→  localStorage                  │
│                                                          │
│  Page 6 (Tell Us More)                                  │
│  ├─→ Institute     }                                    │
│  ├─→ Domain        } Current Form                       │
│  └─→ Expectations  }                                    │
│       +                                                  │
│  ├─→ Name          }                                    │
│  ├─→ Email         } From localStorage                  │
│  └─→ Issue         }                                    │
│       ║                                                  │
│       ║                                                  │
│       ▼                                                  │
│  Google Sheets (All 7 columns)                          │
│  └─→ Timestamp | Name | Email | Issue | Institute |     │
│      Domain | Expectations                              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Custom Domain (Optional)

1. In Vercel Dashboard → **Settings** → **Domains**
2. Add your domain (e.g., `insightaip.com`)
3. Update DNS records as shown:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. Wait 5-30 minutes for DNS propagation
5. Done! Your site is at your custom domain 🎉

---

## 🐛 Troubleshooting

### Build Error: "Module not found"
```bash
# Make sure all dependencies are installed
npm install

# Check if build works locally
npm run build
```

### Forms Not Submitting
- Check environment variable is set in Vercel
- Check Apps Script is deployed as "Web app"
- Check "Who has access" is set to "Anyone"
- Check browser console for errors

### Data Not in Google Sheets
- Hard refresh the sheet (Ctrl+Shift+R)
- Check Apps Script execution logs
- Verify the deployment URL is correct

### localStorage Not Working
- Check browser settings (localStorage must be enabled)
- Clear browser cache and try again
- Check for browser console errors

---

## 📦 Project Structure

```
/
├── /components/          # React components
│   ├── HeroSection.tsx          # Page 1 - Name/Email form
│   ├── ProblemSection.tsx       # Page 2 - Issue form
│   └── WaitlistSection.tsx      # Page 6 - Final form
├── /config/
│   └── api.ts           # Google Sheets URL config
├── /utils/
│   └── formStorage.ts   # localStorage utilities
├── .env                 # Environment variables (local)
├── .env.example         # Template for .env
├── .gitignore          # Git ignore rules
├── vercel.json         # Vercel configuration
└── DEPLOYMENT.md       # Detailed deployment guide
```

---

## 🎉 You're All Set!

Your InsightAIP landing page is now:
- ✅ Deployed on Vercel
- ✅ Collecting user data progressively
- ✅ Storing data in Google Sheets
- ✅ Production-ready and scalable
- ✅ Mobile responsive
- ✅ Beautifully animated

**Share your deployed URL and let me know how it goes! 🚀**

---

## 📞 Need Help?

Check these resources:
- DEPLOYMENT.md - Detailed deployment guide
- QUICK_START.md - Quick reference
- /config/README.md - Configuration details

Or check browser console (F12) for error messages.
