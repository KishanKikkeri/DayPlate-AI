export async function generateMealPlan(formData) {
  let response
  try {
    response = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
      signal: AbortSignal.timeout(35000),
    })
  } catch {
    throw new Error('Could not reach the planner. Check your connection and try again.')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data?.breakfast) {
    throw new Error(data?.error || 'Planner unavailable. Please retry later.')
  }
  return data
}
