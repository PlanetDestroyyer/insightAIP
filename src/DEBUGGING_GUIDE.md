# 🐛 Debugging Guide - Google Sheets Integration

## 🧪 Testing Your Google Sheets Connection

### Method 1: Use the Test Function in Browser Console

1. Open your app in the browser
2. Open Developer Console (F12)
3. Type this command and press Enter:
```javascript
testGoogleSheets()
```

4. Check the console output:
   - ✅ Should see: "🧪 Testing Google Sheets connection..."
   - ✅ Should see: "✅ Request sent successfully!"
   - ✅ Should see: "📊 Check your Google Sheet for the test data"

5. **Go to your Google Sheet** and check if a new row appeared with:
   - Timestamp: Current time
   - Name: "Test User"
   - Email: "test@example.com"
   - Issue: "Testing the integration"
   - Institute: "Test Institute"
   - Domain: "Computer Science"
   - Expectations: "Test expectations"

---

## 📊 Testing the Complete Flow

### Step 1: Clear LocalStorage (Fresh Start)
```javascript
// In browser console:
localStorage.clear()
console.log('✅ LocalStorage cleared')
```

### Step 2: Test Page 1 (Hero Section)
1. Navigate to Page 1
2. Fill in:
   - Name: "John Doe"
   - Email: "john@example.com"
3. Click "Join the Waitlist"
4. **Expected**: Message says "✅ Information Saved! 👉 Scroll right to continue..."
5. **Check Console**: Should see "Saved to localStorage: {email: ..., name: ...}"
6. **Verify LocalStorage**:
```javascript
// In console:
console.log('Name:', localStorage.getItem('insightaip_name'))
console.log('Email:', localStorage.getItem('insightaip_email'))
```

### Step 3: Test Page 2 (Problem Section)
1. Scroll right to Page 2
2. Fill in feedback: "AI tools don't track my progress"
3. Click "Submit Feedback"
4. **Expected**: Message says "✅ Feedback Saved! 👉 Continue scrolling..."
5. **Check Console**: Should see "Saved issue to localStorage: ..."
6. **Verify LocalStorage**:
```javascript
console.log('Issue:', localStorage.getItem('insightaip_issue'))
```

### Step 4: Test Page 6 (Tell Us More)
1. Scroll right to Page 6
2. Fill in:
   - Institute: "MIT"
   - Domain: "Computer Science"
   - Expectations: "Personalized learning paths"
3. Click "Submit"
4. **Check Console Output**:
   ```
   📤 Submitting to Google Sheets...
   🔗 URL: https://script.google.com/macros/s/...
   📊 Complete Data: {name: "John Doe", email: "john@example.com", ...}
   ✅ Data sent successfully!
   📊 Check your Google Sheet for the new entry
   ```
5. **Check Google Sheet**: New row should appear with ALL 7 columns filled

---

## 🔍 Common Issues & Solutions

### Issue 1: "Data not appearing in Google Sheet"

**Possible Causes:**
1. Apps Script not deployed correctly
2. Wrong deployment URL
3. Apps Script permissions issue

**Solutions:**

**A. Verify Deployment URL**
```javascript
// In console, check the URL being used:
import { GOOGLE_SHEETS_URL } from './config/api'
console.log('Current URL:', GOOGLE_SHEETS_URL)
```

Should output:
```
https://script.google.com/macros/s/AKfycbwbMAypdlqs2wOkmNzRWO72x6i59kOHYNU6rfn4SMJs-COO3b9kd0xnt4bU79X2wPo/exec
```

**B. Re-deploy Apps Script**
1. Go to Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click ⚙️ (gear icon) next to your deployment
4. Click **New deployment**
5. Ensure:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**
7. Copy the NEW URL
8. Update `/config/api.ts` with the new URL

**C. Check Apps Script Execution Log**
1. In Apps Script editor
2. Click **View** → **Executions**
3. Check for recent executions
4. If you see errors, click on them to see details

---

### Issue 2: "Form submits but message says to complete remaining pages"

**This is CORRECT behavior for Page 1 and Page 2!**

- **Page 1 (Hero)**: Saves to localStorage → Shows "Scroll right to continue"
- **Page 2 (Problem)**: Saves to localStorage → Shows "Continue scrolling"
- **Page 6 (Tell Us More)**: Submits to Google Sheets → Shows "Thanks for sharing!"

**Only Page 6 actually sends data to Google Sheets.**

---

### Issue 3: "Console shows 'Error submitting to Google Sheets'"

**Check:**
1. Internet connection
2. Google Apps Script URL is correct
3. Apps Script deployment is active
4. CORS settings (use mode: 'no-cors')

