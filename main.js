
// Edit these contact details before publishing.
const profile={github:"https://github.com/subratyadav-pro",linkedin:"https://www.linkedin.com/in/subrat-yadav-33223a379/",email:"subratyadav92@gmail.com"};
const projects=[
["BriefReady","Turns rough project requests into a brief and asks follow-up questions about missing decisions.","React · FastAPI · Gemini","https://briefready-flax-phi.vercel.app/"],
["Gestura","Uses hand landmarks to move the mouse and turn pinch gestures into desktop commands.","Python · MediaPipe · PySide6"],
["PixelLab","Explores how image filters work by applying small matrices to pixels with NumPy.","Python · NumPy · OpenCV"]];
const $=s=>document.querySelector(s);
function show(html){$('#content').innerHTML=html;$('#demo').showModal()}
document.querySelectorAll('[data-link]').forEach(a=>{
 const key=a.dataset.link;
 if(profile[key])a.href=(key==='email'?'mailto:':'')+profile[key];
 else {a.href='#contact';a.onclick=e=>{e.preventDefault();show('<h3>Contact preview</h3><p>This '+(key==='email'?'email address':'LinkedIn profile')+' hasn’t been added yet.</p>')}}
});
$('#theme').onclick=()=>{let dark=document.documentElement.classList.toggle('dark');$('#theme').setAttribute('aria-pressed',dark);draw()};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
projects.forEach(([name,desc,stack,url],i)=>{
 $('#cards').insertAdjacentHTML('beforeend','<article><a class="cover" href="'+(url||'#'+name)+'"><b>'+name+'</b></a><h3>'+name+'</h3><p>'+desc+'</p><div class="tags">'+stack+'</div><div class="links"><a href="'+profile.github+'/'+name+'">GitHub <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></a><a href="'+(url||'#'+name)+'">'+(url?'Live site <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>':'Live simulation →')+'</a></div></article>')
});
function demoRoute(){
 const pinch=location.hash==='#Gestura';
 if(!pinch && location.hash!=='#PixelLab')return;
 show('<h3>'+(pinch?'Gestura':'PixelLab')+' · simulation</h3><p>'+(pinch?'Bring the fingertips together using the slider to trigger a click.':'Move the slider to blend each pixel with its eight neighbours.')+'</p><div id="pixels"></div><label>'+(pinch?'Fingertip distance':'Blur strength')+'<input type="range" value="'+(pinch?70:0)+'"></label><output></output>');
 const slider=$('input'),box=$('#pixels');
 slider.oninput=()=>{
 let v=+slider.value;
 if(pinch){box.style.display='flex';box.style.justifyContent='center';box.style.gap=v*1.3+'px';box.innerHTML='<span style="background:var(--blue);width:32px;height:32px;border-radius:50%"></span><span style="background:var(--blue);width:32px;height:32px;border-radius:50%"></span>';box.style.fontSize='30px';$('output').textContent=v<15?'Pinch detected · Click':'Waiting for pinch';return}
 const pixel=(x,y)=>Math.abs(x-5.5)+Math.abs(y-3.5)<4?1:0;
 let cells='';
 for(let y=0;y<8;y++)for(let x=0;x<12;x++){
 let sum=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)sum+=pixel(x+a,y+b);
 cells+='<i style="background:rgba(46,92,255,'+((1-v/100)*pixel(x,y)+v/900*sum)+')"></i>'}
 $('output').textContent=v+'% blur';box.innerHTML=cells
 };slider.oninput()
}
window.onhashchange=()=>{if($('#demo').open)$('#demo').close();demoRoute()};
$('#demo').onclose=()=>{if(!$('#demo').open&&/^#(PixelLab|Gestura)$/.test(location.hash))history.replaceState(null,'','#projects')};demoRoute();

// Sweep a circular cross-section around a trefoil and sort faces by depth.
const canvas=$('#knot'),{sin,cos,PI,hypot}=Math,N=192,M=32;
function center(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.15*sin(3*t)]}
const mesh=[],faces=[];
for(let i=0;i<N;i++){
 const t=2*PI*i/N,p=center(t),d=center(t+.001).map((n,k)=>n-p[k]),[x,y,z]=d.map(n=>n/hypot(...d)),l=hypot(x,y);
 const u=[y/l,-x/l,0],v=[z*x/l,z*y/l,-l];
 for(let j=0;j<M;j++){
 const a=2*PI*j/M;
 mesh.push(p.map((n,k)=>n+.71*(cos(a)*u[k]+sin(a)*v[k])));
 let b=(i+1)%N,c=(j+1)%M;faces.push([i*M+j,i*M+c,b*M+c,b*M+j])
 }}
let angle=.31,tilt=-.34,drag,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
let render3D,ctx;
function draw(){
 if(render3D) return render3D(angle,tilt);
 if(!ctx)return;
 const w=canvas.width,h=canvas.height,s=Math.min(w/7.5,h/8.25),dark=document.documentElement.classList.contains('dark');
 ctx.clearRect(0,0,w,h);
 const pts=mesh.map(([x,y,z])=>{
 let a=x*cos(angle)-y*sin(angle),b=x*sin(angle)+y*cos(angle);
 return [w*.5+a*s,h*.455+(b*cos(tilt)-z*sin(tilt))*s,b*sin(tilt)+z*cos(tilt)]});
 let left=w,right=0,top=h,bottom=0;
 for(const [x,y] of pts){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}
 for(const p of pts){p[0]+=(w-left-right)/2;p[1]+=h*.47-(top+bottom)/2}
 const front=[];
 for(const face of faces){
 let [a,b,c,d]=face.map(k=>pts[k]);
 let x=b[0]-a[0],y=b[1]-a[1],z=(b[2]-a[2])*s,X=d[0]-a[0],Y=d[1]-a[1],Z=(d[2]-a[2])*s;
 let nz=x*Y-y*X;if(nz<0)continue;
 let nx=y*Z-z*Y,ny=z*X-x*Z;
 let light=(-.4*nx-.53*ny+.74*nz)/hypot(nx,ny,nz);
 front.push([a,b,c,d,(a[2]+b[2]+c[2]+d[2])/4,light])}
 front.sort((a,b)=>a[4]-b[4]);
 ctx.lineWidth=w*.00125;ctx.lineJoin='round';
 for(let [a,b,c,d,z,f] of front){
 ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.lineTo(...d);ctx.closePath();
 ctx.fillStyle='hsl(227 98% '+(38+z*4+Math.max(0,f)*55)+'%)';ctx.fill();
 ctx.strokeStyle=dark?'#739aff':'#123cf0';ctx.stroke()}
}
try {
 const {setup}=await import('./scene.js');
 render3D=setup(canvas);
} catch(error) {
 console.warn('Using Canvas fallback',error);
 ctx=canvas.getContext('2d');
}
new ResizeObserver(()=>{canvas.width=canvas.clientWidth*Math.min(devicePixelRatio,1.5);canvas.height=canvas.clientHeight*Math.min(devicePixelRatio,1.5);draw()}).observe(canvas);
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas);
function label(){$('#spin').textContent=(playing?'Ⅱ':'▷')+'   Drag to rotate';$('#spin').setAttribute('aria-label',playing?'Pause rotation':'Start rotation')}
label();$('#spin').onclick=()=>{playing=!playing;label()};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
canvas.onpointermove=e=>{if(!drag)return;angle+=(e.clientX-drag[0])*.009;tilt+=(e.clientY-drag[1])*.009;drag=[e.clientX,e.clientY];draw()};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0;tilt+=e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0;draw()}};
let last=0;function animate(t){if(t-last>50){if(playing&&visible&&!drag&&!$('#demo').open){angle+=.006;draw()}last=t}requestAnimationFrame(animate)}requestAnimationFrame(animate)

if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 for(const cover of document.querySelectorAll('.cover')){
  cover.onpointermove=e=>{
   const r=cover.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   cover.style.transform='perspective(800px) rotateX('+(-16*y)+'deg) rotateY('+(16*x)+'deg)';
  };
  cover.onpointerleave=()=>cover.style.transform='';
 }
}
