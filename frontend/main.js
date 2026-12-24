import './themes.js'
import {publicProjects} from './github.js'

// Edit these contact details before publishing.
const profile={github:"https://github.com/subratyadav-pro",linkedin:"https://www.linkedin.com/in/subrat-yadav-33223a379/",email:"subratyadav92@gmail.com"}
const $=s=>document.querySelector(s)
function show(html){$('#content').innerHTML=html;$('#demo').showModal()}

document.querySelectorAll('[data-link]').forEach(a=>{
 const key=a.dataset.link
 if(profile[key]){
  a.href=(key==='email'?'mailto:':'')+profile[key]
  if(key!=='email'){a.target='_blank';a.rel='noopener'}
 }else{
  a.href='#contact'
  a.onclick=e=>{e.preventDefault();show('<h3>Contact preview</h3><p>This '+(key==='email'?'email address':'LinkedIn profile')+' hasn’t been added yet.</p>')}
 }
})

const menuBtn=$('#menu'),nav=$('#nav')
function setMenu(open){
 nav.classList.toggle('open',open)
 menuBtn.setAttribute('aria-expanded',String(open))
}
menuBtn.onclick=()=>setMenu(!nav.classList.contains('open'))
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menuBtn.focus({preventScroll:true})}
})
document.addEventListener('pointerdown',e=>{
 if(nav.classList.contains('open')&&!nav.contains(e.target)&&e.target!==menuBtn)setMenu(false)
})

document.querySelector('[data-open-roadmap]')?.addEventListener('click',()=>$('#roadmap').showModal())
document.querySelectorAll('[data-close-dialog]').forEach(btn=>{
 btn.addEventListener('click',()=>btn.closest('dialog')?.close())
})

const displayName=name=>name==='AI-Image-Loop-Extension'?'AI Image Loop':name
const photos=import.meta.glob('./covers/*.jpg',{eager:true,import:'default'})
const projectPhotos=new Map(Object.entries({
 BriefReady:'brief',Gestura:'hand',PixelLab:'pixel',FriendPulse:'map',
 'AI-Image-Loop-Extension':'image',SoundLab:'audio'
}))
function coverPhoto(name,description,stack){
 const keywords=(name+' '+description+' '+stack).toLowerCase()
 const categories=[
  [/speech|tts|voice/,'speech'],[/audio|music|sound|signal/,'audio'],
  [/geolocation|mapbox|gps|location|travel/,'map'],[/robot|gesture|mediapipe/,'hand'],
  [/camera|opencv|photography|pixel/,'pixel'],[/image|graphics|generative/,'image'],
  [/document|planner|brief|task/,'brief']
 ]
 const key=projectPhotos.get(name)??categories.find(([pattern])=>pattern.test(keywords))?.[1]??'code'
 return photos['./covers/'+key+'.jpg']
}

function setExternalLink(el,href){
 el.href=href
 if(!href.startsWith('#')){el.target='_blank';el.rel='noopener'}
 else{el.removeAttribute('target');el.removeAttribute('rel')}
}

let previousCards=''
function renderCards(projects){
 const sig=JSON.stringify(projects.map(([name,desc,stack,url])=>[name,desc,stack,url??null]))
 if(sig===previousCards)return
 previousCards=sig
 $('#cards').replaceChildren()
 $('#projects small').textContent=String(projects.length).padStart(2,'0')+' repositories'
 projects.forEach(([name,desc,stack,url])=>{
  const repo=profile.github+'/'+name
  const demo=['Gestura','PixelLab'].includes(name)
  const card=document.createElement('article')
  card.innerHTML='<a class="cover"><img width="900" height="600" loading="lazy" decoding="async"></a><h3></h3><p></p><div class="tags"></div><div class="links"><a>GitHub ↗</a></div>'
  setExternalLink(card.querySelector('.cover'),url||(demo?'#'+name:repo))
  const photo=card.querySelector('img')
  photo.src=coverPhoto(name,desc,stack)
  photo.alt='Open '+displayName(name)+(demo?' simulation':url?' website':' on GitHub')
  card.querySelector('h3').textContent=displayName(name)
  card.querySelector('p').textContent=desc
  card.querySelector('.tags').textContent=stack
  setExternalLink(card.querySelector('.links a'),repo)
  if(url||demo){
   const extra=document.createElement('a')
   setExternalLink(extra,url||'#'+name)
   extra.textContent=url?'Live site ↗':'Live simulation →'
   card.querySelector('.links').append(extra)
  }
  $('#cards').append(card)
 })
}

