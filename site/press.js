const $=selector=>document.querySelector(selector)
const {sin,cos,abs,min,max,hypot,atan2,exp,PI}=Math,TAU=2*PI
const clamp=(v,l,h)=>min(h,max(l,v))
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
const stocks=['#e3ebeb','#ff5320','#c5b6fe','#ff8daa','#ff8044','#c1bfd1','#84cfff','#ff9bbb','#b9ccf6','#ff6338','#f1e7bf']
const colorFor=i=>stocks[works[i].id%stocks.length]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let pause=reduced.matches,ready=false,w,h,x,y,tx,ty,t=.4,prev=0,force=true
let selected=-1,view=''
const tiles=new Map()
const prints=[],cloud=$('#cloud').getContext('2d')
let flare=0,speed=0,drag=null,hover=-1,spinAim=null
function ticket(i){
 const repo=works[i],rnd=random(repo.id)
 const page=document.createElement('canvas'),c=page.getContext('2d')
 const design=repo.print
 const [theme,caption]=design?['custom',design.caption]:editionFor(repo)
 const W=520,H=760
 page.width=W;page.height=H
 const tone=colorFor(i)
 const black='#10100f'
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const circle=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function type(s,x,y,font,color=black,spacing=0){
  c.fillStyle=color;c.font=font;c.letterSpacing=spacing+'px';c.fillText(s,x,y)
 }
 rect(0,0,W,H,tone)
 rect(0,0,W,58,black)
 type('P/R  —  LIVERPOOL, UK',18,38,'bold 19px Menlo,monospace',tone)
 c.textAlign='right'
 type(serial(i+1)+'/'+serial(works.length),500,38,'bold 18px Menlo,monospace',tone)
 c.textAlign='left'
 // Keep the real repository name, breaking long headings at a word boundary.
 const title=repo.name
 const rows=title.length>15?2:1
 let cut=Math.ceil(title.length/2)
 if(rows===2)for(let k=0;k<=Math.ceil(title.length*.26);k++){
  const split=[cut-k,cut+k].find(j=>/[-_.]/.test(title[j-1])||/[a-z][A-Z]/.test(title.slice(j-1,j+1)))
  if(split){cut=split;break}
 }
 const lines=rows===1?[title]:[title.slice(0,cut),title.slice(cut)]
 lines.forEach((line,j)=>{
  const font=(rows===1?134:68)+'px Anton'
  c.save();c.font=font;c.translate(13,rows===1?199:129+j*73)
  c.scale(490/c.measureText(line).width,1)
  type(line,0,0,font);c.restore()
 })
 c.save();c.beginPath();c.rect(16,224,488,390);c.clip()
 if(design)drawGenerated(c,design,black,tone)
 else if(theme==='terrain'){
  // Ridge line made of successive noisy elevation contours.
  rect(16,224,488,390,black);circle(350,338,89,tone)
  for(let j=0;j<118;j++){
   c.beginPath();c.moveTo(-15,650)
   for(let x=-15;x<=535;x++){
    let u=x+j*.66,y=427+j*2.34-157*exp(-((u-210)**2)/4510)-72*exp(-((u-365)**2)/2000)
    for(let f=1;f<=64;f*=2)y+=21/f*sin(u*f*.056+j*.09*f+.62*sin(u*f*.014))
    c.lineTo(x,y)
   }
   c.lineTo(535,660);c.fillStyle=black;c.fill();c.lineWidth=1.4;c.strokeStyle=tone;c.stroke()
  }
 }else if(theme==='hole'){
  c.translate(261,422);c.rotate(-.35)
  for(let j=0;j<100;j++){
   c.rotate(.056);c.beginPath();c.ellipse(j*.63,0,60+j*2.7,43+j*1.31,0,0,TAU)
   c.lineWidth=2.1;c.strokeStyle=black;c.stroke()
  }
  circle(0,0,58,black);circle(0,0,8,tone)
 }else{
  illustrate(c,repo,theme,black,tone,rnd)
 }
 c.restore()
 type(caption.toUpperCase(),18,649,'bold 21px Menlo,monospace')
 c.textAlign='right'
 type((repo.language||'SOURCE').toUpperCase(),502,649,'bold 20px Menlo,monospace')
 c.textAlign='left'
 c.strokeStyle=black;c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.moveTo(0,668);c.lineTo(520,668);c.stroke()
 for(let x=18;x<220;x+=2+rnd()*6)rect(x,685,rnd()*4+1,58,black)
 type('Prasoon Rai',255,735,'900 44px DM',black,-3)
 const data=c.getImageData(0,0,W,H),p=data.data
 for(let k=0;k<p.length;k+=4){
  const a=(rnd()+rnd()-1)*53+(rnd()>.991?90:0)
  for(let j=0;j<3;j++)p[k+j]+=a
 }
 c.putImageData(data,0,0)
 return page
}
// Fibonacci spacing distributes the posters over a sphere without seams at the poles.
// Rotate the sphere independently of the tickets so the lettering stays upright.
const maxVisible=48
const points=[]
let orientation=[1,0,0,0],vertical=0,front=0,focusId=-1
function tile(id){
 if(!tiles.has(id)){
  tiles.set(id,ticket(id))
  if(tiles.size>maxVisible+6){
   for(const key of tiles.keys()){
    if(key!==id&&!prints.some(p=>p.repo===key)){tiles.delete(key);break}
   }
  }
 }
 return tiles.get(id)
}
function bindPrint(el,id){
 el.repo=id
 el.dataset.id=id
 el.getContext('2d').drawImage(tile(id),0,0)
 el.bent=false;el.lift=0
}
function loadPrints(){
 roll.replaceChildren()
 prints.length=points.length=0;tiles.clear()
 const count=works.length
 for(let i=0;i<count;i++){
  const lat=1-2*(i+.5)/count
  const radius=Math.sqrt(1-lat*lat)
  const u=i*PI*(3-Math.sqrt(5))
  const id=wrap(i-Math.floor(count/2))
  points[id]={id,x:radius*sin(u),y:lat,z:radius*cos(u)}
 }
 for(let j=0;j<min(count,maxVisible);j++){
  const el=document.createElement('canvas')
  el.width=520;el.height=760;el.className='print'
  bindPrint(el,j)
  roll.append(el);prints.push(el)
 }
 orientation=[1,0,0,0];front=0;focusId=-1;vertical=0
 if(count)centerTicket(0,true)
 focusId=-1
}
function unit(q){
 const l=hypot(...q)
 return q.map(v=>v/l)
}
function rotateBy(q){
 const [a,b,c,d]=q,[r,i,j,k]=orientation
 orientation=unit([a*r-b*i-c*j-d*k,b*r+a*i-d*j+c*k,c*r+d*i+a*j-b*k,d*r-c*i+b*j+a*k])
}
function spin(dx,dy){
 const angle=hypot(dx,dy)
 if(angle<1e-7)return
 const factor=sin(angle/2)/angle
 rotateBy([cos(angle/2),-dy*factor,dx*factor,0])
}
function project(p){
 const [a,b,c,d]=orientation
 const i=2*(c*p.z-d*p.y),j=2*(d*p.x-b*p.z),k=2*(b*p.y-c*p.x)
 p.X=p.x+a*i+c*k-d*j
 p.Y=p.y+a*j+d*i-b*k
 p.Z=p.z+a*k+b*j-c*i
}
function centerTicket(id,instant=false){
 const p=points[id]
 project(p)
 // Shortest rotation from the chosen poster's normal to the viewer.
 const target=p.Z<-.999999?[0,0,1,0]:unit([1+p.Z,p.Y,-p.X,0])
 const original=orientation
 rotateBy(target)
 if(!instant&&!pause){
  spinAim=orientation;orientation=original
 }else spinAim=null
 focusId=id;hover=-1;speed=vertical=0;force=true
}
function sky(w,h,t,x,y,r){
 cloud.fillStyle='#0b0a07'
 cloud.fillRect(0,0,w,h)
 cloud.save()
 cloud.translate(w*.5+(x-w*.5)*.05,h*.485+(y-h*.5)*.05)
 cloud.rotate(-.36+.1*cos(t*.35))
 function wash(dx,dy,rx,ry,stops){
  cloud.save();cloud.translate(dx,dy);cloud.scale(rx,ry)
  const grad=cloud.createRadialGradient(0,0,0,0,0,1)
  stops.forEach(([d,color])=>grad.addColorStop(d,color))
  cloud.fillStyle=grad;cloud.fillRect(-1,-1,2,2);cloud.restore()
 }
 const span=max(w*.69,r*2.6)
 wash(0,0,span,r*(1.28+.18*sin(t*.62)),[[0,'#fffac0'],[.26,'#ffe51b'],[.51,'#c79b00'],[.76,'#483207'],[1,'#0b0a0700']])
 cloud.restore()
}
function film(w,h,t,dt,x,y){
 const phone=w/h<.95
 const radius=min(w*(phone?.329:.323),h*(phone?.267:.281))
 const count=prints.length
 const width=radius*clamp(3.06/Math.sqrt(count||1),.44,.71)
 const grabbed=drag&&!view?1:0
 flare+=(grabbed-flare)*(pause?1:1-exp(-dt*(grabbed?11:8)))
 // Spread centres 75% farther apart on wide screens. Reserve room for the
 // edge posters at peak perspective, including the extra reach while dragging.
 const reach=radius*(1+(phone?.17:.235)*flare)
 const spread=phone||w<=920?1:clamp((w*.49-width*.56)/(reach*1.098*1.034),1,1.75)
 if(!drag&&!view&&!pause){
  if(spinAim){
   const amount=1-exp(-dt*9)
   orientation=unit(orientation.map((v,i)=>v+(spinAim[i]-v)*amount))
   if(orientation.reduce((d,v,i)=>d+abs(v-spinAim[i]),0)<.0005){
    orientation=spinAim;spinAim=null
   }
  }else if(focusId<0){
   const glide=hover<0?1:.12
   speed*=exp(-dt*3.7);vertical*=exp(-dt*3.7)
   spin((speed+.31*glide)*dt,(vertical+.127*sin(t*.61)*glide)*dt)
  }
 }
 sky(w,h,t,x,y,radius)
 if(!count)return
 points.forEach(project)
 const ordered=points.slice().sort((a,b)=>b.Z-a.Z)
 front=ordered[0].id
 // On larger profiles only the nearest posters need a canvas. Every repository
 // retains a position, including while occluded on the far side.
 if(count<points.length){
  const entering=new Set(ordered.slice(0,count).map(p=>p.id))
  const free=prints.filter(el=>!entering.delete(el.repo))
  for(const id of entering)bindPrint(free.pop(),id)
 }
 for(const el of prints){
  const id=el.repo,p=points[id]
  const active=!drag&&!view&&(focusId>=0?focusId===id:hover===id)
  el.lift+=(Number(active)-el.lift)*(pause?1:1-exp(-dt*11))
  const perspective=1/(1-.25*p.Z)
  const distance=reach*perspective
  const px=p.X*distance*1.098*spread,py=p.Y*distance-(phone?.013:0)*h
  const size=width*perspective*(1+.22*el.lift-.10*flare)
  const strength=pause?0:el.lift*.58+.36*flare
  if(strength>.01||el.bent){
   el.bent=strength>.01;flex(el,tile(id),strength,t+id)
  }
  el.style.width=width+'px';el.style.height=width*760/520+'px'
  el.style.zIndex=String(Math.round(1200+1000*p.Z+el.lift*2200))
  el.style.transform='translate(-50%,-50%) translate3d('+px+'px,'+py+'px,0) scale('+size/width+')'
  el.style.filter='brightness('+min(1.12,.83+.21*p.Z+.19*el.lift)+')'
 }
}
// Slice the letterpress ink vertically so the baseline can flow while the paper bends.
function liquid(ctx,src,y0,height,depth,phase,focus){
 const width=src.width
 for(let u=0;u<width;u+=4){
  const f=u/width
  const wave=.5+.25*sin(19*f+phase)+.16*cos(34*f-phase)+.09*cos(56*f+phase)
  const drip=depth*wave**2*(.35+.65*exp(-((f-focus)**2)*15))
  ctx.drawImage(src,u,y0,4,height,u,y0,4.2,height+drip)
 }
}
function flex(el,src,amount,time){
 const ctx=el.getContext('2d')
 if(!el.bent){ctx.drawImage(src,0,0);return}
 ctx.clearRect(0,0,520,760)
 ctx.drawImage(src,0,0,520,668,0,0,520,668)
 liquid(ctx,src,58,160,88*amount,time*4,.48+.28*sin(time*2))
 const ratio=1-.39*min(1,amount)*(.7+.3*sin(time*4))
 ctx.drawImage(src,0,668,520,92,0,668,520,92*ratio)
 const shade=ctx.createLinearGradient(0,668,0,668+92*ratio)
 shade.addColorStop(0,'rgba(0,0,0,'+(.8*(1-ratio))+')')
 shade.addColorStop(1,'rgba(0,0,0,0)')
 ctx.fillStyle=shade;ctx.fillRect(0,668,520,92*ratio)
}
