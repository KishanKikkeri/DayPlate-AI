import { useState } from 'react'

const DAY_TYPES = [
  'Exam Day',
  'Work Day',
  'WFH',
  'Gym Day',
  'Travel Day',
  'Sick Day',
  'Lazy Day',
  'Family Day',
  'Regular Day',
]

const DIETS = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Eggetarian']

const GOALS = [
  'Save Money',
  'High Protein',
  'Weight Loss',
  'Muscle Gain',
  'Healthy Eating',
  'Quick Meals',
]

export default function PlannerForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    dayType: 'Regular Day',
    goal: 'Healthy Eating',
    budget: '',
    diet: 'Vegetarian',
    people: 1,
    ingredients: '',
    timeAvailable: '',
  })

  function update(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log(formData)
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-xl p-6 space-y-5 fade-up">
      <div>
        <label className="block text-sm text-zinc-400 mb-2">Day type</label>
        <div className="grid grid-cols-3 gap-2">
          {DAY_TYPES.map((type) => (
            <button
              type="button"
              key={type}
              onClick={() => update('dayType', type)}
              className={`text-xs sm:text-sm py-2 rounded-lg border transition-colors ${
                formData.dayType === type
                  ? 'bg-accent/15 border-accent text-accent'
                  : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-zinc-400 mb-2">Goal</label>
        <div className="grid grid-cols-3 gap-2">
          {GOALS.map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => update('goal', g)}
              className={`text-xs sm:text-sm py-2 rounded-lg border transition-colors ${
                formData.goal === g
                  ? 'bg-accent/15 border-accent text-accent'
                  : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-zinc-400 mb-2">Budget (₹)</label>
          <input
            type="number"
            min="0"
            required
            value={formData.budget}
            onChange={(e) => update('budget', e.target.value)}
            placeholder="e.g. 300"
            className="w-full bg-surface border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">People</label>
          <input
            type="number"
            min="1"
            value={formData.people}
            onChange={(e) => update('people', e.target.value)}
            className="w-full bg-surface border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-zinc-400 mb-2">Diet</label>
          <select
            value={formData.diet}
            onChange={(e) => update('diet', e.target.value)}
            className="w-full bg-surface border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            {DIETS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">Time available</label>
          <input
            type="text"
            value={formData.timeAvailable}
            onChange={(e) => update('timeAvailable', e.target.value)}
            placeholder="e.g. 20 min"
            className="w-full bg-surface border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-zinc-400 mb-2">
          What do you already have? (comma-separated)
        </label>
        <textarea
          value={formData.ingredients}
          onChange={(e) => update('ingredients', e.target.value)}
          placeholder="Rice, Onion, Tomato"
          rows={3}
          className="w-full bg-surface border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent text-zinc-950 font-medium rounded-lg py-3 hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Planning your day…' : 'Plan my day'}
      </button>
    </form>
  )
}
