// The illustrated route is a virtual tour, independent of stamp collection.
(()=>{
 const layer=$('#train').parentNode
 layer.insertAdjacentHTML('beforebegin','<g id="village"></g>')
 hero.insertAdjacentHTML('beforeend',`<div class="tourPass" aria-label="七站風景導覽"><button id="ride" aria-pressed="false">▶ 播放七站</button><button class="turn" id="before" aria-label="上一站風景">‹</button><button id="station" title="查看這一站"></button><button class="turn" id="after" aria-label="下一站風景">›</button><div class="meter"></div></div>`)
 $('.caption').insertAdjacentHTML('afterbegin','<button id="bell" aria-label="到站音效" aria-pressed="false">♫ 靜音</button>')
 let prev=active,clock=0,left=0,audio=null,sound=false,touch
 const play=$('#ride'),bell=$('#bell'),v=$('#village'),ticket=$('.tourPass')
 function chime(){
  if(!sound||!audio)return
  ;[0,4,7].forEach((step,j)=>{
   const tone=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+j*.14
   tone.frequency.value=330*2**((step+[0,2,4,5,7,9,12][active])/12)
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.07,t+.021);gain.gain.exponentialRampToValueAtTime(.0001,t+1.1)
   tone.connect(gain).connect(audio.destination);tone.start(t);tone.stop(t+1.12)
  })
 }
 bell.onclick=async()=>{try{audio??=new (window.AudioContext||window.webkitAudioContext)();await audio.resume();sound=!sound;bell.ariaPressed=String(sound);bell.textContent=sound?'♫ 有聲':'♫ 靜音';chime()}catch{bell.textContent='無音效';bell.disabled=true}}
 function scenery(i){
  const trees=canopyTree(22,315,1.05)+canopyTree(602,316,1.21)
  if(i===6)return trees+many(8,j=>canopyTree(75+j*63,290,1+.45*Math.sin(j)))+path('M-30 317Q90 254 264 296T686 283L690 330H-30','#59adbf')+many(21,j=>line('M'+(j*103%620)+' '+(306+j%5*4)+'h24','#d0f6e6',2))
  if(i===5)return trees+rect(90,155,460,162,'#f7ddb0')+rect(68,142,505,23,'#30504a')+many(7,j=>rect(113+j*60,206,37,110,'#356563'))+rect(224,97,184,78,'#fff8d9',6)+label(316,150,'田 中',42)+circle(464,181,19,'#fffce8')+line('M464 167v14l10 4','#214642',3)
  return (i===0?'':trees)+(i===4?many(5,j=>canopyTree(80+j*118,312,.8+.4*Math.sin(j))):'')+landmark(i)
 }
 function paint(i){
  const dir=(i-prev+7)%7<=3?1:-1;prev=i
  $('#station').innerHTML='<small>STOP 0'+(i+1)+'　/　07</small><strong>'+data[i][0]+'・'+towns[i]+'</strong>'
  ticket.style.setProperty('--pass',tint[i]);ticket.style.setProperty('--distance',(i+1)*100/7+'%')
  $('#sky stop:last-child').setAttribute('stop-color',['#98d5dc','#c1b6df','#a3d6bf','#efc199','#f5b5bc','#88c4df','#9ccac3'][i])
  v.innerHTML=group(1110,351,.71,scenery(i))
  animate(v,[{opacity:0,transform:'translateX('+dir*310+'px)'},{opacity:1,transform:'translateX(0)'}],830)
  animate($('#station'),[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],380)
  chime()
 }
 function stop(){clearInterval(clock);clock=0;play.ariaPressed='false';play.textContent='▶ 播放七站';ticket.classList.remove('riding')}
 function step(n){stop();select((active+n+7)%7)}
 play.onclick=()=>{
  if(clock)return stop()
  left=6;play.ariaPressed='true';play.textContent='Ⅱ 停止導覽';ticket.classList.add('riding');chime()
  clock=setInterval(()=>{if(!left||modal.open||document.hidden||hero.getBoundingClientRect().bottom<100)return stop();left--;select((active+1)%7)},3200)
 }
 $('#before').onclick=()=>step(-1);$('#after').onclick=()=>step(1)
 $('#station').onclick=()=>{stop();visit(active)}
 document.addEventListener('townchange',e=>paint(e.detail))
 document.addEventListener('click',e=>{if(clock&&!e.target.closest('#ride,#bell,#light'))stop()},true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 hero.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
 hero.addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))step(dx<0?1:-1)},{passive:true})
 route.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>step(i-active))
 paint(active)
})()
