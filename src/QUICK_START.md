# ⚡ Quick Start Guide

## 🎯 Deploy in 5 Minutes

### 1️⃣ Google Apps Script (2 minutes)
```
1. Create Google Sheet
2. Extensions → Apps Script
3. Paste the code from DEPLOYMENT.md
4. Deploy → Web app → Anyone
5. Copy deployment URL
```

### 2️⃣ Update Environment (30 seconds)
```bash
# Edit .env file
VITE_GOOGLE_SCRIPT_URL=your_deployment_url_here
```

### 3️⃣ Deploy to Vercel (2 minutes)
```
1. Push code to GitHub
2. Import in Vercel
3. Add environment variable: VITE_GOOGLE_SCRIPT_URL
4. Deploy!
```

---

## 📝 Form Flow Summary

```
Page 1 (Hero)          →  localStorage: name, email
Page 2 (Problem)       →  localStorage: issue
Page 6 (Tell Us More)  →  Google Sheets: ALL DATA
```

Users can:
- ✅ Navigate freely between pages
- ✅ Fill forms in any order
- ✅ Skip forms (those fields will be empty)
- ✅ Submit everything at once on Page 6

---

## 🔗 Important URLs

**Your Google Sheet:**
- [Create New Sheet](https://sheets.google.com)

**Vercel Dashboard:**
- [Deploy Project](https://vercel.com/new)

**Check Deployment:**
- Vercel: `https://your-project.vercel.app`
- Custom Domain: Configure in Vercel Settings

---

## 🐛 Quick Fixes

**Forms not working?**
```
Check: Environment variable in Vercel
Check: Apps Script deployment set to "Anyone"
```

**Build failing?**
```
Check: package.json has all dependencies
Check: Node version is 18+
```

**Data not in sheets?**
```
Refresh Google Sheet (Ctrl+Shift+R)
Check Apps Script logs
```

---

## 🎨 Customization

**Change Google Sheets URL:**
```typescript
// Edit /config/api.ts
export const GOOGLE_SHEETS_URL = 'your_new_url_here';
```

**Change Form Fields:**
```typescript
// Edit components:
- /components/HeroSection.tsx (Page 1)
- /components/ProblemSection.tsx (Page 2)
- /components/WaitlistSection.tsx (Page 6)
```

---

**Need more help? Check DEPLOYMENT.md for detailed instructions.**
