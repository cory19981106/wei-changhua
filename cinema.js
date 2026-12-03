// The frames and all text are rendered locally. No camera or microphone is needed.
;(()=>{
 const shelf=document.createElement('section')
 shelf.className='wrap reelShelf'
 shelf.innerHTML='<small>CHANGHUA　 /　 直式動畫放映室</small><div class="shelfTitle"><h2>把彰化拍成一支動畫</h2><button id="allFilm">七站合輯 ↗</button></div><div class="filmRoll">'+data.map(([n],i)=>'<button class="poster" data-film="'+i+'" aria-label="製作'+n+'動畫"><svg aria-hidden="true" viewBox="0 0 1000 450">'+landscape(i,i===5,'poster'+i)+'</svg><b>'+n+'</b><span>'+towns[i]+' ↗</span></button>').join('')+'</div>'
 $('.extras').after(shelf)
 $('#studio').onclick=()=>open(active)
 $('#allFilm').onclick=()=>open(7)
 shelf.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>open(+b.dataset.film))
 const cache=new Map()
 function art(key,box,w,h,body){
  if(!cache.has(key))cache.set(key,new Promise((ok,no)=>{
   const im=new Image();im.onload=()=>ok(im);im.onerror=no
   im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+box+'">'+body+'</svg>')
  }))
  return cache.get(key)
 }
 const get=i=>Promise.all([art('town'+i,'-60 0 820 400',1230,600,landmark(i)),art('pal'+i,'-54 -54 108 108',530,530,mascot(i)),art('mark'+i,'-50 -50 100 100',250,250,seal(i)),art('train','0 -4 380 55',760,110,many(3,car))])
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),3)
 function frame(c,assets,i,t,nightMode,msg){
  const [town,pal,mark,train]=assets,pi=Math.PI,osc=Math.sin(t*pi*4),cream='#fff6d8',ink=nightMode?cream:'#153f38'
  c.save();c.setTransform(1.5,0,0,1.5,0,0)
  function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
  function words(s,x,y,size,col,weight=750,limit=640){c.fillStyle=col;c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign='center';c.fillText(s,x,y,limit)}
  function hill(y,h,col,speed,phase){
   c.beginPath();c.moveTo(0,1280)
   for(let x=0;x<=724;x+=4)c.lineTo(x,y+h*Math.sin((x+speed*t)/148+phase)+h*.37*Math.cos((x+speed*t)/56))
   c.lineTo(724,1280);c.fillStyle=col;c.fill()
  }
  const grad=c.createLinearGradient(0,0,0,840)
  grad.addColorStop(0,nightMode?'#112c52':tint[i]);grad.addColorStop(1,nightMode?'#957699':'#fff4cf');c.fillStyle=grad;c.fillRect(0,0,720,1280)
  if(nightMode)for(let j=0;j<75;j++)dot(j*137%720,j*79%580,1.6+Math.sin(8*t+j),cream)
  dot(528,452-45*t,104,nightMode?'#fff1b1':'#f48641')
  for(let j=0;j<4;j++){
   let x=j*261-134+75*t,y=410+(j%2)*85
   c.save();c.globalAlpha=nightMode?.17:.73;c.fillStyle=cream
   c.beginPath();c.ellipse(x,y,115,8,0,0,2*pi);c.fill();dot(x-15,y-12,18,cream);dot(x+13,y-6,13,cream);c.restore()
  }
  words('C H A N G H U A     /     0'+(i+1)+'    —    0 7',360,126,17,ink)
  words(data[i][0],360,254+35*(1-ease(t*6)),100,ink,900)
  words(towns[i],360,315,29,ink,600)
  hill(550,53,nightMode?'#475676':'#86ad91',60,1)
  hill(620,42,nightMode?'#2c4b5b':'#417968',115,3)
  hill(741,28,nightMode?'#456259':'#9bb954',130,0)
  c.drawImage(town,18-55*t,442,820,400)
  hill(774,14,nightMode?'#284e4c':'#68a050',180,2)
  c.fillStyle='#314b46';c.fillRect(0,814,720,12)
  c.drawImage(train,1240*t-425,774,410,59)
  hill(850,21,'#1d6550',210,4)
  hill(930,28,'#123f39',270,1)
  for(let j=0;j<68;j++){let x=((j*103-195*t+900)%900)-80,y=911+j*31%57+10*Math.sin(j+t*6);dot(x,y,4+j%7,[cream,'#ffb452','#f58162'][j%3])}
  c.save();c.translate(488+22*osc,778-18*Math.abs(osc)+65*(1-ease(t*6)));c.rotate(.09*osc);c.drawImage(pal,-194,-194,388,388);c.restore()
  for(let j=0;j<21;j++){const x=(j*181+t*224)%760-20,y=360+(j*59+t*270)%592;dot(x,y,2+j%4,nightMode?'#ffe787':'#fff3c4')}
  const chars=Array.from(msg||greetings[i]),rows=chars.length>14?[chars.slice(0,14).join(''),chars.slice(14).join('')]:[chars.join('')]
  rows.forEach((s,j)=>words(s,360,1051+j*51-(rows.length-1)*20,37,cream,650,610))
  words('魏平政　／　彰化走讀　・　提案預覽',360,1166,19,'#e2e9d3',500)
  const pop=clamp((t-.58)*9)
  if(pop){c.save();c.translate(112,713);c.rotate(-.22);c.globalAlpha=pop;const r=77*(1+1.35*(1-pop)**2);c.drawImage(mark,-r,-r,2*r,2*r);c.restore()}
  if(t<.07){c.fillStyle='rgba(255,245,215,'+(.12*(1-t/.07))+')';c.fillRect(0,0,720,1280)}
  c.restore()
 }
 function open(first){
  panel(`<div class="trip studioGrid"><div class="monitor"><canvas width="1080" height="1920" aria-label="直式短片預覽"></canvas><div class="transport"><button id="runFilm">暫停</button><input type="range" id="seekFilm" aria-label="短片時間" min="0" max="1000" value="0"><output id="timeFilm"></output></div></div><div class="editor"><small>CHANGHUA　 /　 9:16</small><h3>做一支彰化小短片</h3><label>選擇片長與場景<select id="cutFilm">${data.map(([n],i)=>'<option value="'+i+'">'+n+'・'+towns[i]+'（6 秒）</option>').join('')}<option value="7">七站合輯（14 秒）</option></select></label><label>天空<select id="lookFilm"><option value="day">晴天</option><option value="night">星夜</option><option value="change">逐站入夜（合輯）</option></select></label><label>字幕（最多 28 字，留白使用各站原句）<input id="lineFilm" maxlength="28"></label><p class="fine">1080 × 1920 無聲動畫，可另加配樂。合輯自訂字幕會套用到每一站。畫面為地方意象，保留提案預覽字樣。</p><div class="tripBar"><button class="primary" id="renderFilm" disabled>製作影片</button><button id="stillFilm">存這一格</button><a id="takeFilm" hidden>下載影片</a></div><progress id="filmProgress" max="1" hidden></progress><p class="fine" role="status" id="filmStatus">正在準備插畫…</p><video id="watchFilm" controls playsinline hidden style="width:100%;max-height:38vh"></video></div></div>`)
  const canvas=$('.monitor canvas'),c=canvas.getContext('2d',{alpha:false}),cut=$('#cutFilm'),look=$('#lookFilm'),msg=$('#lineFilm'),seek=$('#seekFilm'),run=$('#runFilm'),time=$('#timeFilm'),make=$('#renderFilm'),save=$('#takeFilm'),status=$('#filmStatus'),bar=$('#filmProgress'),watch=$('#watchFilm'),still=$('#stillFilm')
  const share=document.createElement('button');share.textContent='分享影片';share.hidden=true;save.after(share)
  const mime=window.MediaRecorder&&canvas.captureStream&&['video/mp4;codecs=avc1.420028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))
  let assets,at=0,playing=!paused,origin=performance.now(),raf=0,rec=null,stream=null,url='',closed=false,failed=false
  cut.value=String(first);look.value=night?'night':first===7?'change':'day'
  const length=()=>+cut.value===7?14:6
  function clear(){share.hidden=true;share.onclick=null;watch.pause();watch.removeAttribute('src');watch.hidden=save.hidden=true;if(url)URL.revokeObjectURL(url);url=''}
  function lock(b){[cut,look,msg,seek,run,make,still].forEach(el=>el.disabled=b);make.disabled=b||!mime;bar.hidden=!b}
  function draw(){
   if(!assets)return
   const multi=+cut.value===7,i=multi?Math.min(6,Math.floor(at/2)):+cut.value,t=multi?(at-i*2)/2:at/6
   frame(c,assets[i],i,t,look.value==='night'||(look.value==='change'&&i>=4),msg.value.trim())
   seek.value=1000*at/length();bar.value=at/length();time.textContent=at.toFixed(1)+' / '+length()+'s';run.textContent=playing?'暫停':'播放'
  }
  function tick(now){
   if(closed)return
   if(playing){at=Math.max(0,(now-origin)/1000);if(at>=length()){at=length();playing=false}draw();if(!playing&&rec?.state==='recording')rec.stop()}
   if(playing)raf=requestAnimationFrame(tick)
  }
  function startPlay(on){cancelAnimationFrame(raf);playing=on;origin=performance.now()-at*1000;draw();if(on)raf=requestAnimationFrame(tick)}
  function reset(){
   clear();look.options[2].disabled=+cut.value!==7;if(look.options[2].disabled&&look.value==='change')look.value='day'
   msg.placeholder=+cut.value===7?'每一站使用不同字幕':greetings[+cut.value]
   status.textContent=mime?'將輸出 '+(mime.includes('mp4')?'MP4':'WebM')+'。製作時請保持此頁開啟，完成後再按下載。':'此瀏覽器不支援影片錄製，可使用「存這一格」下載 PNG。'
   at=0;startPlay(!paused)
  }
  function release(){stream?.getTracks().forEach(t=>t.stop());stream=null}
  function cancel(){failed=true;if(rec?.state==='recording')rec.stop();release();startPlay(false);lock(false);status.textContent='製作中斷，請保持畫面開啟後重試，或改存單張圖片。'}
  function hide(){if(document.hidden&&rec?.state==='recording')cancel()}
  document.addEventListener('visibilitychange',hide)
  modal.addEventListener('close',()=>{closed=true;cancelAnimationFrame(raf);if(rec?.state==='recording')rec.stop();release();clear();document.removeEventListener('visibilitychange',hide)},{once:true})
  run.onclick=()=>{if(at>=length())at=0;startPlay(!playing)}
  seek.oninput=()=>{at=length()*seek.value/1000;startPlay(false)}
  cut.onchange=look.onchange=reset
  msg.oninput=()=>{clear();draw();status.textContent='字幕已更新，可重新製作影片。'}
  still.onclick=()=>{
   startPlay(false)
   const title='彰化走讀_'+at.toFixed(1)+'秒.png'
   canvas.toBlob(blob=>{
    if(!blob||closed)return
    const a=document.createElement('a'),src=URL.createObjectURL(blob)
    a.href=src;a.download=title;document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(src),60000)
   },'image/png')
  }
  make.onclick=()=>{
   clear();failed=false;lock(true);at=0;startPlay(false)
   try{
    stream=canvas.captureStream(30)
    const chunks=[];rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:5500000})
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
    rec.onerror=cancel
    rec.onstop=()=>{
     release();if(closed||failed)return
     lock(false);if(!chunks.length){cancel();return}
     const ext=mime.includes('mp4')?'mp4':'webm',file=new Blob(chunks,{type:'video/'+ext})
     url=URL.createObjectURL(file);save.href=url;save.download='彰化走讀_'+(+cut.value===7?'七站合輯':data[+cut.value][0])+'.'+ext
     save.textContent='下載 '+ext.toUpperCase();watch.src=url;watch.hidden=save.hidden=false;const shareFile=new File([file],save.download,{type:file.type});if(navigator.share&&navigator.canShare?.({files:[shareFile]})){share.hidden=false;share.onclick=async()=>{try{await navigator.share({files:[shareFile]})}catch(e){if(e.name!=='AbortError')status.textContent='請改用下載影片。'}}}
     status.textContent='影片已完成（'+(file.size/1048576).toFixed(1)+' MB）。下方可播放成片，關閉前請先下載。'
    }
    rec.start();startPlay(true);status.textContent='正在製作，請保持頁面在前景約 '+length()+' 秒。'
   }catch{cancel()}
  }
  lock(true);bar.hidden=true
  Promise.all(data.map((_,i)=>get(i))).then(a=>{if(closed)return;assets=a;lock(false);reset()}).catch(()=>{status.textContent='插畫暫時無法載入，請關閉後再試。'})
 }
})()
