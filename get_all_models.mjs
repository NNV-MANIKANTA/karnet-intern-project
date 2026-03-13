import fs from 'fs';

const envContent = fs.readFileSync('.env.local', 'utf8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=['"]?([^'"\n]+)['"]?/);
const apiKey = apiKeyMatch ? apiKeyMatch[1] : null;

async function run() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  const out = data.models.map(m => m.name).join('\n');
  fs.writeFileSync('all_models.txt', out);
}

run();
