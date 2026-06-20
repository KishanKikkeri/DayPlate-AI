import { useState } from 'react'

const ICONS = {
  Breakfast: '🍳',
  Lunch: '🍛',
  Dinner: '🍽',
}

export default function MealCard({ title, meal }) {
  const [showSteps, setShowSteps] = useState(false)

  if (!meal) return null

  const steps = meal.recipe_steps || []

  return (
    <div className="glass rounded-xl p-5 fade-up flex flex-col">
      <p className="text-xs uppercase tracking-wide text-accent mb-1">
        {ICONS[title] || ''} {title}
      </p>
      <h3 className="text-lg font-semibold text-zinc-100 mb-2">{meal.name}</h3>
      <p className="text-sm text-zinc-400 mb-3 flex-1">{meal.reason}</p>

      {meal.prep_time && (
        <span className="inline-block text-xs bg-surface border border-zinc-700 rounded-full px-3 py-1 text-zinc-300 mb-3 w-fit">
          ⏱ {meal.prep_time}
        </span>
      )}

      {steps.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowSteps((s) => !s)}
            className="text-xs text-accent hover:underline"
          >
            {showSteps ? 'Hide recipe' : 'Show quick recipe'}
          </button>

          {showSteps && (
            <ol className="mt-3 space-y-1.5 text-sm text-zinc-300 list-decimal list-inside">
              {steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  )
}
