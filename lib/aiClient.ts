import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = process.env.GEMINI_API_KEY

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set in environment variables.')
}

export async function explainTopic(topic: string): Promise<string> {
  if (!apiKey) {
    throw new Error('API key not configured. Please set GEMINI_API_KEY in your environment variables.')
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

  const prompt = `Explain the topic "${topic}" in simple, clear terms for a student. 
  
  Your explanation should:
  - Be easy to understand for a student aged 12-18
  - Start with a one-sentence definition
  - Include 2-3 key points or examples
  - Use everyday language, avoiding jargon where possible
  - Be between 80-150 words
  - NOT use markdown formatting like ** or ## — just plain text with natural paragraph breaks
  
  Topic: ${topic}`

  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text()
}
