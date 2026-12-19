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
 const section=document.querySelector('#looks')
 if(!section)return
 async function load(){
  const signal=AbortSignal.timeout(12000)
  const response=await fetch('https://feeds.behold.so/YiDO5jzuQybemiNQ891m',{signal,credentials:'omit',referrerPolicy:'no-referrer'})
  if(!response.ok)return
  const {posts}=await response.json()
  const grid=document.createElement('div')
  grid.className='feed'
  for(const post of posts.slice(0,6)){
   const src=post.sizes?.medium?.mediaUrl
   if(!/^https:\/\/(?:[\w-]+\.)*behold\.pictures\//i.test(src)||
      !/^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel|tv)\/[\w-]+\/?$/.test(post.permalink))continue
   const link=document.createElement('a'),img=new Image()
   link.href=post.permalink
   img.referrerPolicy='no-referrer'
   img.alt='Echo Salon on Instagram: '+(post.prunedCaption||post.caption||post.permalink).slice(0,110)
   img.src=src
   link.append(img)
   if(post.mediaType==='VIDEO'){
    const badge=document.createElement('span')
    badge.textContent='▶ Reel'
    link.append(badge)
   }
   grid.append(link)
  }
  await Promise.all([...grid.querySelectorAll('img')].map(img=>img.decode().catch(()=>img.parentNode.remove())))
  if(grid.childElementCount)section.querySelector('.tiles').replaceWith(grid)
 }
 const start=()=>load().catch(()=>{}) // Keep local links if Behold is unavailable.
 if(!('IntersectionObserver' in window))return start()
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();start()}
 },{rootMargin:'450px'})
 observer.observe(section)
})()
