const stops=document.querySelectorAll('.stops a')
const stopIds=new Set(Array.from(stops,a=>a.id))
function selectStop(overrideId){
 const id=overrideId||location.hash.slice(1)
 if(!stopIds.has(id))return
 for(const a of stops)a.setAttribute('aria-current',String(a.id===id))
 for(const panel of document.querySelectorAll('[data-stop]'))panel.hidden=panel.dataset.stop!==id
}
stops[0].setAttribute('aria-current','true')
window.addEventListener('hashchange',()=>selectStop())
selectStop()

for(const stop of stops){
 stop.addEventListener('click',e=>{
  e.preventDefault()
  if(location.hash!==stop.hash)history.pushState(null,'',stop.hash)
  selectStop(stop.id)
 })
}

// Keep native history and keyboard focus while easing section changes.
let scrollFrame
function stopScroll(){cancelAnimationFrame(scrollFrame)}
for(const event of ['wheel','touchstart','keydown','popstate']){
 window.addEventListener(event,stopScroll,{passive:true})
}
function navigateToSection(hash){
 const id=hash.slice(1)
 const isStop=stopIds.has(id)
 const target=document.getElementById(isStop?'about':id)
 if(!target)return false
 stopScroll()
 if(location.hash!==hash)history.pushState(null,'',hash)
 if(isStop)selectStop(id)
 if(target.tabIndex<0 && !target.hasAttribute('tabindex'))target.tabIndex=-1
 target.focus({preventScroll:true})
 const start=window.scrollY
 const end=Math.max(0,Math.min(start+target.getBoundingClientRect().top-24,document.documentElement.scrollHeight-innerHeight))
 const distance=Math.abs(end-start)
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches||distance<2?0:Math.min(1150,560+distance*.22)
 const begin=performance.now()
 const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2
 function step(now){
  const t=duration?Math.min(1,Math.max(0,(now-begin)/duration)):1
  window.scrollTo({top:start+(end-start)*ease(t),behavior:'instant'})
  if(t<1)scrollFrame=requestAnimationFrame(step)
 }
 step(begin)
 return true
}
document.addEventListener('portfolio:navigate',e=>{
 if(typeof e.detail==='string')navigateToSection(e.detail)
})
document.addEventListener('click',event=>{
 const link=event.target.closest('header a[href^="#"],.actions a[href^="#"],.foot a[href^="#"]')
 if(!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
 if(navigateToSection(link.hash))event.preventDefault()
})

let lastDraft=''
const feedback=document.querySelector('#letter-feedback')
const status=document.querySelector('#letter-status')
const copyBtn=document.querySelector('#letter-copy')
document.querySelector('#letter').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 const mailLink=document.querySelector('[data-link=email]')
 const href=mailLink?.getAttribute('href')||''
 if(!href.startsWith('mailto:')){
  status.textContent='Direct email address is not configured yet.'
  copyBtn.hidden=true
  feedback.hidden=false
  return
 }
 const emailAddr=href.slice(7)
 const subject='Portfolio enquiry from '+data.get('sender')
 const body=data.get('note')+'\n\n'+data.get('sender')+'\n'+data.get('reply')
 lastDraft=`To: ${emailAddr}\nSubject: ${subject}\n\n${body}`
 status.textContent='Opening your email app. If nothing opens, copy the message or email '+emailAddr+'.'
 copyBtn.textContent='Copy message'
 copyBtn.hidden=false
 feedback.hidden=false
 location.href=href+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
copyBtn?.addEventListener('click',async()=>{
 if(!lastDraft)return
 try{
  await navigator.clipboard.writeText(lastDraft)
  copyBtn.textContent='Copied ✓'
 }catch{
  copyBtn.textContent='Copy unavailable'
 }
})

const globe=document.querySelector('#globe'),ctx=globe.getContext('2d')
const button=document.querySelector('#motion')
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches
let frame=0,visible=false,rotation=0
const {PI,cos,sin}=Math
const points=[]
for(let i=-36;i<=36;i++){
 const lat=i*PI/74
 const count=Math.round(152*cos(lat))
 for(let j=0;j<count;j++){
  const lon=j*2*PI/count
  const wave=cos(lon*4+sin(lat*6))+sin(7*lat+cos(lon*5))+cos(lon*9-lat*4)*.5
  points.push([lon,cos(lat),sin(lat),wave>0])
 }
}
function draw(){
 ctx.clearRect(0,0,720,720)
 ctx.save()
 ctx.translate(360,360)
 ctx.rotate(-.38)
 ctx.save()
 for(let i=0;i<3;i++){
  ctx.rotate(.35)
  ctx.strokeStyle=["#f2baff","#96ddff","#ab86ff"][i]
  ctx.lineWidth=2
  ctx.beginPath();ctx.ellipse(0,0,340,90,0,PI,2*PI);ctx.stroke()
  const a=(rotation*2+i)%(2*PI)
  if(a>PI){ctx.fillStyle="white";ctx.beginPath();ctx.arc(340*cos(a),90*sin(a),6,0,2*PI);ctx.fill()}
 }
 ctx.restore()
 const grad=ctx.createRadialGradient(-120,-140,5,0,0,265)
 grad.addColorStop(0,'#8666ec')
 grad.addColorStop(.65,'#36217e')
 grad.addColorStop(.96,'#130f38')
 grad.addColorStop(1,'#9e92ff')
 ctx.fillStyle=grad
 ctx.beginPath();ctx.arc(0,0,265,0,PI*2);ctx.fill()
 for(const [lon,r,y,bright] of points){
  const z=r*cos(lon+rotation)
  if(z<0)continue
  ctx.fillStyle=bright?'#acfcff':'#bb99ff'
  ctx.globalAlpha=(.25+.75*z)*(bright?1:.55)
  ctx.beginPath();ctx.arc(265*r*sin(lon+rotation),265*y,bright?3:1.7,0,PI*2);ctx.fill()
 }
 ctx.globalAlpha=1
 for(let i=0;i<3;i++){
  ctx.rotate(.35)
  ctx.strokeStyle=['#f2baff','#96ddff','#ab86ff'][i]
  ctx.lineWidth=2
  ctx.beginPath();ctx.ellipse(0,0,340,90,0,0,PI);ctx.stroke()
  const a=(rotation*2+i)%(2*PI)
  if(a>PI)continue
  ctx.fillStyle='white';ctx.beginPath();ctx.arc(340*cos(a),90*sin(a),6,0,PI*2);ctx.fill()
 }
 ctx.restore()
}
function sync(){
 clearInterval(frame)
 button.textContent=running?'Pause':'Play'
 button.setAttribute('aria-label',running?'Pause globe':'Rotate globe')
 button.setAttribute('aria-pressed',String(!running))
 if(visible&&running&&!document.hidden)frame=setInterval(()=>{rotation+=.012;draw()},50)
}
button.onclick=()=>{running=!running;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(globe)
document.addEventListener('visibilitychange',sync)
draw()


const when=document.querySelector('#when')
const india=document.querySelector('#india')
const local=document.querySelector('#localTime')
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone
const clock=timeZone=>new Intl.DateTimeFormat('en-US',{timeZone,weekday:'short',hour:'numeric',minute:'2-digit'})
const chennai=clock('Asia/Kolkata'),visitor=clock(zone)
let selected
function updateClock(){
 const date=selected??new Date()
 const now=new Date()
 india.textContent=chennai.format(now)
 local.textContent='Your time · '+visitor.format(now)
 document.querySelector('#meeting-india').textContent=chennai.format(date)
 document.querySelector('#meeting-local').textContent=visitor.format(date)
 when.setAttribute('aria-valuetext',chennai.format(date)+' in Chennai, '+visitor.format(date)+' locally')
}
when.oninput=()=>{
 selected=+when.value?new Date((Math.floor(Date.now()/900000)+Number(when.value))*900000):null
 updateClock()
}
const suggestBtn=document.querySelector('#suggest')
const meetingPattern=/^Could we meet on [^\n]+ \(Chennai, IST\)\?(?: That is [^\n]+ in [\w/+_-]+\.)?(?:\n\n|\n|$)/gm
document.querySelector('#now').onclick=()=>{
 when.value=0;when.oninput()
 if(!meetingPattern.test(document.querySelector('#letter textarea').value)){
  suggestBtn.textContent='Add time to message ↗'
 }
}
suggestBtn.onclick=()=>{
 const date=selected??new Date()
 const format=timeZone=>date.toLocaleString('en-US',{timeZone,dateStyle:'medium',timeStyle:'short'})
 const text=document.querySelector('#letter textarea')
 const suggestion='Could we meet on '+format('Asia/Kolkata')+' (Chennai, IST)?'+(zone==='Asia/Calcutta'||zone==='Asia/Kolkata'?'':' That is '+format(zone)+' in '+zone+'.')
 const body=text.value.replace(meetingPattern,'').trimEnd()
 const next=[body,suggestion].filter(Boolean).join('\n\n')
 if(next.length>text.maxLength){
  text.setCustomValidity('Shorten your message to make room for the meeting time.')
  text.reportValidity()
  text.oninput=()=>text.setCustomValidity('')
  return
 }
 text.setCustomValidity('')
 text.value=next
 suggestBtn.textContent='Update time in message ↗'
 text.focus()
 text.scrollTop=text.scrollHeight
}
updateClock()
setInterval(updateClock,10000)
let start
globe.onpointerdown=e=>{globe.setPointerCapture(e.pointerId);start=e.clientX}
globe.onpointermove=e=>{
 if(start===undefined)return
 rotation+=(e.clientX-start)*2*PI/globe.clientWidth
 start=e.clientX
 draw()
}
globe.onlostpointercapture=()=>start=undefined
globe.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  rotation+=e.key==='ArrowLeft'?-.16:.16
  draw()
 }
}

