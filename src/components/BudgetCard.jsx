export default function BudgetCard({ budget }) {
  if (!budget) return null

  const isWithin = (budget.status || '').toLowerCase().includes('within') ||
    (budget.status || '').toLowerCase().includes('yes') ||
    (budget.status || '').toLowerCase().includes('ok')

  return (
    <div className="glass rounded-xl p-5 fade-up glow-accent">
      <h3 className="text-lg font-semibold mb-4">💰 Budget</h3>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-zinc-500">Your budget</p>
          <p className="text-zinc-100 font-medium">₹{budget.user_budget}</p>
        </div>
        <div>
          <p className="text-zinc-500">Estimated cost</p>
          <p className="text-zinc-100 font-medium">₹{budget.estimated_cost}</p>
        </div>
        <div>
          <p className="text-zinc-500">Pantry savings</p>
          <p className="text-accent font-medium">₹{budget.pantry_savings}</p>
        </div>
        <div>
          <p className="text-zinc-500">Remaining</p>
          <p className="text-zinc-100 font-medium">₹{budget.remaining}</p>
        </div>
      </div>

      <div className="mt-4">
        <span
          className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
            isWithin ? 'bg-accent/15 text-accent' : 'bg-red-500/15 text-red-400'
          }`}
        >
          {budget.status}
        </span>
      </div>
    </div>
  )
}
