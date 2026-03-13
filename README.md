# KALNET AI Study Topic Explainer

A Next.js web application that uses Google Gemini AI to generate student-friendly explanations for any study topic.

## Live Demo

> Deploy to Vercel and add your link here: `https://your-project.vercel.app`

---

## Project Description

Students can enter any topic (e.g. "Photosynthesis", "Newton's Laws", "Binary Search") and instantly receive a clear, simple explanation tailored for ages 12–18. The app features a clean editorial UI, example topic chips, loading states, and error handling.

## How AI API Was Used

This project uses the **Google Gemini API (gemini-1.5-flash model)** via the `@google/generative-ai` SDK.

- The Next.js API route at `POST /api/explain` receives a topic string from the frontend.
- It constructs a prompt instructing Gemini to explain the topic in plain, student-friendly language (80–150 words, no jargon).
- The Gemini response is returned as JSON to the client and displayed in the `ExplanationCard` component.

**Example prompt sent to Gemini:**
```
Explain the topic "Photosynthesis" in simple, clear terms for a student aged 12-18.
Start with a one-sentence definition, include 2-3 key points, and use everyday language.
```

---

## Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Framework | Next.js 14 (App Router)     |
| Language  | TypeScript                  |
| Styling   | Tailwind CSS                |
| AI Model  | Google Gemini 1.5 Flash     |
| Hosting   | Vercel                      |

---

## Project Structure

```
app/
├── page.tsx              # Main page with state management
├── layout.tsx            # Root layout + metadata
├── globals.css           # Global styles + fonts
└── api/
    └── explain/
        └── route.ts      # POST /api/explain endpoint

components/
├── TopicInput.tsx         # Input field + example chips
└── ExplanationCard.tsx    # AI explanation display card

lib/
└── aiClient.ts           # Gemini API helper function
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/kalnet-ai-explainer.git
cd kalnet-ai-explainer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Get a free Gemini API key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key

### 4. Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace the placeholder:

```env
GEMINI_API_KEY=your_actual_key_here
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment on Vercel

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/kalnet-ai-explainer.git
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Click **"Deploy"**

### Step 3 — Add Environment Variable

In your Vercel project dashboard:
1. Go to **Settings → Environment Variables**
2. Add: `GEMINI_API_KEY` = your Gemini API key
3. Click **Save** and **Redeploy**

---

## API Reference

### `POST /api/explain`

**Request body:**
```json
{ "topic": "photosynthesis" }
```

**Success response:**
```json
{ "explanation": "Photosynthesis is the process by which plants make their own food..." }
```

**Error response:**
```json
{ "error": "Please enter a topic to continue." }
```

---

## License

This project was built as part of the KALNET internship programme.
