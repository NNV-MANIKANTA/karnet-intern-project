import fs from 'fs';

const envContent = fs.readFileSync('.env.local', 'utf8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=['"]?([^'"\n]+)['"]?/);
const apiKey = apiKeyMatch ? apiKeyMatch[1] : null;

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  if (resp.ok) {
    const names = data.models.map(m => m.name.replace('models/', ''));
    console.log(names.join(', '));
  } else {
    // Try v1beta
    const urlBeta = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const respBeta = await fetch(urlBeta);
    const dataBeta = await respBeta.json();
    if (respBeta.ok) {
        const names = dataBeta.models.map(m => m.name.replace('models/', ''));
        console.log(names.join(', '));
    } else {
        console.log('FAIL');
    }
  }
}

listModels();
