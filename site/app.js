const filmEl=$('#film'),cue=$('.cue')
function resize(){
 w=$('main').clientWidth;h=$('main').clientHeight
 ripples.length=0
 const d=min(2,devicePixelRatio,2050/w)
 cloud.canvas.width=Math.round(w*d);cloud.canvas.height=Math.round(h*d)
 cloud.setTransform(d,0,0,d,0,0)
 x=tx=w*.51;y=ty=h*.51;force=true
}
function grain(){
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d'),p=ctx.createImageData(512,512),r=random(927)
 for(let k=0;k<p.data.length;k+=4){
  const v=r()*255
  p.data[k]=p.data[k+1]=p.data[k+2]=v;p.data[k+3]=255
 }
 ctx.putImageData(p,0,0)
 $('#noise').style.backgroundImage='url('+c.toDataURL()+')'
}
const themeButton=$('#theme')
function displayTheme(){
 const label=nightMode?'Switch to light mode':'Switch to dark mode'
 themeButton.title=label
 themeButton.setAttribute('aria-label',label)
 document.documentElement.dataset.theme=nightMode?'dark':'light'
 canvasPaper=getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()
 $('meta[name="theme-color"]').content=canvasPaper
 force=true
}
themeButton.onclick=()=>{
 nightMode=!nightMode
 displayTheme()
 try{localStorage.setItem('portfolio:theme',document.documentElement.dataset.theme)}catch{}
}
displayTheme()
function updatePause(){
 $('#pause path').setAttribute('d',pause?'M5 2L18 10L5 18Z':'M5 3h3v14H5zM12 3h3v14h-3z')
 $('#pause').setAttribute('aria-label',pause?'Play motion':'Pause motion')
 document.body.classList.toggle('paused',pause)
 if(pause){speed=vertical=0;if(spinAim)orientation=spinAim;spinAim=null}
 force=true
}
$('#pause').onclick=()=>{pause=!pause;updatePause()}
reduced.onchange=e=>{pause=e.matches;updatePause()}
function pointer(e){
 if(view)return
 tx=e.clientX;ty=e.clientY
 if(!drag&&e.pointerType!=='touch')cloud.canvas.style.cursor=onFlower(tx,ty)?'pointer':''
 if(drag&&drag.pointerId===e.pointerId){
  const dx=tx-drag.x,dy=ty-drag.y
  drag.moved ||= Math.hypot(dx,dy)>6
  if(drag.moved){
   const factor=1/min(w*.35,h*.31)
   const rx=(tx-drag.lastX)*factor,ry=(ty-drag.lastY)*factor
   const rate=1000/max(12,e.timeStamp-drag.time)
   spin(rx,ry)
   speed=.6*speed+.4*clamp(rx*rate,-7,7)
   vertical=.6*vertical+.4*clamp(ry*rate,-7,7)
   drag.lastX=tx;drag.lastY=ty;drag.time=e.timeStamp
  }
 }
 force=true
}
window.onpointermove=pointer
filmEl.onpointerdown=e=>{
 if(view||!e.isPrimary||e.button!==0||!ready)return
 speed=vertical=0;spinAim=null;focusId=-1
 drag={flower:e.target===cloud.canvas&&onFlower(e.clientX,e.clientY),pointerId:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,time:e.timeStamp,id:e.target.dataset.id,origin:e.target.getBoundingClientRect()}
 force=true;filmEl.setPointerCapture(e.pointerId)
}
filmEl.onpointerup=e=>{
 if(!drag||drag.pointerId!==e.pointerId)return
 const {id,moved,time}=drag
 if(!moved&&id!=null)showProject(+id,1,drag.origin)
 else if(!moved&&drag.flower&&hypot(e.clientX-drag.x,e.clientY-drag.y)<8)scatterInk(drag.x,drag.y)
 if(pause||e.timeStamp-time>140)speed=vertical=0
 drag=null;hover=-1;force=true
}
filmEl.onpointercancel=()=>{drag=null;speed=vertical=0;force=true}
filmEl.onlostpointercapture=()=>{if(drag)filmEl.onpointercancel()}
filmEl.onpointerover=e=>{
 const next=e.target.dataset.id==null?-1:+e.target.dataset.id
 if(next!==hover&&next>=0&&!drag)note(next)
 hover=next;force=true
}
filmEl.onpointerleave=()=>{hover=-1;force=true}
filmEl.onwheel=e=>{
 if(e.ctrlKey||view)return
 e.preventDefault();spinAim=null;focusId=-1
 const delta=(e.deltaY+e.deltaX)*(e.deltaMode===1?16:1)
 if(!pause)speed=clamp(speed-delta*.012,-8,8)
 else spin(-delta*.003,0)
 force=true
},{passive:false}
window.onkeydown=e=>{
 if(e.key==='Escape'){closeView();return}
 if(!ready||!works.length||e.metaKey||e.ctrlKey||e.altKey)return
 if(view==='catalog')return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  const direction=e.key==='ArrowRight'?1:-1
  if(view==='reader'){step(direction);return}
  centerTicket(wrap((focusId>=0?focusId:front)+direction))
  filmEl.focus({preventScroll:true})
 }else if(e.key==='Enter'&&!view&&[document.body,filmEl].includes(document.activeElement)){
  e.preventDefault()
  showProject(focusId>=0?focusId:front)
 }
}
let lastPrint=0
function draw(now){
 requestAnimationFrame(draw)
 if(pendingRepos&&!view&&!drag)installRepos(pendingRepos)
 if(!ready||document.hidden||((pause||view)&&!force&&!ripples.length))return
 const dt=pause?0:clamp((now-prev)*.001,0,.04)
 prev=now;t+=dt;force=false
 if(!pause){x+=(tx-x)*.135;y+=(ty-y)*.135}
 film(w,h,t,dt,x,y)
 const active=focusId>=0?focusId:hover
 const label=!works.length?'No public repositories':active<0||drag?'Drag to rotate':works[active].name+' ↗'
 if(cue.textContent!==label)cue.textContent=label
 if(lastPrint!==front&&!view&&(drag||abs(speed)>.25||spinAim!=null))note(front)
 lastPrint=front
}
window.onresize=resize
resize();grain();updatePause()
Promise.allSettled([document.fonts.load('44px Anton'),document.fonts.load('900 44px DM')]).then(()=>{
 installRepos(initialRepos());ready=true;requestAnimationFrame(draw);startSync()
})
