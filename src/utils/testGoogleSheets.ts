// Test utility to verify Google Sheets connection
import { GOOGLE_SHEETS_URL } from '../config/api';

export async function testGoogleSheetsConnection() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    issue: 'Testing the integration',
    institute: 'Test Institute',
    domain: 'Computer Science',
    expectations: 'Test expectations'
  };

  console.log('🧪 Testing Google Sheets connection...');
  console.log('📡 URL:', GOOGLE_SHEETS_URL);
  console.log('📝 Test Data:', testData);

  try {
    const response = await fetch(GOOGLE_SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    console.log('✅ Request sent successfully!');
    console.log('ℹ️ Note: With mode "no-cors", we cannot read the response');
    console.log('📊 Check your Google Sheet for the test data');
    
    return {
      success: true,
      message: 'Test data sent. Check your Google Sheet!'
    };
  } catch (error) {
    console.error('❌ Error testing Google Sheets:', error);
    return {
      success: false,
      error: error
    };
  }
}

// Add this to window for easy testing in console
if (typeof window !== 'undefined') {
  (window as any).testGoogleSheets = testGoogleSheetsConnection;
}
