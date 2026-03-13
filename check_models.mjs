import fs from 'fs';

// Manual env parsing
const envContent = fs.readFileSync('.env.local', 'utf8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=['"]?([^'"\n]+)['"]?/);
const apiKey = apiKeyMatch ? apiKeyMatch[1] : null;

if (!apiKey) {
  console.error('API KEY MISSING');
  process.exit(1);
}

const models = [
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-pro'
];

async function test() {
  for (const m of models) {
    for (const v of ['v1', 'v1beta']) {
      try {
        const url = `https://generativelanguage.googleapis.com/${v}/models/${m}:generateContent?key=${apiKey}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: 'hi' }] }] })
        });
        const data = await resp.json();
        if (resp.ok) {
          console.log(`RESULT: ${m} ${v} SUCCESS`);
        } else {
          console.log(`RESULT: ${m} ${v} FAIL ${resp.status} ${data.error?.message || '?'}`);
        }
      } catch (e) {
        console.log(`RESULT: ${m} ${v} ERROR ${e.message}`);
      }
    }
  }
}

test();
