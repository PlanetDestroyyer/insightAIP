# 🧪 Quick Test Instructions

## ⚡ Test in 2 Minutes

### Step 1: Test Google Sheets Connection (30 seconds)
1. Open your app in browser
2. Press **F12** to open console
3. Type and press Enter:
```javascript
testGoogleSheets()
```
4. **Check your Google Sheet** for a test row with "Test User" data
5. If row appears → ✅ Connection works!

---

### Step 2: Test Complete Flow (90 seconds)

**A. Page 1 - Hero Section**
1. Fill name: "John Doe"
2. Fill email: "john@example.com"
3. Click "Join the Waitlist"
4. **Expected**: "✅ Information Saved! 👉 Scroll right to continue..."

**B. Page 2 - Problem Section**
1. Scroll right to Page 2
2. Fill feedback: "AI tools don't track progress"
3. Click "Submit Feedback"
4. **Expected**: "✅ Feedback Saved! 👉 Continue scrolling..."

**C. Page 6 - Tell Us More**
1. Scroll right to Page 6
2. Fill:
   - Institute: "MIT"
   - Domain: "Computer Science"
   - Expectations: "Personalized learning"
3. Click "Submit"
4. **Check Console**: Should see detailed logs
5. **Check Google Sheet**: New row with ALL 7 columns

---

## 📊 Expected Result in Google Sheet

| Timestamp | Name | Email | Issue | Institute | Domain | Expectations |
|-----------|------|-------|-------|-----------|--------|--------------|
| 2024-01-15 14:30 | John Doe | john@example.com | AI tools don't track progress | MIT | Computer Science | Personalized learning |

---

## 🐛 If It Doesn't Work

### Quick Checks:
```javascript
// 1. Check if localStorage is working
console.log('Name:', localStorage.getItem('insightaip_name'))
console.log('Email:', localStorage.getItem('insightaip_email'))
console.log('Issue:', localStorage.getItem('insightaip_issue'))

// 2. Check the URL being used
console.log('Should end with: ...79X2wPo/exec')
```

### Common Fixes:
1. **No data in sheet?**
   - Check Apps Script is deployed
   - Check "Who has access" = "Anyone"
   - Run `testGoogleSheets()` in console

2. **Forms don't save?**
   - Check browser console for errors
   - Make sure localStorage is enabled
   - Try clearing cache and reload

3. **Wrong deployment URL?**
   - Should be: `https://script.google.com/macros/s/AKfycbwbMAypdlqs2wOkmNzRWO72x6i59kOHYNU6rfn4SMJs-COO3b9kd0xnt4bU79X2wPo/exec`
   - Update in `/config/api.ts` if wrong

---

## 📝 Console Logs You Should See

### When you submit Page 6:
```
📤 Submitting to Google Sheets...
🔗 URL: https://script.google.com/macros/s/...79X2wPo/exec
📊 Complete Data: {name: "John Doe", email: "john@example.com", ...}
✅ Data sent successfully!
📊 Check your Google Sheet for the new entry
```

---

## ✅ Success Checklist
- [ ] `testGoogleSheets()` works in console
- [ ] Test row appears in Google Sheet
- [ ] Page 1 shows "Scroll right to continue"
- [ ] Page 2 shows "Continue scrolling"
- [ ] Page 6 submits successfully
- [ ] Console shows detailed submission logs
- [ ] Google Sheet has all 7 columns filled

---

**All working? Deploy to Vercel! See `VERCEL_SETUP.md`**
