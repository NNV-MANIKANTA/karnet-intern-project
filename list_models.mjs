import fs from 'fs';

const envContent = fs.readFileSync('.env.local', 'utf8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=['"]?([^'"\n]+)['"]?/);
const apiKey = apiKeyMatch ? apiKeyMatch[1] : null;

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  if (resp.ok) {
    console.log('AVAILABLE MODELS:');
    data.models.forEach(m => {
        console.log(`MODEL: ${m.name} SUPPORTED: ${m.supportedGenerationMethods.join(',')}`);
    });
  } else {
    console.log('FAIL LIST MODELS:', data.error?.message || JSON.stringify(data));
  }
}

listModels();
