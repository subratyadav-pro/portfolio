const stops=document.querySelectorAll('.stops a')
function selectStop(){
 const id=location.hash.slice(1)
 if(!Array.from(stops).some(a=>a.id===id))return
 for(const a of stops)a.setAttribute('aria-current',String(a.id===id))
 for(const panel of document.querySelectorAll('[data-stop]'))panel.hidden=panel.dataset.stop!==id
}
stops[0].setAttribute('aria-current','true')
window.addEventListener('hashchange',selectStop)
selectStop()

document.querySelector('#letter').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 const subject='Portfolio enquiry from '+data.get('sender')
 const body=data.get('note')+'\n\n'+data.get('sender')+'\n'+data.get('reply')
 location.href=document.querySelector('[data-link=email]').href+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}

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
 button.textContent=running?'Pause globe':'Rotate globe'
 if(visible&&running)frame=setInterval(()=>{rotation+=.012;draw()},50)
}
button.onclick=()=>{running=!running;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(globe)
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
 india.textContent=chennai.format(date)
 local.textContent='Your time · '+visitor.format(date)
 when.setAttribute('aria-valuetext',india.textContent+' in Chennai, '+local.textContent)
}
when.oninput=()=>{
 selected=+when.value?new Date((Math.floor(Date.now()/900000)+Number(when.value))*900000):null
 updateClock()
}
document.querySelector('#now').onclick=()=>{when.value=0;when.oninput()}
document.querySelector('#suggest').onclick=()=>{
 const date=selected??new Date()
 const format=timeZone=>date.toLocaleString('en-US',{timeZone,dateStyle:'medium',timeStyle:'short'})
 const text=document.querySelector('#letter textarea')
 const suggestion='Could we meet on '+format('Asia/Kolkata')+' (Chennai, IST)?'+(zone==='Asia/Calcutta'||zone==='Asia/Kolkata'?'':' That is '+format(zone)+' in '+zone+'.')
 text.value=[text.value.trim(),suggestion].filter(Boolean).join('\n\n')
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
