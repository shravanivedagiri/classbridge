const url = "https://nbqywcrfmgxhdlehbeir.supabase.co";
const key = "sb_publishable__pnQrAmGdqNAsJpce29e7Q_mkiCQK3y";

async function runDiagnostics() {
  console.log("=== RUNNING SUPABASE DIAGNOSTIC CHECKS ===");
  console.log(`URL: ${url}`);
  console.log(`Key: ${key.substring(0, 20)}...`);

  // 1. Check database read (tutors table)
  try {
    console.log("\n1. Testing Database Connection (tutors table)...");
    const response = await fetch(`${url}/rest/v1/tutors?select=*`, {
      headers: {
        "apikey": key,
        "Authorization": `Bearer ${key}`
      }
    });

    console.log(`Response Status: ${response.status} (${response.statusText})`);
    const text = await response.text();
    console.log("Response Body:", text.substring(0, 500));
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }

  // 2. Check Auth endpoint settings
  try {
    console.log("\n2. Testing Auth Service Connection...");
    const response = await fetch(`${url}/auth/v1/settings`, {
      headers: {
        "apikey": key
      }
    });

    console.log(`Response Status: ${response.status} (${response.statusText})`);
    const text = await response.text();
    console.log("Response Body:", text.substring(0, 500));
  } catch (err) {
    console.error("Auth service connection failed:", err.message);
  }
}

runDiagnostics();
