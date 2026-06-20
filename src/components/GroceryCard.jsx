export default function GroceryCard({ alreadyAvailable = [], needToBuy = [], substitutions = [] }) {
  return (
    <div className="glass rounded-xl p-5 fade-up">
      <h3 className="text-lg font-semibold mb-4">🛒 Grocery breakdown</h3>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500 mb-2">
            Using existing ingredients
          </p>
          <ul className="space-y-1">
            {alreadyAvailable.length === 0 && <li className="text-sm text-zinc-500">None</li>}
            {alreadyAvailable.map((item, i) => (
              <li key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                <span className="text-accent">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500 mb-2">Need to buy</p>
          <ul className="space-y-1">
            {needToBuy.length === 0 && <li className="text-sm text-zinc-500">Nothing — pantry covers it</li>}
            {needToBuy.map((item, i) => (
              <li key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                <span className="text-zinc-500">+</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {substitutions.length > 0 && (
        <div className="border-t border-zinc-700 pt-3">
          <p className="text-xs uppercase tracking-wide text-zinc-500 mb-2">🔄 Substitutions</p>
          <ul className="space-y-1">
            {substitutions.map((sub, i) => (
              <li key={i} className="text-sm text-zinc-300">
                No {sub.missing}? Use <span className="text-accent">{sub.use_instead}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
