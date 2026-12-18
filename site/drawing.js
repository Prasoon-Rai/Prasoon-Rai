// Each illustration is a stack of screen-printed shapes. No executable model output.
const shapeTypes=['polygon','line','ellipse','ring','stripes']
function validatePrint(print){
 const exact=(obj,fields)=>obj&&Object.keys(obj).length===fields.length&&fields.every(k=>Object.hasOwn(obj,k))
 if(!exact(print,['caption','layers'])||typeof print.caption!=='string'||!/^[A-Za-z0-9][A-Za-z0-9 &+./-]{0,17}$/.test(print.caption)
  ||!Array.isArray(print.layers)||print.layers.length<4||print.layers.length>50)throw Error('Invalid print')
 if(!print.layers.some(layer=>layer.ink===true))throw Error('Missing ink')
 for(const layer of print.layers){
  const {shape,ink,points,width}=layer
  if(!exact(layer,['shape','ink','points','width'])||!shapeTypes.includes(shape)||typeof ink!=='boolean'||
    !Number.isInteger(width)||width<1||width>48||!Array.isArray(points)||points.length%2||
    points.length>48||points.length<(shape==='polygon'?6:4)||
    !points.every(n=>Number.isInteger(n)&&n>=-500&&n<=1000))throw Error('Invalid layer')
  if(['ellipse','ring','stripes'].includes(shape)&&(points.length!==4||points[2]<=0||points[3]<=0))throw Error('Invalid size')
 }
 return print
}
function drawGenerated(c,design,black,paper){
 c.translate(16,224)
 c.lineJoin='round'
 for(const {shape,points,ink,width} of design.layers){
  c.fillStyle=c.strokeStyle=ink?black:paper
  c.lineWidth=width
  const [x,y,w,h]=points
  c.beginPath()
  if(shape==='stripes'){
   for(let i=0;i<h;i+=width*2)c.fillRect(x,y+i,w,Math.min(width,h-i))
   continue
  }
  if(shape==='ellipse'||shape==='ring')c.ellipse(x,y,w,h,0,0,2*Math.PI)
  else{
   c.moveTo(x,y)
   for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  }
  if(shape==='line'||shape==='ring')c.stroke()
  else c.fill()
 }
}
function readPublished(records,originalIds){
 const publicPrints={}
 for(const [id,record] of Object.entries(records)){
  if(!/^[1-9][0-9]*$/.test(id)||originalIds.has(id))throw Error('Invalid repository ID')
  if(record.print)validatePrint(record.print)
  if(record.released===true&&Number.isSafeInteger(record.seen))publicPrints[id]=record.print||null
 }
 return publicPrints
}
if(typeof module!=='undefined')module.exports={shapeTypes,validatePrint,drawGenerated,readPublished}
