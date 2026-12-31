'use strict'
const $=sel=>document.querySelector(sel)
const app=$('#app'), help=$('#help')
let theme=0,duration=60,sound=true,phase='home',audio,wake,deck=[],answers=[],points=0
let endAt=0,remaining=0,tickID=0,flashUntil=0,nowCount=-1,readyAt=0,lastTick=0
const phoneMode=()=>matchMedia('(orientation:portrait)').matches && (navigator.maxTouchPoints>0 || innerWidth<680)
const readPref=(k,d)=>{try{return JSON.parse(localStorage.getItem('charadas.'+k))??d}catch{return d}}
const savePref=(k,v)=>{try{localStorage.setItem('charadas.'+k,JSON.stringify(v))}catch{}}
sound=!!readPref('sound',true)
const times=[30,60,90,120]
if(times.includes(readPref('duration')))duration=readPref('duration')
function enableAudio(){
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
function chime(notes,len=.14){
 if(!sound || !audio)return
 notes.forEach((f,i)=>{
  const osc=audio.createOscillator(), amp=audio.createGain(), t=audio.currentTime+i*len*.8
  osc.frequency.value=f;osc.type='sine';amp.gain.setValueAtTime(.001,t)
  amp.gain.exponentialRampToValueAtTime(.17,t+.012);amp.gain.exponentialRampToValueAtTime(.001,t+len)
  osc.connect(amp).connect(audio.destination);osc.start(t);osc.stop(t+len+.02)
 })
}
async function awake(){
 try{if(!wake||wake.released)wake=await navigator.wakeLock.request('screen')}catch{}
}
function release(){
 wake?.release().catch(()=>{});wake=null
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
}
function render(name,body){
 phase=name;app.className=name;app.innerHTML=body;window.scrollTo(0,0)
 $('#decor').hidden=name!=='home-screen'
}
function button(action,content,cls='',label=''){
 return '<button data-act="'+action+'" class="'+cls+'" '+(label?'aria-label="'+label+'" title="'+label+'"':'')+'>'+content+'</button>'
}
function round(action,icon,label){return button(action,ic(icon),'round',label)}
const soundBtn=()=>round('sound',sound?'sound':'muted',sound?'Silenciar':'Activar sonido')
const closeBtn=()=>round('home','close','Volver al inicio')
const strokes=svg('<path d="M19 8 11 2m5 12L3 12m16 8-9 3"/>','0 0 24 26',3.7)
const spark=fill=>svg(star(20,20,1.34,fill),'0 0 40 40',1.5)
const zig=fill=>svg('<path d="m3 23 10-9 7 10 8-11 9 7" stroke-width="8"/><path d="m3 23 10-9 7 10 8-11 9 7" stroke="'+fill+'" stroke-width="4"/>','-2 0 44 40')
$('#decor').innerHTML=spark('#ffdb55')+zig('#ff8ec0')+zig('#94e7d3')+spark('#ffcf44')+spark('#b693fc')+spark('#fea5b6')
const groups=['Clásicas','Cultura pop','Mundo real']
const perPage=8, selections=[0,8,16]
const pageOf=()=>Math.floor(theme/perPage)
function categoryCards(){
 const page=pageOf()
 return Array.from({length:perPage},(_,offset)=>{
  const i=page*perPage+offset
  return `<button class="card" style="--tone:${colors[i]}" aria-pressed="${theme===i}" data-theme="${i}"><span class="pic">${artList[i]}</span><span>${categories[i]}</span><span class="mark">${ic('check')}</span></button>`
 }).join('')
}
function choosePage(page){
 if(phase!=='home-screen'||page<0||page>=groups.length||page===pageOf())return
 theme=selections[page]
 document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.page===page))
 $('.grid').innerHTML=categoryCards()
}
function home(){
 clearInterval(tickID);release();stopSensor()
 render('home-screen',`<header><div class="brand">${logo}<span>Charadas</span><small class="version">v1.1</small></div>${soundBtn()}${round('help','help','Cómo jugar')}</header>
 <section class="home"><h1 class="heading">${strokes}Elige una temática${strokes}</h1>
 <div class="pages" role="group" aria-label="Grupos de temáticas">${groups.map((g,i)=>`<button data-page="${i}" aria-pressed="${pageOf()===i}">${g}</button>`).join('')}</div>
 <div class="grid" role="group" aria-label="Temáticas">${categoryCards()}</div>
 <div class="actions"><div class="time">${ic('clock')}<div role="group" aria-label="Duración de la ronda" class="choices">${times.map(t=>`<button data-time="${t}" aria-label="${t} segundos" aria-pressed="${duration===t}">${t<60?'30 s':t===60?'1 min':t===90?'90 s':'2 min'}</button>`).join('')}</div></div>
 ${button('start',ic('play')+'Jugar','primary')}</div></section>`)
}
function instructions(){
 help.innerHTML=`<div class="row"><h2 id="helpTitle">Cómo jugar</h2>${round('dismiss','close','Cerrar')}</div>
 <ol><li>Elige una temática y ajusta el tiempo. «De todo» mezcla todas las temáticas, incluidos los memes de Cultura pop. Toca <b>Jugar</b> y permite el acceso al movimiento si te lo pide.</li><li>Pon el celular en horizontal sobre tu frente, con la pantalla hacia tus amigos. Ellos te darán pistas o harán mímica.</li><li>Si adivinas, inclina la pantalla hacia el techo para sumar un punto. Para pasar, inclínala hacia el suelo. Vuelve al centro después de cada gesto.</li><li>También puedes tocar <b>Acierto</b> o <b>Pasar</b>, o usar las flechas arriba y abajo del teclado.</li><li>Al terminar, verás tus puntos y las palabras jugadas. Pasar no resta puntos.</li></ol>`
 help.showModal()
}
function shuffle(list){
 let a=list.slice()
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}
 return a
}
function clock(ms){const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const tag=()=>`<span class="chip bold" style="--tone:${colors[theme]}">${categories[theme]} · ${clock(duration*1000)}</span>`
const guide=()=>`<div class="row"><span class="chip ok">${ic('check')}Arriba · +1 punto</span><span class="chip skip">${ic('pass')}Abajo · Pasar</span></div>`
let listening=false,session=0,denied=false,hasData=false,armed=false,centerSince=null,candidate=0,since=0
let sample=null, reading=null, centerSample=null, profile=null, currentSide=null
const sideAngle=()=>Tilt.side(screen.orientation?.angle??window.orientation??90)
const profileKey=()=> 'tilt2.'+currentSide
function resetTilt(){armed=false;centerSince=null;candidate=0;since=0}
function refreshSide(){
 const side=sideAngle()
 if(side===currentSide)return
 currentSide=side;sample=null;reading=null;hasData=false;centerSample=null
 profile=readPref(profileKey())||Tilt.standard(side)
 resetTilt()
 if(phase==='calibrate')ready()
}
function stopSensor(){
 session++;window.removeEventListener('deviceorientation',onTilt)
 listening=false;hasData=false;denied=false;sample=null;reading=null;centerSample=null;resetTilt()
}
async function listen(){
 if(listening)return
 refreshSide()
 const current=session, Sensor=window.DeviceOrientationEvent
 try{
  if(!Sensor || !window.isSecureContext)throw Error()
  if(typeof Sensor.requestPermission==='function'&&await Sensor.requestPermission()!=='granted')throw Error()
  if(current!==session)return
  window.addEventListener('deviceorientation',onTilt);listening=true
 }catch{if(current===session){denied=true;updateTest()}}
}
function onTilt(e){
 if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
 refreshSide()
 sample=Tilt.smooth(sample,Tilt.vector(e.beta,e.gamma))
 reading=Tilt.measure(profile,sample);hasData=true
 if(phase==='calibrate'){showCalibration();return}
 if(phase==='ready'||phase==='pause')updateTest()
 if(phase!=='play'||phoneMode())return
 const t=performance.now()
 if(!armed){
  if(reading.centered){
   centerSince??=t
   if(t-centerSince>=90){armed=true;candidate=0}
  }else centerSince=null
  return
 }
 if(t<flashUntil)return
 const sign=reading.sign
 if(sign!==candidate){candidate=sign;since=t}
 else if(sign&&t-since>=65)mark(sign===1)
}
function updateTest(){
 const el=$('#test');if(!el)return
 const adjust=$('[data-act="calibrate"]')
 if(adjust)adjust.hidden=!hasData
 const msg=!hasData?(denied||performance.now()-readyAt>1500?'Sin sensor. Usa los botones o el teclado.':'Buscando el sensor…'):
  reading.lateral?'Giro lateral · No cuenta':
  reading.sign===1?'Arriba · Acierto':reading.sign===-1?'Abajo · Pasar':
  reading.centered?'Centro · '+(profile.auto?'Sensor activo':'Sensor calibrado'):'Inclina un poco más'
 if(el.textContent!==msg)el.textContent=msg
 if(el.dataset.gesture!==msg){
  el.dataset.gesture=msg
  el.className='status '+(reading?.sign===1?'positive':reading?.sign===-1?'negative':'')
 }
}
function calibrate(){
 if(!hasData||phoneMode())return
 centerSample=null
 calibrationStep()
}
function calibrationStep(){
 const up=!!centerSample
 render('calibrate',`<header><span class="chip bold">Calibración · ${up?'2':'1'} de 2</span>${round('cancelAdjust','close','Cancelar calibración')}</header>
 <section class="center"><h1>${up?'Inclina hacia arriba':'Marca el centro'}</h1>
 <p>${up?'Apunta la pantalla hacia el techo como lo harías al acertar. Mantén la posición y toca «Guardar arriba».':'Sujeta el celular en horizontal, con la pantalla frente a ti y los dos extremos a la misma altura.'}</p>
 <div id="calStatus" class="status"></div>
 <div class="result-buttons">${button('resetSensor','Restablecer')}${button('storeTilt',up?'Guardar arriba':'Guardar centro','primary')}</div></section>`)
 showCalibration()
}
function showCalibration(){
 const b=$('[data-act="storeTilt"]'),txt=$('#calStatus')
 if(!b)return
 if(!sample){b.disabled=true;txt.textContent='Esperando al sensor…';return}
 if(!centerSample){
  b.disabled=Math.abs(sample[2])>.78
  txt.textContent=b.disabled?'Endereza la pantalla para empezar.':'Cuando estés cómodo, guarda esta posición.'
 }else{
  const {profile:learned,distance}=Tilt.learn(centerSample,sample)
  b.disabled=!learned
  txt.textContent=Math.round(distance)+'° · '+(learned?'Listo para guardar':distance<22?'Inclina un poco más':'Vuelve un poco hacia el centro')
 }
}
function storeTilt(){
 if(!sample||phase!=='calibrate')return
 if(!centerSample){centerSample=sample.slice();calibrationStep();return}
 const learned=Tilt.learn(centerSample,sample).profile
 if(!learned)return
 applyProfile(learned);chime([660,880])
}
function applyProfile(next){
 profile=next||Tilt.standard(currentSide);savePref(profileKey(),next)
 if(sample)reading=Tilt.measure(profile,sample)
 resetTilt();ready()
}
function start(){
 enableAudio();listen();awake()
 if(navigator.maxTouchPoints && !phoneMode() && !document.fullscreenElement){
  try{document.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{})}catch{}
 }
 deck=shuffle(decks[theme]);points=0;answers=[];remaining=duration*1000
 ready()
}
function ready(){
 clearInterval(tickID);readyAt=performance.now();centerSample=null
 render('ready',`<header>${tag()}<div class="row">${soundBtn()}${closeBtn()}</div></header>
 <section class="center">${phoneMode()?ic('mobile').replace('<svg','<svg class="phone"')+'<h1>Gira tu celular</h1><p>Colócalo en horizontal para empezar. Si hace falta, activa la rotación automática.</p>':
 `<h1>¡A la frente!</h1><p>Prueba inclinar la pantalla hacia el techo y hacia el suelo.<br>Vuelve al centro después de cada gesto.</p>${guide()}<div class="status" id="test"></div><div class="result-buttons">${button('calibrate','Calibrar sensor')}${button('begin','Empezar','primary')}</div>`}</section>`)
 updateTest();setTimeout(updateTest,1600)
}
function begin(){
 if(phoneMode()){ready();return}
 enableAudio();awake()
 if(navigator.maxTouchPoints&&!document.fullscreenElement){try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}
 render('count',`<section class="center"><h1>¡Prepárate!</h1><div class="big" id="n">3</div>${guide()}</section>`)
 endAt=performance.now()+3000;nowCount=-1;clearInterval(tickID);tickID=setInterval(tick,40);tick()
}
function play(){
 resetTilt();armed=hasData&&reading.centered;flashUntil=0
 render('play',`<div class="hud"><span class="chip">${categories[theme]}</span><div class="clock bold">${ic('clock')}<span id="clock">${clock(remaining)}</span></div><div><span class="score">${ic('trophy')}<span id="points">${points}</span></span>${round('pause','pause','Pausar')}</div></div>
 <div class="track"><div></div></div>
 <section class="stage" aria-live="polite"><div class="word"></div><small></small></section>
 <div class="controls">${button('pass',ic('pass')+'Pasar','skip bold')}<span id="note"></span>${button('correct',ic('check')+'Acierto','ok bold')}</div>`)
 endAt=performance.now()+remaining;lastTick=Math.ceil(remaining/1000);showWord();tick()
}
function fit(){
 if(phase!=='play')return
 const word=$('.word'),stage=$('.stage')
 let a=12,b=Math.floor(Math.min(stage.clientHeight*.79,innerWidth*.17,220))
 while(a<b){
  let m=Math.ceil((a+b)/2);word.style.fontSize=m+'px'
  if(word.scrollWidth>stage.clientWidth-6||word.offsetHeight+$('small').offsetHeight>stage.clientHeight-10)b=m-1
  else a=m
 }
 word.style.fontSize=a+'px'
}
function showWord(){
 app.style.setProperty('--tone',colors[theme]);$('.word').textContent=deck[deck.length-1]
 $('small').textContent='';$('small').hidden=true;fit()
}
function tick(){
 const t=performance.now(),left=endAt-t
 if(phase==='count'){
  if(left<=0){chime([880],.25);play();return}
  const n=Math.ceil(left/1000)
  if(n!==nowCount){nowCount=n;$('#n').textContent=n;chime([440])}
  return
 }
 if(phase!=='play')return
 if(left<=0){finish();return}
 const s=Math.ceil(left/1000)
 if(lastTick!==s){$('#clock').textContent=clock(left);lastTick=s;if(s<=5)chime([620],.09)}
 $('.track div').style.transform='scaleX('+left/(duration*1000)+')'
 if(flashUntil && t>=flashUntil){
  if(!deck.length){finish();return}
  flashUntil=0;showWord()
 }
 const msg=hasData?(!armed&&!flashUntil?'Vuelve al centro':'Abajo para pasar · Arriba para acertar'):'Usa los botones o el teclado'
 if($('#note').textContent!==msg)$('#note').textContent=msg
}
function mark(ok){
 if(phase!=='play'||flashUntil||!deck.length)return
 if(performance.now()>=endAt){finish();return}
 answers.push({word:deck.pop(),ok});if(ok)points++
 resetTilt();flashUntil=performance.now()+540;$('#points').textContent=points
 app.style.setProperty('--tone',ok?'#74e6b4':'#ffad99')
 $('.word').textContent=ok?'¡Acierto!':'Pasaste'
 $('small').hidden=false;$('small').textContent=ok?'+1 punto':'Sin penalización';fit()
 chime(ok?[660,990]:[330,235],.13)
 if(sound)try{navigator.vibrate?.(ok?65:[35,45,35])}catch{}
}
function pause(){
 if(phase!=='play'&&phase!=='count')return
 if(phase==='play')remaining=endAt-performance.now()
 if(remaining<=0||!deck.length){finish();return}
 clearInterval(tickID)
 render('pause',`<header>${tag()}${soundBtn()}</header><section class="center"><h1>Juego en pausa</h1>
 <div class="row"><span class="chip">${ic('clock')}${clock(remaining)}</span><span class="chip">${ic('trophy')}${points}</span></div>
 <div class="status" id="test"></div><div class="result-buttons">${button('end','Terminar ronda')}${button('resume','Continuar','primary')}</div></section>`)
 updateTest();rotation()
}
function finish(){
 clearInterval(tickID);stopSensor();chime([523,659,784,1047],.19);release()
 const passed=answers.length-points
 render('results',`<section class="center results">${tag()}<h1>¡Fin de la ronda!</h1>
 <div class="big">${ic('trophy')}${points} ${points===1?'punto':'puntos'}</div>
 <div class="row"><span class="chip ok">${ic('check')}${points} ${points===1?'acierto':'aciertos'}</span><span class="chip skip">${ic('pass')}${passed} ${passed===1?'pase':'pases'}</span></div>
 ${answers.length?`<div class="review" tabindex="0" aria-label="Palabras jugadas">${answers.map(a=>`<div class="${a.ok?'ok':'skip'}">${ic(a.ok?'check':'pass')}${a.word}<span>${a.ok?'Acierto':'Pase'}</span></div>`).join('')}</div>`:'<p>No se marcó ninguna palabra.</p>'}
 <div class="result-buttons">${button('home','Cambiar temática')}${button('start','Jugar de nuevo','primary')}</div></section>`)
}
function rotation(){
 if(listening)refreshSide()
 if(phase==='calibrate'&&phoneMode())ready()
 if(phase==='ready'&&!!$('.phone')!==phoneMode())ready()
 if(phase==='pause'){
  const b=$('[data-act="resume"]');b.disabled=phoneMode();b.textContent=phoneMode()?'Gira el celular':'Continuar'
 }
 if((phase==='play'||phase==='count')&&phoneMode())pause()
 fit()
}
window.addEventListener('resize',rotation)
screen.orientation?.addEventListener?.('change',rotation)
document.fonts.ready.then(fit)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const data=b.dataset
 if(data.page!==undefined){choosePage(+data.page)}
 else if(data.theme!==undefined){
  theme=+data.theme;selections[pageOf()]=theme;document.querySelectorAll('.card').forEach(x=>x.setAttribute('aria-pressed',x===b))
  enableAudio();chime([420+theme%perPage*35],.09)
 }else if(data.time){
  duration=+data.time;savePref('duration',duration)
  document.querySelectorAll('[data-time]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 }else if(data.act==='sound'){
  sound=!sound;savePref('sound',sound);b.outerHTML=soundBtn();enableAudio();chime([690,840])
 }else ({start,begin,home,calibrate,storeTilt,cancelAdjust:ready,resetSensor:()=>applyProfile(null),help:instructions,dismiss:()=>help.close(),pass:()=>mark(false),correct:()=>mark(true),pause,resume:begin,end:finish})[data.act]?.()
})
let swipe=null
app.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1&&e.target.closest('.grid')?e.touches[0]:null
},{passive:true})
app.addEventListener('touchend',e=>{
 if(!swipe)return
 const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
 swipe=null
 if(Math.abs(dx)>55&&Math.abs(dx)>1.7*Math.abs(dy))choosePage(pageOf()+(dx<0?1:-1))
},{passive:true})
app.addEventListener('touchcancel',()=>{swipe=null})
document.addEventListener('keydown',e=>{
 if(e.repeat||help.open)return
 if(phase==='play'&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();mark(e.key==='ArrowUp')}
 if(e.key==='Escape'||e.key==='p'){if(phase==='pause'&&!phoneMode())begin();else pause()}
})
home()
