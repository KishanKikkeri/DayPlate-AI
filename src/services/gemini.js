import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = import.meta.env.VITE_GEMINI_API_KEY

function buildPrompt({ dayType, goal, budget, diet, people, ingredients, timeAvailable }) {
  return `You are an intelligent meal planning assistant.

Generate a meal plan based on:

Day Type: ${dayType}
Goal: ${goal}
Budget: ₹${budget}
Diet: ${diet}
People: ${people}
Time Available: ${timeAvailable || 'not specified'}
Available Ingredients: ${ingredients || 'none specified'}

Rules:

1. Prioritize using available ingredients.
2. Minimize grocery purchases.
3. Keep total cost within budget.
4. Generate breakfast, lunch and dinner suited specifically to the Day Type (e.g. light/easy-digest meals for a Sick Day, high protein for a Gym Day, brain-focused light meals for an Exam Day) AND the stated Goal (e.g. lean towards protein-dense choices for High Protein or Muscle Gain, towards lower-cost staples for Save Money, towards minimal prep for Quick Meals).
5. Provide ingredient substitutions for anything not available.
6. Separate already-available pantry items from items the user needs to buy.
7. Explain briefly why each meal suits the user's day and goal.
8. For each meal, provide 3-5 short, numbered recipe steps simple enough to follow without prior cooking experience.

Return ONLY valid JSON, no markdown fences, no commentary. Match this exact shape:

{
  "day_type": "",
  "goal": "",
  "breakfast": { "name": "", "reason": "", "prep_time": "", "recipe_steps": [] },
  "lunch": { "name": "", "reason": "", "prep_time": "", "recipe_steps": [] },
  "dinner": { "name": "", "reason": "", "prep_time": "", "recipe_steps": [] },
  "already_available": [],
  "need_to_buy": [],
  "substitutions": [{ "missing": "", "use_instead": "" }],
  "budget": {
    "user_budget": "",
    "estimated_cost": "",
    "pantry_savings": "",
    "remaining": "",
    "status": ""
  }
}`
}

function extractJson(text) {
  const cleaned = text.replace(/```json|```/g, '').trim()
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('No JSON object found in response')
  return JSON.parse(cleaned.slice(start, end + 1))
}

export async function generateMealPlan(formData) {
  if (!apiKey) {
    throw new Error('Missing VITE_GEMINI_API_KEY. Add it to your .env file.')
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
    },
  })

  const prompt = buildPrompt(formData)
  const result = await model.generateContent(prompt)
  const text = result.response.text()

  return extractJson(text)
}
