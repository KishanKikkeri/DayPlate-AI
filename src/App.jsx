import { useState } from 'react'
import PlannerForm from './components/PlannerForm.jsx'
import MealCard from './components/MealCard.jsx'
import GroceryCard from './components/GroceryCard.jsx'
import BudgetCard from './components/BudgetCard.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import { generateMealPlan } from './services/gemini.js'

export default function App() {
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(formData) {
    setLoading(true)
    setError(null)
    setPlan(null)
    try {
      const result = await generateMealPlan(formData)
      setPlan(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            DayPlate <span className="text-accent">AI</span>
          </h1>
          <p className="text-zinc-400 mt-2 text-sm sm:text-base">
            Meals planned around your day, your pantry, and your budget.
          </p>
        </header>

        <PlannerForm onSubmit={handleSubmit} loading={loading} />

        {error && (
          <div role="alert" className="mt-6 glass border border-red-500/30 rounded-xl p-4 text-red-400 text-sm fade-up">
            {error}
          </div>
        )}

        {plan && !error && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wide text-zinc-500">
                {plan.day_type} • {plan.goal} plan
              </span>
              <div className="flex-1 h-px bg-zinc-800" />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <MealCard title="Breakfast" meal={plan.breakfast} />
              <MealCard title="Lunch" meal={plan.lunch} />
              <MealCard title="Dinner" meal={plan.dinner} />
            </div>

            <GroceryCard
              alreadyAvailable={plan.already_available}
              needToBuy={plan.need_to_buy}
              substitutions={plan.substitutions}
            />

            <BudgetCard budget={plan.budget} />
            <p className="text-sm text-zinc-400">Costs are estimates. Check ingredients and substitutions for dietary restrictions and allergies.</p>

            <SummaryCard plan={plan} />
          </div>
        )}
      </div>
    </div>
  )
}
