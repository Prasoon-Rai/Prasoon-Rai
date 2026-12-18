// Faceted screen print. Paths use the original 1584 x 990 sketch coordinates.
const coal='#0c0b07',cream='#fff4d8',lime='#d9fd09',gold='#ffc807'
let nightMode=document.documentElement.dataset.theme==='dark',canvasPaper=gold
const ripples=[],silhouettes=[]
const dotPaper=document.createElement('canvas')
dotPaper.width=dotPaper.height=24
const dots=dotPaper.getContext('2d')
dots.fillStyle=coal
for(let j=0;j<=2;j++)for(let i=0;i<=2;i++){
 dots.beginPath();dots.arc(i*24+(j%2?12:0),j*12,4.1,0,TAU);dots.fill()
}
const screen=cloud.createPattern(dotPaper,'repeat')
screen.setTransform(new DOMMatrix().scale(.34))
function panel(outline,facets){
 const path=new Path2D(outline)
 return {path,facets:facets.map(([color,d])=>[color,new Path2D(d)])}
}
const petals=[
 panel('M52 545L-187 423L-255 248L-192 189L-80 244L-20 292Z',[
  [lime,'M-173 330L-20 292L52 545Z'],[coal,'M-170 421L-92 358L52 545Z']]),
 panel('M50 539L-85 407L-110 268L-62 153L66 126L142 201L161 307L112 448Z',[
  [lime,'M52 536L-52 287L84 231L142 201L161 307Z'],
  [screen,'M-55 151L85 231L-64 290Z'],
  [coal,'M52 536L96 290L142 201L99 359Z'],
  [screen,'M52 536L77 278L142 201Z'],
  [gold,'M66 126L84 231L142 201Z'],
  [coal,'M50 539L-74 325L21 420Z M65 125L86 231L83 230Z M-52 287L84 231L-10 275Z']]),
 panel('M47 532L204 411L335 399L396 472L360 573L245 621L157 613Z',[
  [screen,'M46 531L204 411L335 399L245 468Z'],
  [lime,'M47 532L248 463L360 573L221 542Z'],
  [coal,'M45 530L251 487L137 533L258 556Z M221 542L245 621L237 559Z']]),
 panel('M43 528L161 278L239 239L297 249L340 308L327 371L265 431L148 486Z',[
  [screen,'M296 247L341 303L327 372L232 344Z'],
  [lime,'M45 529L232 344L327 371L187 404Z'],
  [coal,'M45 529L188 403L132 464L225 421Z M160 280L240 239L217 268L237 243Z M232 344L327 371L236 349Z'],
  [screen,'M155 482L170 443L286 406Z']]),
 panel('M50 532L191 594L242 701L202 802L108 910L-25 858L-102 733Z',[
  [lime,'M50 532L117 713L202 802L108 910L-25 858Z'],
  [coal,'M50 532L191 594L243 702L117 611Z M202 802L174 735L118 611L192 695Z M50 532L118 710L95 679Z'],
  [screen,'M50 533L121 713L-12 751Z M-25 858L108 909L50 783Z'],
  [coal,'M-11 751L119 710L74 733Z M-27 860L119 710L-13 848Z M108 910L202 802L165 819Z']]),
 panel('M52 531L-49 731L-134 753L-209 695L-230 595L-120 513Z',[
  [lime,'M52 531L-145 645L-119 509Z'],[coal,'M52 531L-177 678L-15 606Z']])
]
const leafA=panel('M1200 559L1258 393L1331 231L1432 164L1608 121L1560 286L1462 415L1334 448Z',[
 [lime,'M1200 559L1430 283L1432 164L1608 121L1560 286Z'],
 [screen,'M1432 164L1608 121L1430 283Z'],
 [coal,'M1200 559L1337 374L1608 121L1519 258L1382 319Z M1334 448L1518 258L1462 415Z M1331 231L1430 283L1346 243Z'],
 [screen,'M1334 448L1382 319L1518 258Z'],
 [coal,'M1432 164L1430 285L1427 239Z M1462 415L1560 286L1530 309Z']])
