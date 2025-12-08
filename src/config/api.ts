// API Configuration
// This will use environment variable in production or fallback to the default URL

export const GOOGLE_SHEETS_URL = 
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || 
  'https://script.google.com/macros/s/AKfycbzibfqkhX2ALyOEsoMNEzIvShYKNBP_P_3Lp64R3IAdQYqpFxEHT9g-td9Oe45Z8xzk/exec';
  