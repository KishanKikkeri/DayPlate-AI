import { useState } from 'react'

function buildSummaryText(plan) {
  const lines = [
    `${plan.day_type} • ${plan.goal || ''} • ₹${plan.budget?.user_budget} Budget`,
    '',
    `Breakfast: ${plan.breakfast?.name}`,
    `Lunch: ${plan.lunch?.name}`,
    `Dinner: ${plan.dinner?.name}`,
    '',
    `Budget Used: ₹${plan.budget?.estimated_cost}`,
    `Pantry Savings: ₹${plan.budget?.pantry_savings}`,
    `Remaining: ₹${plan.budget?.remaining}`,
  ]
  return lines.join('\n')
}

export default function SummaryCard({ plan }) {
  const [copied, setCopied] = useState(false)

  if (!plan) return null

  async function handleCopy() {
    const text = buildSummaryText(plan)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="glass rounded-xl p-5 fade-up">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">📋 Today's plan summary</h3>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs font-medium bg-surface border border-zinc-700 rounded-full px-3 py-1.5 hover:border-accent hover:text-accent transition-colors"
        >
          {copied ? 'Copied ✓' : 'Copy summary'}
        </button>
      </div>
      <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed">
        {buildSummaryText(plan)}
      </pre>
    </div>
  )
}
