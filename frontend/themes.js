import './themes.css'

const themes = [
  ['Cosmos','Violet on deep space','#a78bfa','M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9ZM4 13C-6 24 26 10 22 6L18 6'],
  ['Daylight','Soft white and blue','#e99a12','M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'],
  ['Aurora','Mint on forest green','#25bc90','M3 16V9m4 10V5m5 11V3m5 16V8m4 8v-6'],
  ['Ember','Warm coral on plum','#ff7955','M12 2C14 8 5 10 5 15a7 7 0 0 0 14 0c0-3-1-5-3-7 0 3-2 4-2 4 1-4 0-7-2-10Z'],
  ['Lagoon','Teal on pale aqua','#12b2ce','M2 7q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 17q3-3 6 0t6 0 7 0'],
  ['Midnight','Ice blue on navy','#638eff','M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z'],
  ['Sakura','Rose on blush pink','#ed70a2','M12 8C5 0 1 12 8 12c-8 7 4 11 4 4 7 8 11-4 4-4 8-7-4-11-4-4ZM12 11v2'],
  ['Dune','Burnt orange on sand','#d78a44','M2 17Q9 6 22 17M2 21h20M8 11a4 4 0 1 1 8 0'],
  ['Graphite','Lime on charcoal','#92bd3c','M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5']
]
const trigger = document.querySelector('#theme')
const list = document.querySelector('#theme-list')
const root = document.documentElement
const items = themes.map(([name, description, accent, path]) => {
  const item = document.createElement('button')
  item.type = 'button'
  item.value = name.toLowerCase()
  item.style.setProperty('--accent', accent)
  item.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>
    <div><b>${name}</b><span>${description}</span></div>`
  item.onclick = () => {
    applyTheme(item)
    close(true)
    try { localStorage.setItem('portfolio-theme', item.value) } catch {}
  }
  list.append(item)
  return item
})

const iconLink = document.querySelector('link[rel="icon"]')
const iconSource = iconLink?.href
const iconCache = new Map()
let iconImage

function drawFavicon(shift) {
  if (!iconLink || !iconImage) return
  if (iconCache.has(shift)) {
    iconLink.href = iconCache.get(shift)
    return
  }
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2)
  ctx.clip()
  ctx.filter = `hue-rotate(${shift}) saturate(1.25)`
  const drawSize = size * 1.28
  const offset = (size - drawSize) / 2
  ctx.drawImage(iconImage, offset, offset, drawSize, drawSize)
  const url = c.toDataURL('image/png')
  iconCache.set(shift, url)
  iconLink.href = url
}

function updateFavicon() {
  if (!iconLink || !iconSource) return
  const shift = getComputedStyle(root).getPropertyValue('--chip-shift').trim() || '0deg'
  if (iconImage) {
    drawFavicon(shift)
    return
  }
  const img = new Image()
  img.onload = () => {
    iconImage = img
    const currentShift = getComputedStyle(root).getPropertyValue('--chip-shift').trim() || '0deg'
    drawFavicon(currentShift)
  }
  img.src = iconSource
}

function applyTheme(item) {
  const dark = !['daylight','lagoon','sakura','dune'].includes(item.value)
  root.dataset.theme = item.value
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  const name = item.querySelector('b').textContent
  trigger.firstElementChild.textContent = name
  trigger.setAttribute('aria-label', 'Choose theme, current theme ' + name)
  items.forEach(button => button.setAttribute('aria-pressed', button === item))
  requestAnimationFrame(updateFavicon)
}
let saved
try { saved = localStorage.getItem('portfolio-theme') } catch {}
applyTheme(items.find(item => item.value === saved) || items[0])

function close(restoreFocus = false) {
  list.hidden = true
  trigger.setAttribute('aria-expanded', 'false')
  if (restoreFocus) trigger.focus({preventScroll:true})
}
function openList() {
  list.hidden = false
  trigger.setAttribute('aria-expanded', 'true')
  const current = list.querySelector('[aria-pressed=true]')
  list.scrollTop = current.offsetTop - (list.clientHeight - current.offsetHeight) / 2
  current.focus({preventScroll:true})
}
trigger.onclick = () => list.hidden ? openList() : close()
const palette = trigger.parentElement
palette.addEventListener('keydown', event => {
  const index = items.indexOf(event.target)
  const count = items.length
  const keys = {ArrowDown:(index+1)%count, ArrowUp:(index+count-1)%count, Home:0, End:count-1}
  if (event.key === 'Escape') close(true)
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  if (list.hidden) openList()
  else items[keys[event.key]].focus()
})
for (const event of ['pointerdown','focusin']) {
  document.addEventListener(event, e => {
    if (!list.hidden && !palette.contains(e.target)) close()
  })
}
