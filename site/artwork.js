// Set a project's visual and print caption here. The GitHub name remains the title.
const editions=new Map([
 ['pico-2-w-cpp',['chip','Pico SDK']],
 ['meadow-house-repairs-linkedinLarpers',['house','Repair log']],
 ['chasinghorizon',['road','Endless runner']],
 ['OpenMediaPlayer',['vinyl','Media player']],
 ['pico3d',['terrain','Micro graphics']],
 ['PicoPaddleBall',['arcade','Pico arcade']],
 ['Pico-Morse',['morse','LED signals']],
 ['neetcode-submissions',['tree','Algorithms']],
 ['Prasoon-Rai',['donut','Whoami']],
 ['SlackBot',['branch','Git helper']],
 ['modihfy',['pixels','Pixel sorting']],
 ['fpp_demo',['cube','3D simulation']],
 ['BlackHoleSim',['hole','Gravity study']],
 ['Lights',['light','Lighting']],
 ['SimplePaddleBall',['pong','Paddle ball']],
 ['bable',['words','Babble']],
 ['Tik-Tac-Toe-game',['tictac','Minimax']],
 ['Cats-vs-Dogs',['pets','Classifier']],
 ['ml-graphy',['loss','Training curves']],
 ['Snake-Game',['snake','Snake']],
 ['Basic-Text-Generation',['type','Text generation']],
 ['Gender-Prediction-Model',['scatter','Synthetic data']],
 ['Object-Detection',['box','Object detection']],
 ['Roblox-Installer-Linux',['install','Linux installer']],
 ['Facial-Recognition',['scan','Face landmarks']],
 ['Basic-Question-Game',['quiz','Quiz']],
 ['Voice-Assistant',['wave','Voice assistant']],
 ['Python-Chatbot',['chat','Chatbot']]
])
const subjects=[
 [/morse/i,'morse','Morse code'],[/pico|microcontroller|embedded/i,'chip','Embedded'],
 [/3d|opengl|raylib|webgl/i,'cube','Graphics'],[/audio|voice|music/i,'wave','Audio'],
 [/media player|video/i,'vinyl','Media'],[/chat|bot\b/i,'chat','Messages'],
 [/vision|detection|opencv/i,'box','Vision'],[/graphic|pixel|image/i,'pixels','Pixels'],
 [/machine learning|classifier|neural|pytorch|tensorflow/i,'tree','Learning'],
 [/game|arcade/i,'arcade','Arcade'],[/graph|plot|metric/i,'loss','Graphs'],
 [/install|linux/i,'install','System'],[/text|language model/i,'type','Text']
]
const originals=new Map(snapshot.map(repo=>[repo.id,editions.get(repo.name)]))
function editionFor(repo){
 if(originals.get(repo.id))return originals.get(repo.id)
 const subject=subjects.find(([rule])=>rule.test(repo.name+' '+(repo.description||'')))
 return subject?subject.slice(1):['monogram','GitHub / Repo']
}

