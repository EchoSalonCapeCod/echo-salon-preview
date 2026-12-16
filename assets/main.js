const toggle=document.querySelector('.toggle'),nav=document.querySelector('nav')
toggle.hidden=false
function show(open){
 toggle.setAttribute('aria-expanded',String(open))
 nav.classList.toggle('closed',!open)
}
show(false)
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
  document.querySelector('output').textContent='0'+(active+1)+' / 0'+slides.length
 })
}
nav.addEventListener('click',e=>{if(e.target.closest('a'))show(false)})
