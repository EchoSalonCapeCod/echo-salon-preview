const toggle=document.querySelector('.toggle'),nav=document.querySelector('nav')
toggle.hidden=false
const narrow=matchMedia('(max-width:1000px)')
const bookButton=document.querySelector('header .button')
function alignMenu(){
 if(narrow.matches)toggle.before(bookButton)
 else nav.after(bookButton)
 show(false)
}
narrow.addEventListener('change',alignMenu)
function show(open){
 toggle.setAttribute('aria-expanded',String(open))
 nav.classList.toggle('closed',!open)
}
alignMenu()
toggle.onclick=()=>show(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){show(false);toggle.focus()}
})
const slides=document.querySelectorAll('.hero img')
if(slides.length){
 let active=0
 document.querySelector('.controls').hidden=false
 document.querySelectorAll('.controls button').forEach((button,i)=>button.onclick=()=>{
  active=(active+(i?1:-1)+slides.length)%slides.length
  slides.forEach((img,j)=>img.hidden=j!==active)
  document.querySelector('output').textContent='Photo '+(active+1)+' of '+slides.length+'. '+slides[active].alt
  document.querySelector('.counter').textContent='0'+(active+1)+' / 0'+slides.length
 })
}
nav.addEventListener('click',e=>{if(e.target.closest('a'))show(false)})

;(()=>{
 const cards=document.querySelector('#looks .tiles'),bar=document.querySelector('.ig-controls')
 if(!cards||!bar)return
 const items=[...cards.children], [back,pause,next]=bar.querySelectorAll('button')
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let i=0,playing=!media.matches,hover=false,start,timer
 function schedule(){
  clearInterval(timer)
  pause.textContent=playing?'Pause':'Play'
  if(playing&&!hover&&!document.hidden)timer=setInterval(()=>move(1),6500)
 }
 function move(step){
  i=(i+step+items.length)%items.length
  items.forEach((a,j)=>a.hidden=i!==j)
  bar.querySelector('span').textContent=(i+1)+' / '+items.length
 }
 function manual(step){playing=false;move(step);schedule()}
 cards.classList.add('ig-active')
 bar.hidden=false
 back.onclick=()=>manual(-1)
 next.onclick=()=>manual(1)
 pause.onclick=()=>{playing=!playing;schedule()}
 cards.onmouseenter=()=>{hover=true;schedule()}
 cards.onmouseleave=()=>{hover=false;schedule()}
 cards.onfocusin=()=>manual(0)
 cards.ontouchstart=e=>{start=e.touches[0].clientX}
 cards.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>48)manual(dx<0?1:-1)}
 media.addEventListener('change',()=>{if(media.matches)manual(0)})
 document.addEventListener('visibilitychange',schedule)
 move(0);schedule()
})()