// Fractions of the available travel keep the clock in place across screen sizes.
const card = globe.closest('.clockface')
const viewport = document.documentElement
const handle = card.querySelector('.times')
const positionKey = 'portfolio-floating-clock'
let position = [1, 1]
let drag
function moveClock(x, y) {
  position = [x,y].map(value => Math.min(1, Math.max(0, value)))
  card.style.setProperty('--x', position[0])
  card.style.setProperty('--y', position[1])
}
function saveClock() {
  try { localStorage.setItem(positionKey, JSON.stringify(position)) } catch {}
}
try {
  const saved = JSON.parse(localStorage.getItem(positionKey))
  if (Array.isArray(saved) && saved.length === 2 && saved.every(Number.isFinite)) moveClock(...saved)
} catch {}
function travel() {
  return [Math.max(1, viewport.clientWidth - 24 - card.offsetWidth),
          Math.max(1, viewport.clientHeight - 24 - card.offsetHeight)]
}
card.addEventListener('pointerdown', e => {
  if (e.target === globe || e.target.closest('button') || !e.isPrimary || e.button !== 0) return
  drag = {id:e.pointerId, x:e.clientX, y:e.clientY, origin:position}
  card.setPointerCapture(e.pointerId)
})
card.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return
  const [w,h] = travel()
  moveClock(drag.origin[0] + (e.clientX-drag.x)/w, drag.origin[1] + (e.clientY-drag.y)/h)
})
card.addEventListener('lostpointercapture', e => {
  if (drag?.id !== e.pointerId) return
  drag = null
  saveClock()
})
handle.addEventListener('keydown', e => {
  const steps = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}
  if (e.key === 'Home') moveClock(1,1)
  else if (Object.hasOwn(steps,e.key)) {
    const [dx,dy] = steps[e.key]
    const [w,h] = travel()
    moveClock(position[0]+dx*12/w,position[1]+dy*12/h)
  } else return
  e.preventDefault()
  saveClock()
})