const leafB=panel('M1193 880L1318 688L1458 564L1636 474L1570 610L1438 680L1322 733Z',[
 [lime,'M1193 880L1318 688L1458 564L1490 646L1320 739Z'],
 [coal,'M1193 880L1318 688L1442 641L1328 728Z M1377 698L1555 560L1458 664Z M1458 564L1490 646L1468 601Z'],
 [screen,'M1318 688L1458 564L1438 653Z M1458 664L1570 610L1636 474Z']])
const leafC=panel('M1082 903L1280 806L1463 742L1625 689L1510 813L1392 861L1254 860Z',[
 [lime,'M1082 903L1280 806L1463 742L1254 860Z'],
 [coal,'M1082 903L1280 806L1254 860Z M1260 851L1463 742L1625 689L1451 798Z M1392 861L1510 813L1431 823Z'],
 [screen,'M1254 860L1451 798L1392 861Z']])
function stamp(shape,angle,cx,cy){
 const c=cloud
 c.save();c.translate(cx,cy);c.rotate(angle);c.translate(-cx,-cy)
 const inverse=c.getTransform().inverse()
 silhouettes.push({inverse,path:shape.path})
 c.fillStyle=cream;c.fill(shape.path)
 c.save();c.clip(shape.path)
 for(const [color,path] of shape.facets){c.fillStyle=color;c.fill(path)}
 c.restore();c.strokeStyle=coal;c.lineWidth=4.7;c.lineJoin='round';c.stroke(shape.path)
 c.restore()
}
const throat=new Path2D('M54 565L-35 528L9 524L-41 453L26 501L16 422L48 502L94 399L75 492L166 417L97 503L193 482L110 524L179 543L99 549L128 592Z')
function blossom(sec){
 petals.forEach((petal,i)=>stamp(petal,.021*sin(.85*sec+i*1.4),50,531))
 const c=cloud
 c.fillStyle=coal;c.fill(throat)
 c.save();c.translate(50,532);c.rotate(-.115+.025*sin(sec*.9));c.translate(-50,-532)
 c.strokeStyle=coal;c.lineWidth=8
 c.beginPath();c.moveTo(49,536);c.quadraticCurveTo(106,403,203,336);c.stroke()
 for(let i=0;i<6;i++){
  const x=103+17*i,y=427-19*i+.94*(i-3)**2
  for(let side=0;side<2;side++){
   const u=x+(side?30:0),v=y+(side?6:-34),r=6+i*.8
   c.beginPath();c.lineWidth=4.7;c.moveTo(x-3,y+6);c.lineTo(u,v);c.stroke()
   c.beginPath()
   for(let j=0;j<8;j++){const a=PI*(j+.5)/4;c.lineTo(u+r*cos(a),v+r*sin(a))}
   c.fill()
  }
 }
 c.restore()
}
function onFlower(px,py){
 const p=new DOMPoint(px*cloud.canvas.width/w,py*cloud.canvas.height/h)
 return silhouettes.some(({path,inverse,stroke})=>{
  const pos=p.matrixTransform(inverse)
  if(stroke){hitContext.lineWidth=stroke;return hitContext.isPointInStroke(path,pos.x,pos.y)}
  return hitContext.isPointInPath(path,pos.x,pos.y)
 })
}
const hitContext=document.createElement('canvas').getContext('2d')
function botanicalArt(sec){
 const c=cloud,phone=w/h<.95
 c.clearRect(0,0,w,h)
 silhouettes.length=0
 const s=phone?min(w/850,h/2490):min(w/1260,h/990)
 const ax=phone?w*.10:50*s,ay=phone?h*.264:h*.535
 const scale=phone?min(w/740,h/1500):s
 const bx=w-384*scale,by=h*(phone?.844:.881)
 const drift=sin(sec*.79),lift=cos(sec*.68)
 const startX=ax+drift*5*s,startY=ay+lift*7*s
 const endX=bx+cos(sec*.77)*4*s,endY=by+sin(sec*.68)*7*s
 const stem=new Path2D()
 stem.moveTo(startX,startY)
 if(phone)stem.bezierCurveTo(w*.42,h*.46,-w*.25,h*.87,endX,endY)
 else stem.bezierCurveTo(w*.16,h*.99,w*.53,h*.94,endX,endY)
 stem.bezierCurveTo(endX+103*scale,endY-84*scale,endX-38*scale,endY-240*scale,endX+84*scale,endY-417*scale)
 c.strokeStyle=nightMode?lime:coal;c.lineWidth=19*s;c.lineCap='round';c.stroke(stem)
 silhouettes.push({path:stem,inverse:c.getTransform().inverse(),stroke:c.lineWidth})
 c.save();c.translate(startX,startY);c.scale(s,s);c.rotate(.015*sin(sec*.78));c.translate(-50,-532)
 blossom(sec);c.restore()
 c.save();c.translate(endX,endY)
 c.scale(scale,scale);c.translate(-1200,-880)
 stamp(leafA,.023*sin(sec*.69),1200,559)
 stamp(leafB,.018*sin(sec*.79+2),1193,880)
 stamp(leafC,.031*sin(sec*.82+1),1082,903)
 c.restore()
}

