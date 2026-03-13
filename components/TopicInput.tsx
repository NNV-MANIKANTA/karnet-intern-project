'use client'

import { useState, KeyboardEvent } from 'react'

interface TopicInputProps {
  onSubmit: (topic: string) => void
  isLoading: boolean
}

const EXAMPLE_TOPICS = [
  "Newton's Laws",
  'Photosynthesis',
  'Binary Search',
  'World War II',
  'The Water Cycle',
  'Mitosis',
]

export default function TopicInput({ onSubmit, isLoading }: TopicInputProps) {
  const [topic, setTopic] = useState('')

  const handleSubmit = () => {
    if (topic.trim()) {
      onSubmit(topic.trim())
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit()
  }

  const handleExample = (example: string) => {
    setTopic(example)
    onSubmit(example)
  }

  return (
    <div className="w-full space-y-6">
      {/* Input row */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Photosynthesis, Newton's Laws…"
            disabled={isLoading}
            maxLength={200}
            className="w-full px-5 py-4 text-base rounded-xl border-2 border-[var(--border)] 
                       bg-white focus:outline-none focus:border-[var(--accent)] 
                       placeholder-[var(--muted)] text-[var(--ink)] transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed font-body"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
            aria-label="Study topic"
          />
          {topic.length > 150 && (
            <span className="absolute right-3 bottom-2 text-xs text-[var(--muted)]">
              {topic.length}/200
            </span>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading || !topic.trim()}
          className="px-7 py-4 rounded-xl bg-[var(--accent)] text-white font-medium text-base
                     hover:bg-[#b34824] active:scale-95 transition-all duration-150
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100
                     whitespace-nowrap shadow-md hover:shadow-lg"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          {isLoading ? 'Generating…' : 'Explain Topic'}
        </button>
      </div>

      {/* Example chips */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm text-[var(--muted)] mr-1">Try:</span>
        {EXAMPLE_TOPICS.map((example) => (
          <button
            key={example}
            onClick={() => handleExample(example)}
            disabled={isLoading}
            className="px-3 py-1.5 text-sm rounded-full border border-[var(--border)] 
                       bg-white hover:bg-[var(--accent-light)] hover:border-[var(--accent)] 
                       text-[var(--ink)] transition-all duration-150 disabled:opacity-40
                       disabled:cursor-not-allowed"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  )
}
