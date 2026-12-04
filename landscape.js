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

// A miniature wooden railway. Orthographic projection and a depth buffer keep
// moving parts correctly occluded, including on devices without WebGL.
;(()=>{
 const atlas=$('.atlas'),map=$('#map'),title=atlas.querySelector('b')
 const wrap=document.createElement('div')
 wrap.className='woodStage'
 wrap.innerHTML='<canvas tabindex="0" aria-label="立體木製小鎮，左右拖曳或用方向鍵旋轉"></canvas><div class="woodNav"><button aria-label="上一個立體小鎮">‹</button><button class="woodTown"></button><button aria-label="下一個立體小鎮">›</button></div>'
 const toggle=document.createElement('button');toggle.className='woodToggle'
 atlas.insertBefore(toggle,title);atlas.insertBefore(wrap,map)
 const canvas=wrap.querySelector('canvas'),ctx=canvas.getContext('2d'),buttons=wrap.querySelectorAll('button')
 if(!ctx){wrap.remove();toggle.remove();return}
 const N=480,pi=Math.PI,T=2*pi,C=Math.cos,S=Math.sin
 canvas.width=canvas.height=N
 const image=ctx.createImageData(N,N),pixels=image.data,depth=new Float32Array(N*N)
 const palette=new Map()
 function rgb(hex){if(!palette.has(hex)){const n=parseInt(hex,16);palette.set(hex,[n>>16,n>>8&255,n&255])}return palette.get(hex)}
 const cream='fff0c2',wood='dda76a',brown='81482b',navy='214d6d',red='da4933',green='45875f',gold='ffba32',mint='83bc75',white='fff7df'
 let faces3=[],matrix=[1,0,0,0,1,0,0,0,1,0,0,0]
 function tr(x,y,z){let m=matrix;return [m[0]*x+m[1]*y+m[2]*z+m[9],m[3]*x+m[4]*y+m[5]*z+m[10],m[6]*x+m[7]*y+m[8]*z+m[11]]}
 function at(x,y,z,a,fn,roll=0){
  const old=matrix,o=tr(x,y,z),ca=C(a),sa=S(a),cr=C(roll),sr=S(roll)
  let v=[[ca*cr,sr,-sa*cr],[-ca*sr,cr,sa*sr],[sa,0,ca]].map(p=>tr(...p).map((u,k)=>u-old[9+k]))
  matrix=[v[0][0],v[1][0],v[2][0],v[0][1],v[1][1],v[2][1],v[0][2],v[1][2],v[2][2],...o];fn();matrix=old
 }
 function face(col,...pts){
  let p=pts.map(q=>tr(...q)),a=p[0],b=p[1],d=p[2],u=b.map((x,k)=>x-a[k]),v=d.map((x,k)=>x-a[k])
  let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0],len=Math.hypot(x,y,z)||1
  let color=rgb(col),timber=[wood,brown,'f4c887','b97a42'].includes(col)
  for(let k=2;k<p.length;k++)faces3.push([a,p[k-1],p[k],x/len,y/len,z/len,color,timber])
 }
 function box(x,y,z,w,h,d,col){
  let l=x-w/2,r=x+w/2,b=y,t=y+h,f=z+d/2,k=z-d/2
  face(col,[l,b,f],[r,b,f],[r,t,f],[l,t,f]);face(col,[r,b,k],[l,b,k],[l,t,k],[r,t,k])
  face(col,[r,b,f],[r,b,k],[r,t,k],[r,t,f]);face(col,[l,b,k],[l,b,f],[l,t,f],[l,t,k])
  face(col,[l,t,f],[r,t,f],[r,t,k],[l,t,k]);face(col,[l,b,k],[r,b,k],[r,b,f],[l,b,f])
 }
 function drum(x,y,z,r,h,col,top=r,n=24){
  for(let j=0;j<n;j++){let a=j*T/n,b=(j+1)*T/n,p=[x+r*C(a),y,z+r*S(a)],q=[x+r*C(b),y,z+r*S(b)],u=[x+top*C(a),y+h,z+top*S(a)],v=[x+top*C(b),y+h,z+top*S(b)]
   face(col,p,u,v,q);face(col,[x,y+h,z],v,u);if(top!==r||r<.6)face(col,[x,y,z],p,q)
  }
 }
 function ball(x,y,z,r,col,sy=1,n=12){
  const point=(a,b)=>[x+r*C(a)*C(b),y+r*sy*S(b),z+r*S(a)*C(b)]
  for(let j=0;j<n;j++)for(let k=0;k<8;k++){let a=j*T/n,b=(j+1)*T/n,l=(k-4)*pi/8,h=l+pi/8
   let p=point(a,l),q=point(a,h),v=point(b,h),u=point(b,l)
   if(k===7)face(col,p,q,u);else face(col,p,q,v,u)
  }
 }
 function pine(x,z,h,c){drum(x,0,z,.042,h*.43,brown,.032,9);drum(x,h*.2,z,h*.26,h*.6,c,.028,12);drum(x,h*.48,z,h*.19,h*.55,c,.015,12)}
 function house3(x,z,a,roof,w=.68,h=.52){
  at(x,0,z,a,()=>{
   box(0,0,0,w,h,.53,cream)
   for(let side of [-1,1]){
    face(cream,[-w/2,h,side*.265],[w/2,h,side*.265],[0,h+.35,side*.265])
    at(side*w*.25,h+.14,0,0,()=>box(0,0,0,Math.hypot(w/2,.35)+.12,.065,.71,roof),-side*Math.atan2(.35,w/2))
    box(0,0,side*.27,.14,.31,.025,brown)
    for(let j of [-1,1]){box(j*w*.3,.19,side*.27,.103,.149,.025,navy);box(j*w*.3,.245,side*.288,.103,.016,.01,white)}
    box(side*w*.503,.21,0,.017,.15,.23,navy)
   }
   box(w*.28,h+.12,-.13,.092,.31,.103,brown)
  })
 }
 function blossom(x,y,z,c,r){for(let k=0;k<6;k++)ball(x+C(k*T/6)*r,y+S(k*T/6)*r,z,r*.66,c,1,6);ball(x,y,z+r*.3,r*.62,gold,1,7)}
 function build(i){
  faces3=[]
  drum(0,-.54,0,1.24,.09,brown,1.32,64);drum(0,-.45,0,1.32,.35,wood,1.32,64)
  drum(0,-.12,0,1.33,.043,'b97a42',1.33,64);drum(0,-.08,0,1.36,.075,'f4c887',1.36,64)
  drum(0,-.005,0,1.36,.016,cream,1.33,64);drum(0,.011,0,.91,.026,'a4bd62',.89,48)
  for(let j=0;j<64;j++){let a=j*T/64;at(1.09*S(a),.013,1.09*C(a),a,()=>box(0,0,0,.036,.016,.21,brown))}
  for(let r of [1.02,1.16])for(let j=0;j<64;j++){let a=j*T/64;at(r*S(a),.031,r*C(a),a,()=>box(0,0,0,.125,.02,.017,'554841'))}
  for(let j=0;j<12;j++){let a=T*j/12;at(1.317*S(a),-.33,1.317*C(a),a,()=>box(0,0,0,.035,.12,.012,'f4c887'),.52)}
  pine(-.74,-.19,.83,green);pine(.73,-.22,.94,'28765b');pine(.55,-.56,.68,mint);pine(-.62,.38,.49,mint)
  house3(.28,-.32,-.25,[red,'9762ad','428174','cc633c','d95366','277597','be4e33'][i],.66,i===5?.69:.53)
  if(i===0){drum(-.31,.03,-.16,.29,1.07,cream,.18);drum(-.31,1.10,-.16,.26,.34,red,.018);box(-.31,.05,.115,.13,.24,.035,brown);box(-.31,.57,.072,.10,.15,.03,navy)}
  if(i===1){for(let x of [-.55,.45])box(x,.02,.29,.052,.84,.052,brown);box(-.05,.86,.29,1.15,.065,.10,brown);for(let j=0;j<6;j++)ball(-.54+j*.19,.95,.29,.15,green,.55,8);for(let x of [-.36,0,.34])for(let k=0;k<3;k++)for(let j=0;j<3-k;j++)ball(x+(j-1+k*.5)*.088,.78-k*.105,.34,.067,'9354ad',1,8)}
  if(i===2){for(let j=0;j<5;j++){let x=-.53+j*.25,z=.38+.08*S(j);drum(x,.03,z,.105,.17,'bc6339',.134);pine(x,z,.66+.18*C(j*3),j%2?green:mint)}pine(-.3,-.23,1.48,green)}
  if(i===3){for(let x of [-.61,.61])box(x,.02,.26,.04,.93,.04,brown);box(0,.94,.26,1.26,.019,.02,brown);[red,navy,gold].forEach((c,j)=>at(-.39+j*.38,.45,.28,0,()=>{box(0,.03,0,.155,.46,.10,c);box(0,.37,0,.17,.075,.11,cream);box(.064,0,0,.28,.16,.10,c);ball(.195,.08,0,.071,cream,1,8)},.14));drum(-.3,.04,-.32,.22,.61,red);for(let y of [.04,.64])drum(-.3,y,-.32,.27,.05,wood)}
  if(i===4){for(let j=0;j<12;j++){let x=(j%4-1.5)*.30,z=.08+Math.floor(j/4)*.24,y=.69-z*.65+.055*S(j);drum(x,.04,z,.018,y,green,.018,6);blossom(x,y,z,['ff8674','fff2c7','ef5190','ffb128'][j%4],.081)}blossom(-.34,1,-.22,'ff86a5',.19);drum(-.34,.03,-.22,.033,.96,green)}
  if(i===5){box(0,.03,.29,1.31,.13,.38,wood);for(let x of [-.53,.53])box(x,.15,.27,.046,.52,.046,navy);box(0,.67,.29,1.39,.065,.45,green);box(-.38,.05,-.16,.27,1.17,cream);ball(-.38,1.09,.001,.16,navy,1,14);ball(-.38,1.09,.027,.146,white,1,14);box(-.38,1.08,.176,.015,.106,.01,brown);box(-.38,1.08,.176,.08,.019,.01,brown)}
  if(i===6){pine(-.3,-.32,1.35,green);drum(0,.035,.34,.49,.025,'62c3db',.5);ball(0,.31,.38,.235,brown,1.2);for(let x of [-.32,.32])ball(x,.70,.38,.135,brown);ball(0,.70,.38,.337,'ad714a');ball(0,.66,.58,.256,cream,.82);for(let x of [-.092,.092])ball(x,.69,.806,.026,'392b2a',1,8);ball(0,.61,.832,.026,brown,.64,8)}
  if(i!==4&&i!==6)for(let j=0;j<5;j++)ball((j-2)*.148,.095,.69,.079,[gold,red,white][j%3],1,8)
  return faces3
 }
 function moving(i,t){
  faces3=[]
  if(i===0)at(-.31,1,.155,0,()=>{for(let k=0;k<4;k++)at(0,0,0,0,()=>{box(0,0,0,.03,.61,.036,brown);box(.047,.19,0,.115,.43,.028,'bc6938');for(let j=0;j<4;j++)box(.048,.23+j*.097,.018,.118,.016,.012,cream)},k*pi/2);ball(0,0,.033,.072,gold,1,9)},t*.85)
  for(let j=0;j<3;j++){let a=t*.75-j*.49
   at(1.09*S(a),.08,1.09*C(a),a,()=>{
    const col=[red,navy,gold][j]
    box(0,.04,0,.44,.16,.22,col);box(-.055,.20,0,.31,.16,.22,cream);box(-.055,.36,0,.36,.046,.27,col)
    for(let side of [-1,1])for(let x of [-.13,.13]){ball(x,.04,side*.11,.068,'363646',1,9);ball(x,.04,side*.163,.021,gold,1,6);box(x*.56-.054,.22,side*.111,.084,.11,.014,navy)}
    if(!j){drum(.139,.2,0,.045,.14,brown,.07,10);ball(.226,.15,0,.044,white,1,8)}
   })
  }
  return faces3
 }
 const shadow=new Float32Array(N*N)
 let yaw=-.34,tilt=.45,t=0,drag=null,visible=true,shown=true,raf=0,last=0,base=build(active)
 function project(p,a,b){
  let x=p[0]*C(a)-p[2]*S(a),z=p[0]*S(a)+p[2]*C(a)
  const scale=b>.5?161-(b-.5)*68:161,center=301-Math.max(0,b-.5)*100
  return [240+scale*x,center-scale*(p[1]*C(b)-z*S(b)),scale*(p[1]*S(b)+z*C(b))]
 }
 function raster(f,light){
  const a=light?1:yaw,b=light?.88:tilt,A=project(f[0],a,b),B=project(f[1],a,b),D=project(f[2],a,b)
  let x=B[0]-A[0],y=B[1]-A[1],u=D[0]-A[0],v=D[1]-A[1],det=x*v-y*u
  if(Math.abs(det)<.001)return
  const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],D[0]))),x1=Math.min(N-1,Math.ceil(Math.max(A[0],B[0],D[0]))),y0=Math.max(0,Math.floor(Math.min(A[1],B[1],D[1]))),y1=Math.min(N-1,Math.ceil(Math.max(A[1],B[1],D[1])))
  const buf=light?shadow:depth,dir=det<0?1:-1,L=dir*(.536*f[3]+.771*f[4]+.344*f[5]),shade=.68+.38*Math.max(0,L)+.065*dir*f[4],col=f[6],spec=Math.pow(Math.max(0,dir*(f[3]*(.536+S(yaw)*C(tilt))+f[4]*(.771+S(tilt))+f[5]*(.344+C(yaw)*C(tilt)))/Math.sqrt(2+2*(.536*S(yaw)*C(tilt)+.771*S(tilt)+.344*C(yaw)*C(tilt)))),20)*27
  let q=light?null:f.slice(0,3).map(p=>project(p,1,.88))
  for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){
   let dx=k+.5-A[0],dy=j+.5-A[1],h=(dx*v-dy*u)/det,g=(dy*x-dx*y)/det,m=1-h-g
   if(h<-.00001||g<-.00001||m<-.00001)continue
   const z=m*A[2]+h*B[2]+g*D[2],idx=j*N+k
   if(z<=buf[idx])continue
   buf[idx]=z;if(light)continue
   const sx=Math.floor(m*q[0][0]+h*q[1][0]+g*q[2][0]),sy=Math.floor(m*q[0][1]+h*q[1][1]+g*q[2][1]),sz=m*q[0][2]+h*q[1][2]+g*q[2][2],blocked=shadow[sy*N+sx]>sz+2.8
   let value=shade*(blocked?.79:1),gloss=blocked?0:spec
   if(f[7]){let Y=m*f[0][1]+h*f[1][1]+g*f[2][1],X=m*f[0][0]+h*f[1][0]+g*f[2][0];value+=.035*S(175*Y+2*S(X*7))+.019*S(X*85+Y*180)}
   pixels[idx*4]=col[0]*value+gloss;pixels[idx*4+1]=col[1]*value+gloss;pixels[idx*4+2]=col[2]*value+gloss+(blocked?6:0);pixels[idx*4+3]=255
  }
 }
 function draw(){
  const all=base.concat(moving(active,t));pixels.fill(0);depth.fill(-1e6);shadow.fill(-1e6)
  for(const f of all)raster(f,true)
  for(const f of all)raster(f,false)
  ctx.putImageData(image,0,0)
 }
 function tick(now){
  raf=0;if(!shown||!visible||paused||document.hidden||modal.open){last=0;return}
  if(now-last>=48){const dt=last?Math.min(.09,(now-last)/1000):0;last=now;t+=dt;if(!drag)yaw+=dt*.14;draw()}
  raf=requestAnimationFrame(tick)
 }
 function wake(){if(!raf)raf=requestAnimationFrame(tick)}
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;wake()}).observe(hero)
 new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 new MutationObserver(wake).observe(modal,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',wake)
 function mode(value){
  shown=value;atlas.classList.toggle('isWood',value);toggle.textContent=value?'切換七鄉鎮地圖':'回到立體小鎮'
  toggle.setAttribute('aria-expanded',String(!value));toggle.setAttribute('aria-controls','map')
  if(value){draw();wake()}
 }
 toggle.onclick=()=>mode(!shown)
 $('nav a[href="#places"]').addEventListener('click',()=>mode(false))
 function syncWood(){yaw=-.34;tilt=.45;t=0;base=build(active);buttons[1].textContent=data[active][0]+'　↗';buttons[1].ariaLabel='走進'+data[active][0]+'，查看政見與集章';canvas.setAttribute('aria-label',data[active][0]+'立體小鎮，拖曳或用方向鍵旋轉');if(shown)draw()}
 document.addEventListener('townchange',syncWood)
 buttons[0].onclick=()=>select((active+6)%7);buttons[2].onclick=()=>select((active+1)%7);buttons[1].onclick=()=>visit(active)
 for(const e of ['touchstart','touchend'])wrap.addEventListener(e,ev=>ev.stopPropagation(),{passive:true})
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,tilt]}
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*5/canvas.clientWidth;tilt=Math.max(.25,Math.min(.68,drag[3]+(e.clientY-drag[1])*.003));if(paused)draw()}
 canvas.onlostpointercapture=()=>{drag=null}
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.22:e.key==='ArrowLeft'?-.22:0;tilt=Math.max(.25,Math.min(.68,tilt+(e.key==='ArrowUp'?.05:e.key==='ArrowDown'?-.05:0)));draw()}
 syncWood();mode(true)
})()
