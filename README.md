# DayPlate AI

Plan three meals for a day, pantry, budget in INR and group size. Expand recipes, review the shopping list and copy the daily summary. Prices and dietary fit are estimates. Review ingredients before cooking.

## Run with Node 24

```sh
npm ci
cp .env.example .env.local
# Set GEMINI_API_KEY in .env.local and adjust GEMINI_MODEL for your account
npm run dev
```

The browser sends preferences to POST /api/plan. The server sends preferences to Gemini, validates structured output and calculates remaining funds. No key is needed for tests. Without one the server returns 503. Generation can incur charges.

## Deploy

Import the repository into Vercel with Node 24. Set GEMINI_API_KEY and optionally GEMINI_MODEL in server environment settings, then deploy the entire project including api/plan.js. A static dist upload cannot serve this API. Remove any old VITE_GEMINI_API_KEY settings. Revoke previously shipped keys at the provider, replace them with restricted keys, review usage and retire old deployments. Rebuilding does not revoke a key.

Requests are limited to 8 KiB and six per client per minute per warm process. Cold starts reset the counter. For public traffic set shared edge limits, provider quotas and spending alerts. The server trusts the platform forwarding header only on Vercel. Inputs support 1–50 people and ₹1–100000. A 422 response means the estimate exceeded the budget, 429 means retry later and 502 indicates an unavailable or invalid provider response.

## Verify

Run npm test, npm run build and npm run preview. CI tests the HTTP endpoint using a simulated provider, checks the client bundle with dummy secrets and probes the preview route. For a live check submit a plan, confirm the browser contacts only /api/plan for generation, verify costs and expand a recipe.
