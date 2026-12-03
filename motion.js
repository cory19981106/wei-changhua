// Shared town selection keeps the balloon passenger, route strip and map in sync.
const hero=$('.hero'),sky=$('.art'),balloon=$('#balloon'),route=$('.stops'),story=$('#story')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const daylight=$('#light')
let night=false
$('#skyLights').innerHTML=many(47,i=>`<circle cx="${620+rand()*950}" cy="${20+rand()*305}" r="${1+rand()*2}" fill="#ffefba" style="animation-delay:-${i%5}s"/>`)
$('#orb').insertAdjacentHTML('beforeend','<circle class="mooncut" cx="1263" cy="194" r="95" fill="#204562"/>')
daylight.onclick=()=>{
 night=!night;hero.classList.toggle('night',night)
 daylight.textContent=night?'☀ 切換日景':'☾ 切換夜景'
}
const breeze=document.createElement('div');breeze.className='breeze';breeze.setAttribute('aria-hidden','true')
breeze.innerHTML=many(17,i=>`<i style="--y:${12+rand()*82}%;--period:${9+rand()*12}s;--lag:-${rand()*21}s;--hue:${['#ffd467','#ec8752','#fff5c1','#91ba6a'][i%4]}"></i>`)
hero.append(breeze)
const canopy=`<g stroke="#53392e" stroke-width="3.2" stroke-linejoin="round"><path d="M41 137L61 211M139 137L119 211" fill="none"/><path d="M60 165C49 146 9 122 9 83A81 77 0 0 1 171 83C171 122 131 146 120 165Z" fill="#ed6845"/><path d="M69 165C52 131 34 119 34 80C34 36 66 9 90 6C114 9 146 36 146 80C146 119 128 131 111 165Z" fill="#fff0bc"/><path d="M82 165C75 128 69 107 69 78Q69 25 90 6Q111 25 111 78C111 107 105 128 98 165Z" fill="#ffb53e"/><path d="M60 165h60l-4 9H64Z" fill="#754431"/><path d="M23 75Q26 54 40 40" stroke="#fff7d6" stroke-width="7" stroke-linecap="round" fill="none" opacity=".72"/></g>`
balloon.innerHTML=`<svg viewBox="0 0 180 267" aria-hidden="true">${canopy}<g transform="translate(90 202) scale(.81)" id="rider"></g><path d="M54 211h72l-7 39q-28 10-58 0Z" fill="#bc7137" stroke="#563e2e" stroke-width="4"/><rect x="50" y="208" width="80" height="12" rx="5" fill="#f5b958" stroke="#563e2e" stroke-width="4"/><path d="M78 233q0-10 12-3q12-7 12 3l-12 10Z" fill="#fff2cd"/></svg><span></span>`
balloon.onclick=()=>select((active+1)%7)
route.innerHTML=data.map(([n],i)=>`<button data-stop="${i}" aria-label="前往${n}"><svg aria-hidden="true" viewBox="-47 -47 94 94">${mascot(i)}</svg>${n}</button>`).join('')
route.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{select(i);$('#places').scrollIntoView({block:'start'})})
let last=active
function animate(el,frames,ms=420){
 if(!el||paused)return
 el.getAnimations().filter(a=>!a.animationName).forEach(a=>a.cancel())
 el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.72,.22,1)'})
}
function syncTown(i){
 const dir=(i-last+7)%7<=3?1:-1
 last=i
 $('#rider').innerHTML=mascot(i)
 $('#balloon span').textContent=data[i][0]+'　›'
 balloon.ariaLabel=data[i][0]+'的'+land[i][4]+'搭熱氣球，點一下換下一站'
 route.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#places').style.setProperty('--accent',land[i][2])
 animate($('#rider .mascot'),[{transform:'translateY(12px) scale(.66)'},{transform:'translateY(-14px) rotate(-10deg)',offset:.47},{transform:'none'}],530)
 animate($('.region[aria-pressed=true] .mascot'),[{transform:'scale(1)'},{transform:'translateY(-18px) rotate(-10deg) scale(1.14)',offset:.45},{transform:'translateY(2px) scale(1.04,.95)',offset:.78},{transform:'none'}],550)
 animate(story,[{opacity:.35,transform:'translateX('+dir*27+'px)'},{opacity:1,transform:'none'}])
}
document.addEventListener('townchange',e=>syncTown(e.detail));syncTown(active)
let start
story.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
story.addEventListener('touchend',e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;if(Math.abs(dx)>64&&Math.abs(dx)>2*Math.abs(dy))select((active+(dx<0?1:6))%7)},{passive:true})
let frame=0,px=0,py=0
function update(){frame=0;const box=hero.getBoundingClientRect(),y=paused?0:Math.min(1,Math.max(0,-box.top/box.height));hero.style.setProperty('--orbit',paused?'none':`translate(${px*13}px,${y*57+py*9}px)`);hero.style.setProperty('--far',paused?'none':`translateY(${y*28+py*3}px)`);hero.style.setProperty('--near',paused?'none':`translate(${-px*12}px,${-y*20-py*3}px)`);hero.style.setProperty('--floatX',paused?'0px':px*15+'px');hero.style.setProperty('--floatY',paused?'0px':y*85+py*6+'px');document.documentElement.style.setProperty('--progress',Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))))}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;let b=hero.getBoundingClientRect();px=e.clientX/b.width-.5;py=(e.clientY-b.top)/b.height-.5;schedule()})
hero.addEventListener('pointerleave',()=>{px=py=0;schedule()})
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
function applyMotion(){
 document.documentElement.classList.toggle('still',paused)
 document.getAnimations().forEach(a=>{if(a.animationName)return;if(paused)a.finish()})
 schedule()
}
$('#motion').addEventListener('click',applyMotion)
reduce.addEventListener('change',()=>{paused=reduce.matches;motion();applyMotion()})
applyMotion()
const sections=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){animate(e.target,[{transform:'translateY(23px)',opacity:.25},{transform:'none',opacity:1}],520);sections.unobserve(e.target)}}),{threshold:.08})
document.querySelectorAll('.block h2,.spread,#qs,#cases').forEach(el=>sections.observe(el))
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open)animate(e.target.lastElementChild,[{transform:'translateY(-7px)',opacity:.2},{transform:'none',opacity:1}],260)},true)