// Sample only the transparent botanical layer, once per tap. The wave follows
// the printed silhouette, with dense type where the original ink was darkest.
function scatterInk(px,py){
 botanicalArt(t)
 const d=cloud.canvas.width/w,step=clamp(Math.round(min(w,h)*.014),9,16)
 const radius=clamp(min(w,h)*.135,68,160)
 const r=Math.ceil((radius+step)*d)
 const {data,width}=cloud.getImageData(Math.round(px*d)-r,Math.round(py*d)-r,r*2,r*2)
 const cells=[],rnd=random(Math.floor(px*859+py*79))
 for(let j=-Math.ceil(radius/step);j<=radius/step;j++){
  for(let i=-Math.ceil(radius/(step*.76));i<=radius/(step*.76);i++){
   const x=i*step*.76,y=j*step,dist=hypot(x,y)/radius
   if(dist>1)continue
   const k=4*((r+Math.round(y*d))*width+r+Math.round(x*d))
   if(data[k+3]<128)continue
   const alphabet=data[k]<120?'@%&#MW8':data[k+2]<100?'01=+*/<>':'*;:+?{}()'
   cells.push({x,y,alphabet,dist,seed:rnd()})
  }
 }
 if(!cells.length)return
 if(ripples.length>=4)ripples.shift()
 ripples.push({px,py,step,cells,start:performance.now()})
 force=true
}
function drawBotanical(sec){
 botanicalArt(sec)
 if(!ripples.length)return
 const c=cloud,now=performance.now()
 c.save();c.textAlign='center';c.textBaseline='middle'
 for(let i=ripples.length-1;i>=0;i--){
  const {px,py,step,cells,start}=ripples[i]
  const age=(now-start)/1000,still=reduced.matches||pause
  if(age>(still?1.1:2.35)){ripples.splice(i,1);continue}
  c.font='900 '+step+'px Menlo,Consolas,monospace'
  const tick=still?0:Math.floor(age*9)
  for(const {x,y,alphabet,dist,seed} of cells){
   const phase=age-.34*dist-.12*seed
   const fade=still?1:clamp(min(phase*7,(2.26-age-.5*dist-.16*seed)*5),0,1)
   if(!fade)continue
   const left=px+x,top=py+y
   c.globalAlpha=fade
   c.fillStyle=canvasPaper
   c.fillRect(left-step*.38-.5,top-step*.5-.5,step*.76+1,step+1)
   c.fillStyle=nightMode?lime:coal
   const glyph=alphabet[(Math.floor(seed*113)+tick)%alphabet.length]
   const shift=still?0:sin(age*5-dist*6+seed)*step*.16
   c.fillText(glyph,left,top+shift+.5)
  }
 }
 c.restore()
}
