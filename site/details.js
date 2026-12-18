const layer=$('#layer'),reader=$('#reader'),catalog=$('#catalog'),paper=$('#paper'),roll=$('#roll')
let savedFocus,foldId=0,swipe=null
const noMotion=()=>pause||reduced.matches
function motion(node,frames,ms=550,ease='cubic-bezier(.2,.75,.18,1)'){
 if(!noMotion())node.animate(frames,{duration:ms,easing:ease})
}
function setView(mode){
 if(!view)savedFocus=document.activeElement
 filmEl.inert=true
 view=mode
 layer.hidden=false
 layer.scrollTop=0
 reader.hidden=mode!=='reader'
 catalog.hidden=mode!=='catalog'
 document.body.classList.add('viewing')
 $('#index').setAttribute('aria-expanded','true')
 $('#index').firstChild.nodeValue='Close '
 hover=-1;drag=null;speed=vertical=0;spinAim=null;force=true
}
function closeView(){
 if(!view)return
 foldId++
 view='';layer.hidden=true;filmEl.inert=false
 document.body.classList.remove('viewing')
 $('#index').setAttribute('aria-expanded','false')
 $('#index').firstChild.nodeValue='Index '
 if(savedFocus&&savedFocus!==document.body&&savedFocus.isConnected)savedFocus.focus({preventScroll:true})
 else $('#index').focus({preventScroll:true})
 motion(roll,[{transform:'scale(.56) rotate(-20deg)'},{transform:'scale(1) rotate(0deg)'}],680)
 note(selected);force=true
}
function showIndex(){
 foldId++
 setView('catalog')
 motion(catalog,[{transform:'translateY(8%) rotate(-6deg) scale(.88)',opacity:0},{transform:'none',opacity:1}],420)
 catalog.focus({preventScroll:true})
 note(0)
}
function fold(src,direction,origin){
 const token=++foldId
 paper.replaceChildren()
 const leaves=Array.from({length:6},(_,i)=>{
  const node=document.createElement('canvas')
  node.width=520;node.height=128
  node.getContext('2d').drawImage(src,0,i*760/6,520,760/6,0,0,520,128)
  paper.append(node)
  return node
 })
 // Keep the hinges joined by accumulating each panel's projected height and depth.
 const start=performance.now()
 const frame=now=>{
  if(token!==foldId)return
  const q=noMotion()?1:clamp((now-start)/800,0,1)
  const size=paper.clientHeight/6
  let dy=0,dz=0
  for(let j=0;j<6;j++){
   const a=1.38*(1-clamp(q*1.37-j*.073,0,1))**2*(j%2?-1:1)
   const pane=leaves[j]
   pane.style.transform='translate3d(0,'+dy+'px,'+dz+'px) rotateX('+a+'rad)'
   pane.style.filter='brightness('+(1-abs(sin(a))*(j%2?.64:.15))+')'
   dy+=size*cos(a);dz+=size*sin(a)
  }
  if(q<1)requestAnimationFrame(frame)
  else{
   // Replace the articulated panels with the original print at rest.
   const flat=leaves[0]
   flat.height=760
   flat.getContext('2d').drawImage(src,0,0)
   flat.style.cssText='height:100%'
   paper.replaceChildren(flat)
  }
 }
 frame(start)
 const rect=paper.getBoundingClientRect()
 const dx=origin?origin.left-rect.left:direction*rect.width*.92
 const dy=origin?origin.top-rect.top:-rect.height*.65
 motion(paper,[{transform:'translate('+dx+'px,'+dy+'px) rotate('+(direction*40)+'deg) scale(.57)',opacity:.4},{transform:getComputedStyle(paper).transform,opacity:1}],660)
}
function showProject(id,dir=1,origin=null){
 if(!ready||!works.length)return
 const n=wrap(id)
 const {name,language,description}=works[n]
 const switching=view==='reader'
 if(switching&&!noMotion()){
  // Carry the last image into the next one as a fan of ink impressions.
  const rect=paper.getBoundingClientRect()
  for(let j=0;j<4;j++){
   const echo=document.createElement('canvas')
   echo.width=520;echo.height=760
   echo.getContext('2d').drawImage(tile(selected),0,0)
   echo.className='echo'
   Object.assign(echo.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'})
   document.querySelector('main').append(echo)
   const anim=echo.animate([{opacity:.63,transform:'none'},{opacity:0,transform:'translate('+(-dir*(90+50*j))+'%, -40%) rotate('+(-dir*(55+24*j))+'deg) scale(.28)'}],{duration:550+70*j,easing:'ease-out'})
   anim.onfinish=()=>echo.remove()
  }
 }
 selected=n
 setView('reader')
 centerTicket(n,true);focusId=-1
 $('#number').textContent='Print '+serial(n+1)+' / '+serial(works.length)
 $('#tech').textContent=language||'GitHub'
 $('#title').textContent=name
 $('#title').classList.toggle('long',name.length>16)
 $('#desc').textContent=description||''
 $('.repo').href='https://github.com/'+account+'/'+encodeURIComponent(name)
 reader.style.setProperty('--stock',colorFor(selected))
 fold(tile(selected),dir,origin)
 motion($('article'),[{transform:'rotateY(-80deg) scaleX(.46)',opacity:0},{transform:'none',opacity:1}],720)
 motion($('#title'),[{transform:'skewX(-20deg) scaleY(.3)',filter:'blur(9px)'},{transform:'none',filter:'blur(0)'}],630)
 motion(roll,[{transform:'rotate('+(-60*dir)+'deg) scale(1.5)'},{transform:'rotate(0deg) scale(1)'}],880)
 if(!switching)$('#back').focus({preventScroll:true})
 note(n,'open')
}
function step(direction){
 showProject(selected+direction,direction)
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#back').onclick=closeView
$('#index').onclick=()=>view?closeView():showIndex()
$('.logo').onclick=()=>view==='catalog'?closeView():showIndex()
layer.onclick=e=>{if(e.target===layer)closeView()}
reader.addEventListener('touchstart',e=>{swipe=e.touches[0]},{passive:true})
reader.addEventListener('touchend',e=>{
 if(!swipe)return
 const dx=swipe.clientX-e.changedTouches[0].clientX
 if(abs(dx)>55&&abs(dx)>abs(swipe.clientY-e.changedTouches[0].clientY)*1.5)step(Math.sign(dx))
 swipe=null
},{passive:true})