function demoRoute(){
 const pinch=location.hash==='#Gestura'
 if(!pinch && location.hash!=='#PixelLab')return
 show('<h3>'+(pinch?'Gestura':'PixelLab')+' · simulation</h3><p>'+(pinch?'Bring the fingertips together using the slider to trigger a click.':'Move the slider to blend each pixel with its eight neighbours.')+'</p><div id="pixels"></div><label>'+(pinch?'Fingertip distance':'Blur strength')+'<input type="range" value="'+(pinch?70:0)+'"></label><output></output>')
 const slider=$('#demo input'),box=$('#pixels'),out=$('#demo output')
 slider.oninput=()=>{
  const v=+slider.value
  if(pinch){
   box.style.display='flex';box.style.justifyContent='center';box.style.gap=v*1.3+'px'
   box.innerHTML='<span style="background:var(--blue);width:32px;height:32px;border-radius:50%"></span><span style="background:var(--blue);width:32px;height:32px;border-radius:50%"></span>'
   out.textContent=v<15?'Pinch detected · Click':'Waiting for pinch'
   return
  }
  const pixel=(x,y)=>Math.abs(x-5.5)+Math.abs(y-3.5)<4?1:0
  let cells=''
  for(let y=0;y<8;y++)for(let x=0;x<12;x++){
   let sum=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)sum+=pixel(x+a,y+b)
   cells+='<i style="background:rgba(46,92,255,'+((1-v/100)*pixel(x,y)+v/900*sum)+')"></i>'
  }
  out.textContent=v+'% blur';box.innerHTML=cells
 }
 slider.oninput()
}
window.addEventListener('hashchange',()=>{if($('#demo').open)$('#demo').close();demoRoute()})
$('#demo').onclose=()=>{if(!$('#demo').open&&/^#(PixelLab|Gestura)$/.test(location.hash))history.replaceState(null,'','#projects')}
demoRoute()

const canvas=$('#planet')
const INITIAL_ANGLE=.31,INITIAL_TILT=-.77
let angle=INITIAL_ANGLE,tilt=INITIAL_TILT,yaw=0,drag,visible=true
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
// GitHub diskUsage snapshot (KB). Compress the range for touch screens.
const sizes={BriefReady:1788,Gestura:14830,PixelLab:58,FriendPulse:22426,"AI-Image-Loop-Extension":52}
const orbit=[]
function applyProjects(projects){
 renderCards(projects)
 for(const moon of orbit)moon.link.remove()
 orbit.length=0
 canvas.parentElement.classList.toggle('crowded',projects.length>7)
 const maxSize=Math.max(1,...projects.map(row=>row[4]??sizes[row[0]]??0))
 projects.forEach(([name,,,,kb],i)=>{
  const size=kb??sizes[name]??0
  const radius=.048+.207*Math.pow(size/maxSize,.45)
  const color=['#89dcff','#ffb198','#c8adff','#70ffcc','#ffe694','#ff96db','#99d7ff'][i%7]
  const link=document.createElement('a')
  link.className='moon'
  link.href=profile.github+'/'+name
  link.target='_blank'
  link.rel='noopener'
  link.title=name+' · '+size.toLocaleString('en-US')+' KB on GitHub'
  link.setAttribute('aria-label',link.title)
  const tag=document.createElement('span')
  tag.textContent=displayName(name)+' ↗'
  link.append(tag)
  link.style.setProperty('--moon',color)
  canvas.parentElement.append(link)
  orbit.push({radius,color,link})
 })
}

let render3D,ctx
function draw(){
 if(!canvas.clientWidth||!canvas.clientHeight||!canvas.width||!canvas.height)return
 const roll=.39+.055*Math.sin(angle)
 const track=1.84
 orbit.forEach((moon,i)=>{
  const a=angle*.45+.23+i*2*Math.PI/orbit.length
  moon.u=track*Math.cos(a)
  moon.v=track*Math.sin(a)
  const projected=-moon.v*Math.sin(tilt)
  const localX=moon.u*Math.cos(roll)-projected*Math.sin(roll)
  const localZ=-moon.v*Math.cos(tilt)
  moon.x=localX*Math.cos(yaw)+localZ*Math.sin(yaw)
  moon.z=localZ*Math.cos(yaw)-localX*Math.sin(yaw)
  moon.y=moon.u*Math.sin(roll)+projected*Math.cos(roll)
  const {link,x,y,radius}=moon
  link.hidden=moon.z<0 && Math.hypot(x,y)<1
  link.style.zIndex=String(10+Math.round(moon.z*4))
  link.style.left=(50+x/4.24*100)+'%'
  link.style.top=(50-y*canvas.width/canvas.height/4.24*100)+'%'
  link.style.setProperty('--r',radius*canvas.clientWidth/4.24+'px')
  link.classList.toggle('west',x<0)
 })
 if(render3D)return render3D(angle,tilt,roll,yaw)
 if(!ctx)return
 const w=canvas.width,h=canvas.height,r=w/4.24
 ctx.clearRect(0,0,w,h)
 ctx.save()
 ctx.translate(w/2,h/2)
 function ring(front){
  ctx.strokeStyle='#b2a0ffac'
  ctx.lineWidth=.31*r
  ctx.beginPath()
  for(let i=0;i<=180;i++){
   const a=i*Math.PI/90,u=track*Math.cos(a),v=track*Math.sin(a)
   const X=u*Math.cos(roll)+v*Math.sin(tilt)*Math.sin(roll)
   const y=u*Math.sin(roll)-v*Math.sin(tilt)*Math.cos(roll)
   const x=X*Math.cos(yaw)-v*Math.cos(tilt)*Math.sin(yaw)
   const z=-X*Math.sin(yaw)-v*Math.cos(tilt)*Math.cos(yaw)
   if((z>=0)===front)ctx.lineTo(x*r,-y*r)
   else ctx.moveTo(x*r,-y*r)
  }
  ctx.stroke()
 }
 ring(false)
 const g=ctx.createRadialGradient(-.45*r,-.5*r,0,0,0,r)
 g.addColorStop(0,'#ffeaff');g.addColorStop(.6,'#8965ef');g.addColorStop(1,'#25174d')
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill()
 ring(true)
 for(const {x,y,color,radius,link} of orbit){
  if(link.hidden)continue
  ctx.setTransform(1,0,0,1,0,0)
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(w/2+x*r,h/2-y*r,radius*r,0,7);ctx.fill()
 }
 ctx.restore()
}

new ResizeObserver(()=>{
 canvas.width=canvas.clientWidth*Math.min(devicePixelRatio,1.5)
 canvas.height=canvas.clientHeight*Math.min(devicePixelRatio,1.5)
 draw()
}).observe(canvas)
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas)
function isOnPlanet(e){
 const rect=canvas.getBoundingClientRect()
 const r=rect.width/4.24
 if(!r)return false
 const dx=(e.clientX-rect.left-rect.width/2)/r
 const dy=(e.clientY-rect.top-rect.height/2)/r
 return Math.hypot(dx,dy)<=1.08
}
let dragStart=null,dragMoved=false
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 drag=[e.clientX,e.clientY]
 dragStart=[e.clientX,e.clientY]
 dragMoved=false
}
canvas.onpointermove=e=>{
 if(!drag){
  canvas.style.cursor=isOnPlanet(e)?'pointer':'grab'
  return
 }
 if(dragStart&&Math.hypot(e.clientX-dragStart[0],e.clientY-dragStart[1])>5)dragMoved=true
 yaw+=(e.clientX-drag[0])*2*Math.PI/canvas.clientWidth
 tilt-=(e.clientY-drag[1])*2*Math.PI/canvas.clientHeight
 drag=[e.clientX,e.clientY]
 draw()
}
canvas.onpointerup=e=>{
 if(drag&&!dragMoved&&e.button===0&&isOnPlanet(e)){
  document.dispatchEvent(new CustomEvent('portfolio:navigate',{detail:'#about'}))
 }
 drag=null;dragStart=null
}
canvas.onlostpointercapture=()=>{drag=null;dragStart=null}
canvas.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){
  e.preventDefault()
  document.dispatchEvent(new CustomEvent('portfolio:navigate',{detail:'#about'}))
  return
 }
 if(e.key.startsWith('Arrow')){
  e.preventDefault()
  yaw+=e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0
  tilt+=e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0
  draw()
 }
}
let last=0
function animate(t){
 if(t-last>50){
  const hoveringMoon=canvas.parentElement.querySelector('.moon:hover,.moon:focus-visible')
  if(playing&&visible&&!document.hidden&&!drag&&!hoveringMoon&&!$('#demo').open){
   angle+=.024
   draw()
  }
  last=t
 }
 requestAnimationFrame(animate)
}
requestAnimationFrame(animate)

