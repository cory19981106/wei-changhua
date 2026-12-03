// Keep the existing train and fields in front of the portrait at every viewport size.
;(()=>{
 const svg=$('.art svg'),near=document.createElementNS(svg.namespaceURI,'svg')
 near.setAttribute('viewBox','0 0 1600 800');near.setAttribute('preserveAspectRatio','none')
 near.setAttribute('aria-hidden','true');near.classList.add('meadow')
 const rail=$('#village').previousElementSibling
 near.append(rail,$('#train').parentNode,$('#fields'),svg.lastElementChild)
 hero.append(near)
 const sun=$('#orb'),birds=$('#birds')
 sun.parentNode.insertBefore(document.createElementNS(svg.namespaceURI,'g'),sun).append(sun)
 function positionSun(){
  const w=hero.clientWidth,h=hero.clientHeight,m=w<=760,r=m?Math.min(58,w*.13):Math.min(94,w*.068)
  const x=m?(1.50/1.72)*1600:949,y=m?800*.34:192
  sun.parentNode.setAttribute('transform','translate('+x+' '+y+') scale('+(r*1600/(115*w*(m?1.72:1)))+' '+(r*800/(115*h))+') translate(-1220 -235)')
 }
 new ResizeObserver(positionSun).observe(hero);positionSun()
 birds.parentNode.insertBefore(document.createElementNS(svg.namespaceURI,'g'),birds).append(birds)
 birds.parentNode.setAttribute('transform','translate(-396 -76)')
 const sync=()=>{
  const name=data[active][0]
  $('.atlas>b').textContent=name+'　·　點地圖換站'
  $('.localFilm').setAttribute('aria-label','看'+name+'相關影片')
 }
 document.addEventListener('townchange',sync);sync()
})()
