# Configuration Files

## api.ts

This file contains the Google Apps Script deployment URL configuration.

### Environment Variables

The app uses Vite environment variables. Create a `.env` file in the root:

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID_HERE/exec
```

### Deployment

For Vercel deployment, add the environment variable in:
**Vercel Dashboard → Project → Settings → Environment Variables**

Key: `VITE_GOOGLE_SCRIPT_URL`
Value: Your Google Apps Script URL

### Fallback

If no environment variable is set, the app will use the hardcoded fallback URL in `api.ts`.
