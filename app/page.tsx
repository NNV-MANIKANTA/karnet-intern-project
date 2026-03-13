'use client'

import { useState } from 'react'
import TopicInput from '@/components/TopicInput'
import ExplanationCard from '@/components/ExplanationCard'

interface ExplanationState {
  topic: string
  explanation: string
}

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ExplanationState | null>(null)

  const handleExplain = async (topic: string) => {
    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate explanation.')
      }

      setResult({ topic, explanation: data.explanation })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--paper)' }}>
      {/* Top border accent */}
      <div className="h-1 w-full" style={{ background: 'var(--accent)' }} />

      <div className="max-w-2xl mx-auto px-6 py-16">

        {/* Header */}
        <header className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <span
              className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)] px-3 py-1 
                         rounded-full border border-[var(--accent)] bg-[var(--accent-light)]"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              KALNET AI
            </span>
          </div>

          <h1
            className="font-display text-5xl font-black text-[var(--ink)] leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Study Topic
            <br />
            <span style={{ color: 'var(--accent)' }}>Explainer</span>
          </h1>

          <p
            className="text-lg text-[var(--muted)] leading-relaxed max-w-lg"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          >
            Enter any topic you&apos;re studying and get an instant, clear explanation
            written just for students.
          </p>
        </header>

        {/* Input section */}
        <section>
          <TopicInput onSubmit={handleExplain} isLoading={isLoading} />
        </section>

        {/* Loading state */}
        {isLoading && (
          <div
            className="mt-10 flex items-center gap-4 px-8 py-6 rounded-2xl border-2 border-[var(--border)] bg-white"
            style={{ animation: 'fadeIn 0.3s ease forwards' }}
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-[var(--accent)]"
                  style={{
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
            <span
              className="text-[var(--muted)] text-base"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              Generating explanation…
            </span>
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <div
            className="mt-10 px-8 py-6 rounded-2xl border-2 border-red-200 bg-red-50 flex items-start gap-3"
            style={{ animation: 'slideUp 0.4s ease forwards' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626"
              strokeWidth="2" className="mt-0.5 shrink-0">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
            <p
              className="text-red-700 text-base"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
            >
              {error}
            </p>
          </div>
        )}

        {/* Result */}
        {result && !isLoading && (
          <ExplanationCard topic={result.topic} explanation={result.explanation} />
        )}

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[var(--border)]">
          <p
            className="text-sm text-[var(--muted)] text-center"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          >
            KALNET · AI Study Explainer · Powered by Gemini
          </p>
        </footer>
      </div>

      {/* Pulse animation */}
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { transform: scale(0.7); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(18px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </main>
  )
}
