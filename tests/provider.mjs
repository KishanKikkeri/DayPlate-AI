const original=globalThis.fetch
globalThis.fetch=async (url,init)=>{
  if(!String(url).startsWith('https://generativelanguage.googleapis.com/')) return original(url,init)
  if(init.headers['x-goog-api-key']!=='server_secret_canary')throw Error()
  const meal={name:'Dal',reason:'Easy',prep_time:'20 min',recipe_steps:['Wash lentils','Cook','Serve']}
  const data={breakfast:meal,lunch:meal,dinner:meal,already_available:['Rice'],need_to_buy:['Dal'],substitutions:[],estimated_cost:200,pantry_savings:10}
  return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(data)}]}}]})
}