const CACHE_KEY='portfolio-public-v1'
const CACHE_TTL=86400000
const REFRESH_TTL=300000
let curated=[],previous='',busy=false,lastFetch=0

async function loadCurated(){
 const paths=import.meta.env.DEV?['/api/projects','./projects.json']:['./projects.json']
 for(const path of paths){
  try{
   const response=await fetch(path,{signal:AbortSignal.timeout(3000)})
   if(!response.ok)continue
   const data=await response.json()
   if(Array.isArray(data)&&data.length>=5)return data
  }catch{}
 }
 return []
}

async function refresh(force=false){
 if(busy||document.hidden)return
 if(!force&&Date.now()-lastFetch<REFRESH_TTL)return
 busy=true
 try{
  const list=await publicProjects(curated)
  lastFetch=Date.now()
  const note=$('#projects-note')
  if(note)note.hidden=true
  const signature=JSON.stringify(list)
  if(signature!==previous){
   applyProjects(list)
   draw()
   previous=signature
   try{localStorage.setItem(CACHE_KEY,JSON.stringify({time:lastFetch,list}))}catch{}
  }
 }catch(error){
  console.warn('GitHub unavailable. Keeping the last project list.',error)
  const note=$('#projects-note')
  if(note){
   note.textContent='Live GitHub sync is currently unavailable — showing the saved repository list.'
   note.hidden=false
  }
 }finally{busy=false}
}

let hasFreshCache=false
try{
 const cache=JSON.parse(localStorage.getItem(CACHE_KEY))
 if(cache && Date.now()-cache.time<CACHE_TTL && cache.list.every(([name,,,url])=>/^[a-z0-9_.-]+$/i.test(name)&&(!url||/^https?:\/\//i.test(url)))){
  applyProjects(cache.list)
  previous=JSON.stringify(cache.list)
  lastFetch=cache.time
  hasFreshCache=Date.now()-cache.time<REFRESH_TTL
  draw()
 }
}catch{}

import('./scene.js').then(({setup})=>{
 render3D=setup(canvas,orbit)
 draw()
}).catch(error=>{
 console.warn('Using Canvas fallback',error)
 ctx=canvas.getContext('2d')
 draw()
})

loadCurated().then(data=>{
 curated=data
 if(!previous){
  applyProjects(curated)
  draw()
 }
 refresh(true)
})
setInterval(()=>refresh(false),600000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh(false)})
