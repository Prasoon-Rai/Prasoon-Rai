// Quiet synthesised tones and the sound of sliding paper. Start on the first browser-permitted interaction.
let audio,output,hiss,lastTick=-1
function audioSetup(){
 audio=new AudioContext()
 output=audio.createGain()
 output.gain.value=.42
 output.connect(audio.destination)
 hiss=audio.createBuffer(1,Math.floor(audio.sampleRate*.35),audio.sampleRate)
 const data=hiss.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
}
function envelope(source,duration,level,delay=0){
 const gain=audio.createGain(),start=audio.currentTime+delay
 source.connect(gain);gain.connect(output)
 gain.gain.setValueAtTime(.0001,start)
 gain.gain.exponentialRampToValueAtTime(level,start+.009)
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
 return start
}
function tone(freq,duration,level,delay=0){
 const osc=audio.createOscillator()
 osc.frequency.value=freq
 const start=envelope(osc,duration,level,delay)
 osc.start(start);osc.stop(start+duration)
}
function rustle(duration,volume){
 const filter=audio.createBiquadFilter(),src=audio.createBufferSource()
 filter.type='bandpass';filter.Q.value=.72
 src.buffer=hiss;src.connect(filter)
 const start=envelope(filter,duration,volume)
 filter.frequency.setValueAtTime(5200,start)
 filter.frequency.exponentialRampToValueAtTime(440,start+duration)
 src.start(start);src.stop(start+duration)
}
function note(i,kind='tick'){
 if(audio?.state!=='running'||document.hidden)return
 const f=[220,261.626,329.628,392][(i%4+4)%4]
 if(kind==='open'){
  rustle(.32,.22)
  ;[.5,1,1.5,2].forEach((v,k)=>tone(f*v,1.35,.105/(1+k*.65),k*.046))
 }else if(audio.currentTime-lastTick>.069){
  rustle(.082,.105);tone(f*2,.22,.043);lastTick=audio.currentTime
 }
}

// A trusted gesture unlocks Web Audio, including when the page is opened locally.
function unlockAudio(){
 if(!window.AudioContext||audio?.state==='running')return
 try{
  if(!audio)audioSetup()
  audio.resume().catch(()=>{})
 }catch{ /* Keep the gallery usable when audio is unavailable. */ }
}
for(const event of ['pointerdown','pointerup','touchend','keydown']){
 window.addEventListener(event,unlockAudio,{capture:true,passive:true})
}