**Test directly:**
```javascript
// Test the URL directly
fetch('YOUR_APPS_SCRIPT_URL', {
  method: 'POST',
  mode: 'no-cors',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test',
    email: 'test@test.com',
    issue: 'Test',
    institute: 'Test',
    domain: 'Test',
    expectations: 'Test'
  })
})
.then(() => console.log('✅ Request sent'))
.catch(err => console.error('❌ Error:', err))
```

---

### Issue 4: "LocalStorage not persisting"

**Check:**
1. Browser settings allow localStorage
2. Not in private/incognito mode
3. No browser extensions blocking localStorage

**Test:**
```javascript
// Test localStorage
localStorage.setItem('test', 'hello')
console.log(localStorage.getItem('test')) // Should show "hello"
localStorage.removeItem('test')
```

---

## 🧪 Manual Test with Dummy Data

### Quick Insert Test Data

**In Browser Console:**
```javascript
// Set dummy data in localStorage
localStorage.setItem('insightaip_name', 'Test User')
localStorage.setItem('insightaip_email', 'test@example.com')
localStorage.setItem('insightaip_issue', 'Testing the system')

console.log('✅ Dummy data inserted!')
console.log('Name:', localStorage.getItem('insightaip_name'))
console.log('Email:', localStorage.getItem('insightaip_email'))
console.log('Issue:', localStorage.getItem('insightaip_issue'))
```

Now go to **Page 6**, fill the remaining fields, and submit. The Google Sheet should receive:
- Name: "Test User"
- Email: "test@example.com"
- Issue: "Testing the system"
- Institute: (what you enter)
- Domain: (what you enter)
- Expectations: (what you enter)

---

## 📋 Apps Script Verification

### Check if Apps Script is Working

1. Open your Google Sheet
2. Go to **Extensions** → **Apps Script**
3. Paste this test code in a NEW function:

```javascript
function testDoPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'Manual Test',
        email: 'manual@test.com',
        issue: 'Manual testing',
        institute: 'Test Institute',
        domain: 'Test Domain',
        expectations: 'Test Expectations'
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
```

4. Click **Run** (▶️ button) at the top
5. Grant permissions if asked
6. Check **View** → **Logs**
7. Should see: `{"success":true}`
8. **Check your Google Sheet** for the new row!

---

## 🎯 Expected Console Output (Complete Flow)

### When Filling Page 1:
```
Saved to localStorage: {email: "john@example.com", name: "John Doe"}
```

### When Filling Page 2:
```
Saved issue to localStorage: AI tools don't track my progress
```

### When Submitting Page 6:
```
📤 Submitting to Google Sheets...
🔗 URL: https://script.google.com/macros/s/AKfycbwbMAypdlqs2wOkmNzRWO72x6i59kOHYNU6rfn4SMJs-COO3b9kd0xnt4bU79X2wPo/exec
📊 Complete Data: {
  name: "John Doe",
  email: "john@example.com",
  issue: "AI tools don't track my progress",
  institute: "MIT",
  domain: "Computer Science",
  expectations: "Personalized learning paths"
}
✅ Data sent successfully!
ℹ️ Note: Response cannot be read due to no-cors mode
📊 Check your Google Sheet for the new entry
```

---

## 📊 Google Sheet Structure

Your sheet should have these columns in order:

| Timestamp | Name | Email | Issue | Institute | Domain | Expectations |
|-----------|------|-------|-------|-----------|--------|--------------|
| 2024-01-15 14:30 | John Doe | john@example.com | AI tools... | MIT | Computer Science | Personalized... |

---

## 🆘 Still Not Working?

1. **Clear everything and start fresh:**
```javascript
localStorage.clear()
location.reload()
```

2. **Check browser console for ANY errors**

3. **Verify your Apps Script:**
   - Is it deployed?
   - Is "Who has access" set to "Anyone"?
   - Is it deployed as "Web app"?

4. **Test the Apps Script directly** using the `testDoPost()` function above

5. **Check if the issue is CORS:**
   - The app uses `mode: 'no-cors'` which prevents reading responses
   - This is normal and expected
   - Check the Google Sheet directly for data

---

## ✅ Success Checklist

- [ ] Apps Script deployed with correct settings
- [ ] Deployment URL updated in `/config/api.ts`
- [ ] Test function in console works: `testGoogleSheets()`
- [ ] Page 1 form saves to localStorage
- [ ] Page 2 form saves to localStorage
- [ ] Page 6 form submits to Google Sheets
- [ ] Google Sheet receives all 7 columns of data
- [ ] Console shows detailed logs during submission

---

**Need more help? Check the Apps Script execution logs in the Apps Script editor!**
