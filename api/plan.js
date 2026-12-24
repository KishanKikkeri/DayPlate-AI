import { generate, preferences } from '../server/plan.js'

export function createHandler(env = process.env, request = fetch) {
  const windows = new Map()
  return async function plan(req, res) {
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Content-Type','application/json')
    function send(code, value) {
      res.statusCode = code
      res.end(JSON.stringify(typeof value === 'string' ? {error:value} : value))
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow','POST')
      return send(405,'POST required.')
    }
    if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || ''))
      return send(415,'Expected JSON.')
    const now = Date.now()
    for (const [k,v] of windows) if (v.until <= now) windows.delete(k)
    const ip = (env.VERCEL === '1' && req.headers['x-vercel-forwarded-for']) || req.socket.remoteAddress
    const bucket = windows.get(ip) || {until:now+60000, count:0}
    if (++bucket.count > 6 || (!windows.has(ip) && windows.size >= 5000)) {
      res.setHeader('Retry-After',Math.ceil((bucket.until-now)/1000))
      return send(429,'Too many plans. Please wait a minute.')
    }
    windows.set(ip,bucket)
    let input
    try {
      if (Number(req.headers['content-length']) > 8192) return send(413,'Request too large.')
      let body = req.body
      if (body === undefined) {
        const parts = []
        let size = 0
        for await (const part of req) {
          if ((size += part.length) > 8192) return send(413,'Request too large.')
          parts.push(part)
        }
        body = Buffer.concat(parts).toString()
      }
      if (Buffer.byteLength(JSON.stringify(body)) > 8192) return send(413,'Request too large.')
      input = preferences.parse(typeof body === 'string' ? JSON.parse(body) : body)
    } catch {
      return send(400,'Check the meal preferences, budget and number of people.')
    }
    if (!env.GEMINI_API_KEY) return send(503,'The planner needs a server API key.')
    try {
      const output = await generate(input,env,request)
      if (!output) return send(422,'The estimate exceeded your budget. Try adjusting the pantry or budget.')
      send(200,output)
    } catch {
      send(502,'The planner could not return a valid meal plan. Please retry later.')
    }
  }
}
export default createHandler()
