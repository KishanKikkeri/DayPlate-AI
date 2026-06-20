import { useState } from 'react'

function buildSummaryText(plan) {
  const v = (val, fallback = '—') => (val === undefined || val === null || val === '' ? fallback : val)

  const lines = [
    `${v(plan.day_type, 'Your Day')} • ${v(plan.goal, 'Balanced')} • ₹${v(plan.budget?.user_budget)} Budget`,
    '',
    `Breakfast: ${v(plan.breakfast?.name)}`,
    `Lunch: ${v(plan.lunch?.name)}`,
    `Dinner: ${v(plan.dinner?.name)}`,
    '',
    `Budget Used: ₹${v(plan.budget?.estimated_cost)}`,
    `Pantry Savings: ₹${v(plan.budget?.pantry_savings)}`,
    `Remaining: ₹${v(plan.budget?.remaining)}`,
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
