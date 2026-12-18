const {test}=require('node:test')
const assert=require('node:assert/strict')
const {sync}=require('../scripts/posters.cjs')
const {readPublished,validatePrint}=require('../site/drawing.js')
const snapshot=require('../site/snapshot.json')
const day=86400000, start=Date.UTC(2026,11,18)
const project={id:1,name:'Oscillator',owner:{login:'Prasoon-Rai'},private:false,created_at:'2020-01-01T00:00:00Z'}
const art={caption:'Pulse',layers:[
 {shape:'ellipse',ink:true,points:[244,195,182,182],width:1},
 {shape:'ring',ink:false,points:[244,195,123,123],width:3},
 {shape:'stripes',ink:false,points:[170,120,148,150],width:4},
 {shape:'line',ink:true,points:[150,170,210,100,310,300,380,160],width:14}
]}
function fixture(){
 const f={rows:[project],time:start,records:{},output:art,calls:[],readme:'DRAFT'}
 f.run=options=>sync({clock:()=>f.time,records:f.records,key:'test-only',request:async(url,opts)=>{
  if(url.startsWith('https://api.github.com/')){
   assert.equal(opts.headers?.Authorization,undefined)
   if(url.endsWith('/readme')){
    f.calls.push('README')
    return new Response(f.readme)
   }
   const page=new URL(url).searchParams.get('page')
   return Response.json(f.rows.slice((page-1)*100,page*100))
  }
  assert.equal(url,'https://api.openai.com/v1/responses')
  assert.equal(opts.headers.Authorization,'Bearer test-only')
  const body=JSON.parse(opts.body)
  assert.equal(body.store,false)
  assert.equal(body.text.format.strict,true)
  f.calls.push(JSON.parse(body.input).excerpt)
  return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(f.output)}]}]})
 },...options})
 f.visible=()=>readPublished(f.records,new Set())
 return f
}
test('wait a full public day, use the updated README and save once across renames',async()=>{
 const f=fixture()
 await f.run()
 f.time+=day-1
 await f.run()
 await assert.rejects(f.run({target:project.name}),/24-hour/)
 assert.deepEqual(f.calls,[])
 assert.deepEqual(f.visible(),{})
 f.readme='Revised documentation'
 f.time++
 await f.run()
 assert.deepEqual(f.visible(),{1:art})
 f.rows=[{...project,name:'Renamed'}]
 await f.run()
 assert.deepEqual(f.calls,['README',f.readme])
})
test('a private interval resets the timer',async()=>{
 const f=fixture()
 await f.run()
 f.time+=day-1
 f.rows=[]
 await f.run()
 f.time+=day
 f.rows=[project]
 await f.run()
 assert.deepEqual(f.visible(),{})
 assert.deepEqual(f.calls,[])
})
test('originals, unrelated owners, private repos and duplicate IDs are excluded across pages',async()=>{
 const f=fixture()
 f.rows=[...Array(99).fill({...project,id:snapshot[0].id}),{...project,id:2,private:true},{...project,id:3,owner:{login:'other'}},project,project]
 await f.run()
 assert.deepEqual(Object.keys(f.records),['1'])
 f.time+=day
 await f.run({dry:true})
 assert.deepEqual(f.calls,[])
})
test('bad output never replaces approved art, and failed automatic attempts are capped',async()=>{
 const f=fixture()
 await f.run()
 f.time+=day
 f.output={...art,caption:'<script>'}
 for(let i=0;i<5;i++)await f.run()
 assert.equal(f.calls.length,6)
 assert.deepEqual(f.visible(),{1:null})
 f.output=art
 await f.run({target:project.name})
 f.output={...art,code:'malformed'}
 await f.run({target:project.name})
 assert.deepEqual(f.visible(),{1:art})
 assert.throws(()=>validatePrint({...art,layers:[...art.layers,{...art.layers[0],points:[0,1,-1,5]}]}))
})
