const chip=document.querySelector('#chip')
const labels=['AI','ML','Backend Dev','Database']
const colors=['#75cdff','#70ffee','#f497ff','#c1a2ff']
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let current=0
function display(){
 const text=labels[current]
 const face=chip.firstElementChild
 face.textContent=current===2?'Backend\nDev':text
 chip.dataset.step=current
 chip.style.setProperty('--signal',colors[current])
 chip.setAttribute('aria-label',text+'. Show next skill')
 chip.title=text+' · Click to advance'
 if(!reduced.matches)face.animate([{opacity:.4,transform:'rotateX(-80deg)'},{opacity:1,transform:'rotateX(0deg)'}],{duration:380})
}
function advance(){
 current=(current+1)%labels.length
 display()
}
display()
chip.onclick=advance
setInterval(()=>{
 if(!document.hidden&&!reduced.matches&&!chip.matches(':hover,:focus-visible'))advance()
},2400)