// Two inks, local coordinates, 488 × 390. All marks are rendered procedurally.
function illustrate(c,repo,theme,ink,paper,rnd){
 c.save()
 c.translate(260,419)
 const box=(x,y,w,h,color=ink)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function dot(x,y,r,color=ink){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()
 }
 function line(points,width=2,color=ink,closed=false){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  if(closed){c.closePath();c.fillStyle=color;c.fill()}
  else{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 }
 const shape=(points,color=ink)=>line(points,1,color,true)
 function text(s,x,y,size,color=ink,font='Anton'){
  c.font=size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)
 }
 const dark=()=>box(-245,-196,490,392)
 function mesh(step=24){
  dark()
  for(let i=-12;i<=12;i++)for(let j=-9;j<=9;j++)dot(i*step,j*step,1.25,paper)
 }
 function frame(x,y,w,h,k,col){
  box(x,y,w,k,col);box(x,y+h-k,w,k,col);box(x,y,k,h,col);box(x+w-k,y,k,h,col)
 }
 function corner(x,y,w,h,col){
  for(const i of [-1,1])for(const j of [-1,1]){
   const a=x+i*w,b=y+j*h
   line([[a-i*32,b],[a,b],[a,b-j*32]],6,col)
  }
 }
 switch(theme){
 case 'chip':{
  dark()
  for(let j=0;j<4;j++){
   c.rotate(PI/2)
   for(let i=-6;i<=6;i++){
    const x=i*14,y=-135-abs(i)*6
    line([[x,-88],[x,-115],[x*1.8,y],[x*1.8,y-18]],3,paper)
    dot(x*1.8,y-19,5,paper)
    box(x-4,-107,8,16,paper)
   }
  }
  box(-87,-87,174,174,paper);dot(-69,-68,6);text('C++',0,5,96)
  break
 }
 case 'house':{
  for(let j=0;j<19;j++){
   const k=1-j*.035
   line([[-210*k,165*k],[-210*k,-18*k],[0,-184*k],[210*k,-18*k],[210*k,165*k],[-210*k,165*k]],3)
  }
  c.rotate(.64);box(-15,-32,30,132);dot(0,92,23);dot(0,92,9,paper)
  dot(0,-31,38);box(-16,-76,32,47,paper)
  break
 }
 case 'road':{
  dark();dot(0,-45,115,paper)
  for(let y=-61;y<71;y+=14)box(-120,y,240,3+(y+61)/21)
  shape([[-245,60],[-245,-102],[-150,-31],[-123,-67],[-20,43],[110,-20],[156,-8],[244,-70],[245,60]])
  for(let i=-16;i<=16;i++)line([[i*3,40],[i*55,202]],2,paper)
  for(let i=0;i<13;i++)box(-245,39+i*i*1.07,490,2,paper)
  shape([[-23,39],[23,39],[201,197],[-201,197]])
  for(let i=0;i<5;i++)box(-2-i,48+7*i*i,4+i*2,4+i*5,paper)
  break
 }
 case 'vinyl':{
  dot(0,0,191)
  for(let i=77;i<190;i+=5){
   c.beginPath();c.arc(0,0,i,0,TAU);c.lineWidth=1;c.strokeStyle=paper;c.stroke()
  }
  for(let j=0;j<2;j++){
   c.rotate(PI)
   for(let i=0;i<12;i++)line([[60,-65],[151+i*3,-99+i*7]],1.6,paper)
  }
  dot(0,0,78,paper);shape([[-26,-44],[49,0],[-26,44]])
  break
 }
 case 'arcade':case 'pong':{
  dark()
  if(theme==='arcade'){
   for(let y=0;y<4;y++)for(let j=0;j<9;j++)if(![5,14,22,23,31].includes(y*9+j))box(j*53-235,y*32-181,47,26,paper)
   box(-128,144,150,20,paper)
   for(let i=0;i<15;i++)dot(90-i*12,-61+i*12,2+i*.75,paper)
  }else{
   for(let j=0;j<15;j++)box(-3,-194+j*27,6,15,paper)
   box(-211,36,18,113,paper);box(192,-142,18,113,paper)
   text('03',-91,-110,68,paper);text('05',91,-110,68,paper)
   for(let i=0;i<14;i++)dot(-172+i*25,120-i*14,2+i*.95,paper)
  }
  break
 }
 case 'morse':{
  dark()
  for(let i=0;i<45;i++){
   const a=i*TAU/45
   line([[cos(a)*76,-41+sin(a)*76],[cos(a)*(107+i%4*12),-41+sin(a)*(107+i%4*12)]],3,paper)
  }
  dot(0,-60,48,paper);box(-48,-59,96,59,paper);box(-57,4,114,11,paper)
  for(const i of [-1,1])box(i*23,15,5,89,paper)
  // P I C O
  let x=-217
  for(const letter of ['.--.','..','-.-.','---']){
   for(const s of letter){const w=s==='.'?12:35;box(x,140,w,14,paper);x+=w+7}
   x+=13
  }
  break
 }
 case 'tree':case 'branch':{
  mesh()
  if(theme==='tree'){
   for(let j=0;j<=3;j++){
    const count=2**j
    for(let i=0;i<count;i++){
     const x=472*((i+.5)/count-.5),y=j*98-147
     if(j<3)for(const a of [-1,1])line([[x,y],[x+a*118/count,y+98]],4,paper)
     dot(x,y,22,paper);dot(x,y,14)
     text((i+j)%2,x,y,18,paper,'monospace')
    }
   }
  }else{
   line([[-153,-155],[-153,155]],16,paper)
   line([[-153,110],[67,-30],[67,-150]],16,paper)
   line([[-153,0],[56,133],[178,133]],16,paper)
   for(let [x,y] of [[-153,-138],[-153,0],[-153,133],[67,-132],[178,133]]){
    dot(x,y,40,paper);dot(x,y,23)
   }
  }
  break
 }
 case 'donut':{
  dark()
  for(let i=-22;i<=22;i++)for(let j=-14;j<=14;j++){
   const x=i*.065,y=j*.118+i*.023
   const u=hypot(x,y),v=1-((u-.92)/.51)**2
   if(v<0)continue
   const value=.5+.46*(-.57*(x+y)/u*(u-.92)/.51+.59*Math.sqrt(v))
   text('.,:~*+!$#@'[clamp(Math.floor(value*10),0,9)],i*10,j*13,16,paper,'monospace')
  }
  break
 }
 case 'pixels':{
  dark()
  for(let i=0;i<24;i++)for(let j=0;j<19;j++){
   const size=3+16*(.5+.5*sin(i*.48+j*.71+3*sin(i*.58)))
   box(-230+i*20-size/2,-180+j*20-size/2,size,size,paper)
  }
  break
 }
 case 'cube':{
  mesh()
  const f=(x,y,z)=>[x*118-z*74,y*115+z*49+x*22]
  for(let i=-1;i<=1;i+=.1)for(let side of [-1,1]){
   line([f(i,-1,side),f(i,1,side)],1,paper)
   line([f(side,i,-1),f(side,i,1)],1,paper)
  }
  for(let a of [-1,1])for(let b of [-1,1]){
   line([f(a,b,-1),f(a,b,1)],4,paper)
   line([f(-1,a,b),f(1,a,b)],4,paper)
   line([f(a,-1,b),f(a,1,b)],4,paper)
  }
  break
 }
 case 'box':{
   dark()
   dot(-88,24,96,paper);corner(-88,24,115,115,paper)
   shape([[57,-15],[148,-145],[210,0]],paper);corner(131,-71,99,94,paper)
   text('0.98',-173,-123,19,paper,'monospace');text('0.91',65,52,19,paper,'monospace')
  break
 }
 case 'light':{
  dark()
  for(let x=-150;x<=150;x+=5)for(let y=-150;y<=150;y+=5){
   const z=Math.sqrt(22500-x*x-y*y)
   if(!Number.isFinite(z))continue
   const light=clamp((z*.52-x*.56-y*.64)/150,0,1)
   dot(x,y,light*3.6+.4,paper)
  }
  for(let i=0;i<40;i++){
   c.rotate(TAU/40);box(-1,153,2,33,paper)
  }
  break
 }
 case 'words':case 'type':{
  dark()
  const base=theme==='type'?'GENERATE':'BABBLE'
  for(let j=0;j<6;j++){
   const s=theme==='type'?base.slice(0,j+3)+'_':base
   text(s,(theme==='type'?-104+21*j:58*sin(j*1.22)),j*64-158,66,paper)
  }
  break
 }
 case 'tictac':{
  for(let i of [-1,1]){
   box(i*65-4,-195,8,390);box(-199,i*65-4,398,8)
  }
  ;['XOX','OX ','O X'].forEach((row,y)=>[...row].forEach((s,x)=>{
   const a=x*130-130,b=y*130-130
   if(s==='X')for(let i of [-1,1])line([[a-42,b+i*42],[a+42,b-i*42]],19)
   if(s==='O'){dot(a,b,53);dot(a,b,32,paper)}
  }))
  line([[-192,-192],[192,192]],6)
  break
 }
 case 'pets':{
  box(0,-196,245,392)
  shape([[-221,-119],[-153,-66],[-95,-66],[-24,-119],[-34,45],[-121,119],[-210,45]])
  dot(121,0,92,paper)
  for(let d of [-1,1]){
   dot(-121+d*39,1,14,paper);dot(121+d*37,-8,12)
   dot(121+d*77,-62,37,paper)
  }
  shape([[-139,39],[-103,39],[-121,60]],paper);dot(121,40,19)
  break
 }
 case 'loss':case 'scatter':{
  mesh(30)
  if(theme==='scatter'){
   for(let j=0;j<420;j++){
    let x=rnd()*420-210,y=-.52*x+(rnd()+rnd()-1)*165
    dot(x,y,5,paper)
    if(y>x*.5)dot(x,y,3)
   }
   line([[-240,-120],[240,120]],5,paper)
  }else{
   for(let a=0;a<2;a++){
    const curve=[]
    for(let j=0;j<120;j++){
     const y=145-290*exp(-j/25)-a*(.009*j*j+rnd()*30)
     curve.push([-218+j*3.65,y])
    }
    line(curve,6,paper)
    for(let j=0;j<120;j+=12)dot(...curve[j],9,paper)
   }
  }
  break
 }
 case 'snake':{
  mesh(40)
  line([[-196,144],[-196,-149],[39,-149],[39,-51],[-91,-51],[-91,133],[111,133],[111,-19],[193,-19]],42,paper)
  box(169,-43,48,48,paper);box(193,-33,10,10);box(193,-14,10,10)
  box(169,-147,40,40,paper);box(188,-161,16,10,paper)
  break
 }
 case 'install':{
  dark()
  for(let i=0;i<10;i++)line([[-136,75-i*21],[0,163-i*21],[136,75-i*21]],4,paper)
  box(-33,-186,66,134,paper)
  shape([[-98,-74],[98,-74],[0,26]],paper)
  break
 }
 case 'scan':{
  mesh()
  corner(0,0,178,166,paper)
  const face=[[-112,-50],[-87,65],[-42,124],[0,144],[42,124],[87,65],[112,-50],[71,-125],[0,-145],[-71,-125],[-112,-50]]
  line(face,3,paper)
  for(let sign of [-1,1]){
   const eye=[sign*51,-33]
   for(const pt of [...face.slice(0,10),[0,36],[sign*34,75]]){
    if(pt[0]*sign>=0)line([eye,pt],1.6,paper)
   }
   dot(...eye,14,paper)
  }
  line([[-35,75],[0,85],[35,75],[0,36],[-35,75]],3,paper)
  face.forEach(pt=>dot(...pt,7,paper))
  break
 }
 case 'quiz':{
  for(let i=0;i<9;i++)text('?',i*18-85,44-i*11,328,i%2?paper:ink)
  break
 }
 case 'wave':{
  for(let i=0;i<64;i++){
   const x=i*7.6-240,r=9+abs(sin(i*.15)*cos(i*.052))*170
   box(x,-r,5,r*2);dot(x+2,r+9,2.5)
  }
  break
 }
 case 'chat':{
  for(let j=0;j<2;j++){
   const d=j===0?-1:1,y=d*86
   box(-161+d*63,y-69,322,138)
   shape([[d*201,y+63],[d*202,y+100],[d*148,y+63]])
   for(let i=-1;i<=1;i++)dot(d*63+i*69,y,19,paper)
  }
  break
 }
 default:{
  const initials=repo.name.slice(0,2).toUpperCase()
  for(let i=0;i<9;i++)text(initials,i*7-28,30-i*8,222,i%2?paper:ink)
 }
 }
 c.restore()
}
