import './themes.css'

const select=document.querySelector('#theme')
const root=document.documentElement
function applyTheme(){
  const choice=select.value
  const dark=!['daylight','lagoon','sakura','dune'].includes(choice)
  root.dataset.theme=choice
  root.classList.toggle('dark',dark)
  root.style.colorScheme=dark?'dark':'light'
}
try{
  const saved=localStorage.getItem('portfolio-theme')
  if([...select.options].some(option=>option.value===saved))select.value=saved
}catch{}
applyTheme()
select.onchange=()=>{
  applyTheme()
  try{localStorage.setItem('portfolio-theme',select.value)}catch{}
}
