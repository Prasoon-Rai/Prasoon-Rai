const account='Prasoon-Rai'
const cacheKey='portfolio:'+account+':public-v2'
const refreshPeriod=10*60*1000
let works=[],pendingRepos=null,loading=false,checkedAt=0
const wrap=(i,n=works.length)=>((i%n)+n)%n
const serial=n=>String(n).padStart(2,'0')

function normalize(rows){
 if(!Array.isArray(rows))throw Error('Expected a GitHub repository list')
 const unique=new Map()
 for(const row of rows){
  const {id,name,language,description,created_at}=row
  if(!Number.isSafeInteger(id)||typeof name!=='string'||!/^[\w.-]+$/.test(name)||name==='.'||name==='..')throw Error('Invalid repository')
  if(row.private||row.owner&&row.owner.login?.toLowerCase()!==account.toLowerCase())continue
  if(!originals.has(id)&&!Object.hasOwn(generated,id))continue
  unique.set(id,{id,name,print:generated[id],description:description||null,language:language||null,created_at})
 }
 return [...unique.values()].sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)||b.id-a.id)
}
function initialRepos(){
 try{
  const cached=JSON.parse(localStorage.getItem(cacheKey))
  if(cached&&cached.savedAt>Date.now()-86400000)return normalize(cached.rows)
 }catch{}
 return normalize(snapshot)
}
function installRepos(rows){
 if(view||drag){pendingRepos=rows;return}
 pendingRepos=null
 if(ready&&JSON.stringify(rows)===JSON.stringify(works))return
 works=rows
 selected=hover=-1;speed=0;spinAim=null
 loadPrints()
 force=true
}
// Refresh approved artwork even when an existing tab predates a deployment.
async function publishedPrints(){
 try{
  const url='https://raw.githubusercontent.com/'+account+'/'+account+'/main/site/generated.json'
  const response=await fetch(url,{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(10000)})
  if(response.ok)return readPublished(await response.json(),originals)
 }catch{}
 return generated
}
async function refreshRepos(){
 if(loading||document.hidden)return
 loading=true;checkedAt=Date.now()
 try{
  const artwork=publishedPrints()
  const rows=[]
  for(let page=1;;page++){
   const controller=new AbortController()
   const timeout=setTimeout(()=>controller.abort(),12000)
   try{
    const url='https://api.github.com/users/'+account+'/repos?type=owner&sort=created&direction=desc&per_page=100&page='+page
    const response=await fetch(url,{credentials:'omit',cache:'no-cache',signal:controller.signal})
    if(!response.ok)throw Error('GitHub HTTP '+response.status)
    const batch=await response.json()
    if(!Array.isArray(batch))throw Error('Invalid GitHub response')
    rows.push(...batch)
    if(batch.length<100)break
   }finally{clearTimeout(timeout)}
  }
  generated=await artwork
  const repos=normalize(rows)
  try{localStorage.setItem(cacheKey,JSON.stringify({savedAt:Date.now(),rows:repos}))}catch{}
  installRepos(repos)
 }catch(err){
  console.warn('GitHub refresh unavailable. Keeping the last complete gallery.',err.message)
 }finally{loading=false}
}
function startSync(){
 refreshRepos()
 setInterval(refreshRepos,refreshPeriod)
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&Date.now()-checkedAt>=refreshPeriod)refreshRepos()
 })
 window.addEventListener('online',refreshRepos)
}
