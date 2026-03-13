import { NextRequest, NextResponse } from 'next/server'
import { explainTopic } from '@/lib/aiClient'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic } = body

    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please enter a topic to continue.' },
        { status: 400 }
      )
    }

    if (topic.trim().length > 200) {
      return NextResponse.json(
        { error: 'Topic is too long. Please keep it under 200 characters.' },
        { status: 400 }
      )
    }

    const explanation = await explainTopic(topic.trim())

    return NextResponse.json({ explanation })
  } catch (error: unknown) {
    console.error('Error generating explanation:', error)

    const message =
      error instanceof Error ? error.message : 'Something went wrong. Please try again.'

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
