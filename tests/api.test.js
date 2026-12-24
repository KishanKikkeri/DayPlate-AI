import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createHandler } from '../api/plan.js'

const input = {dayType:'Work Day',goal:'Quick Meals',people:'2',budget:'300',diet:'Vegetarian'}
const meal = {name:'Dal',reason:'Simple',prep_time:'20 min',recipe_steps:['Wash','Cook','Serve']}
const plan = {breakfast:meal,lunch:meal,dinner:meal,already_available:['Rice'],need_to_buy:['Dal'],
  substitutions:[],estimated_cost:210,pantry_savings:25}
async function fixture(t, output=plan, key='private-marker') {
  const server = createServer(createHandler({GEMINI_API_KEY:key}, async (url, options)=>{
    assert.ok(!url.includes(key))
    assert.equal(options.headers['x-goog-api-key'],key)
    assert.ok(JSON.parse(options.body).generationConfig.responseJsonSchema.properties.dinner)
    if (output === null) throw Error(key)
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(output)}]}}]})
  }))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  return (body=input,headers={})=>fetch('http://127.0.0.1:'+server.address().port+'/api/plan',{
    method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)})
}
test('recomputes INR totals',async t=>{
  const res = await (await fixture(t))()
  assert.equal(res.status,200)
  assert.equal((await res.json()).budget.remaining,90)
})
test('rejects bad input and media',async t=>{
  const post=await fixture(t)
  for(const change of [{people:true},{budget:0},{diet:'other'},{people:200}])
    assert.equal((await post({...input,...change})).status,400)
  assert.equal((await post({data:'x'.repeat(9000)})).status,413)
  assert.equal((await post(input,{'Content-Type':'text/plain'})).status,415)
})
test('rejects malformed meals',async t=>{
  assert.equal((await (await fixture(t,{...plan,lunch:{}}))()).status,502)
})
test('does not certify over-budget plans',async t=>{
  assert.equal((await (await fixture(t))({...input,budget:20})).status,422)
})
test('missing key and upstream failures stay private',async t=>{
  assert.equal((await (await fixture(t,plan,''))()).status,503)
  const res=await (await fixture(t,null))()
  assert.equal(res.status,502)
  assert.doesNotMatch(await res.text(),/private-marker/)
})
test('rate limits despite varying forwarded headers',async t=>{
  const post=await fixture(t)
  for(let i=0;i<7;i++) assert.equal((await post(input,{'x-forwarded-for':String(i)})).status,i===6?429:200)
})
