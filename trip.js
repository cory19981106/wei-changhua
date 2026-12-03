// Illustrated stops and postcards share the same vector scenery.
// No names, messages or travel records are sent to a server.
const towns=['蜜餞街角','葡萄棚下','綠意苗圃','織襪工坊','花田小徑','車站月台','溪畔山林']
const tint=['#f9d6a1','#dbc9ee','#d0e3ad','#f6c2a5','#fac8cf','#b8dfe8','#c1dbbb']
const greetings=['把今天的甜，留一點給明天。','在葡萄棚下，等一季的好滋味。','慢慢長大，也是一種前進。','一針一線，織進生活裡。','帶一點花香回家。','下一班車，往想念的地方。','沿著溪水，慢慢走回家。']
const group=(x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const line=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`
const label=(x,y,t,n,c='#173e38',anchor='middle',weight=700)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-family="sans-serif" font-size="${n}" font-weight="${weight}">${esc(t)}</text>`
const petals=(c)=>'<g class="petal">'+many(7,k=>circle(12*Math.cos(k*.898),12*Math.sin(k*.898),8,c))+circle(0,0,7,'#f9b839')+'</g>'
const canopyTree=(x,y,s)=>group(x,y,s,rect(-5,-85,10,85,'#634634')+circle(0,-95,46,'#226155')+circle(-20,-116,33,'#54944f')+circle(18,-127,26,'#85af53'))
const shop=(x,name,paint)=>group(x,310,1,rect(0,-144,206,144,'#fff0cb')+rect(20,-75,166,75,'#345a56')+rect(46,-188,114,45,'#783c2b',5)+label(103,-157,name,23,'#fff0cd')+many(10,j=>rect(j*22-7,-117,23,44,j%2?'#ffefc8':paint,6))+many(6,j=>rect(30+j*25,-36,20,29,'#ffd686',4)+rect(29+j*25,-39,22,5,paint,2)))
function landmark(i){
 switch(i){
 case 0:return shop(80,'蜜餞行','#e56940')+shop(315,'街角茶舖','#508a78')+canopyTree(21,321,1.1)
 case 1:return many(5,j=>rect(j*145+26,138,9,185,'#815d3d'))+rect(0,138,637,12,'#815d3d')+many(38,j=>circle(j*17,131+12*Math.sin(j),23,'#386a43'))+many(11,j=>group(37+j*56,167+10*Math.cos(j),.8,icons[1]))
 case 2:return many(18,j=>canopyTree(20+j*35,310+15*Math.sin(j),.62+.28*Math.cos(j)))+many(8,j=>group(34+j*76,326,.72,icons[2]))
 case 3:return rect(50,181,512,132,'#dfa474')+many(3,j=>group(50+j*170,181,1,path('M0 0L170-73V0','#b65842')+rect(25,20,120,55,'#36555a')+many(3,k=>rect(52+k*31,20,4,55,'#f2cea2'))))+line('M45 250Q292 316 587 245','#373d39',3)+many(7,j=>group(86+j*74,286+30*Math.sin(j*.51),.68,icons[3]))
 case 4:return many(4,j=>many(16,k=>group(k*42+j*6,252+j*26+12*Math.sin(k*.45),.55+.17*j,petals(['#fff5c7','#fe9fad','#df6358','#ffdb51'][j]))))
 case 5:return many(9,j=>rect(35+j*129,265,13,75,'#5b736a'))+rect(0,258,1000,13,'#3c524c')+'<g transform="translate(180 226)"><g class="passing">'+many(3,car)+'</g></g>'+group(85,308,1,rect(0,-172,9,172,'#375358')+rect(-24,-187,152,65,'#fffae9',6)+label(52,-147,'田 中',28)+rect(-24,-133,152,10,'#228776'))
 case 6:return path('M0 246Q196 188 444 258T1000 226V400H0','#62b8c2')+many(24,j=>line('M'+(j*137%960)+' '+(260+j*29%102)+'h42','#c2eeee',3))+many(7,j=>canopyTree(j*97,252,1+.35*Math.sin(j)))
 }}
function landscape(i,dark=false,uid='trip'){
 const color=dark?'#223d61':tint[i],sun=dark?'#fff5bc':'#f58b49'
 return `<defs><linearGradient id="${uid}" x2="0" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="${dark?'#b89499':'#ffefc6'}"/></linearGradient></defs>`+rect(0,0,1000,450,'url(#'+uid+')')+circle(661,103,63,sun)+(dark?many(35,j=>circle(j*137%987,j*47%158,1+j%3,'#fff4cb')):'')+'<g class="skyCloud" opacity=".67">'+path('M29 95q66-18 94-11q28-44 79-7q49 0 89 18M720 84q39-18 84-12q50-35 90-3l72 15','#fff8df')+'</g>'+path('M0 185L83 161L179 175L316 109L421 174L490 135L580 188L736 123L891 173L1000 99V412H0','#749d87')+path('M0 202Q120 144 284 204T660 188T1000 174V380H0','#428571')+rect(0,266,1000,184,'#adc162')+landmark(i)+path('M0 335Q180 386 391 353T1000 299V450H0','#4c884f')+path('M0 391Q242 338 524 410Q803 315 1000 388V450H0','#174f43')+many(43,j=>group(j*97%1000,394+j*37%62,.26+.18*(j%3),petals(['#ffb453','#fff0c3','#fc867a'][j%3])))+'<ellipse cx="748" cy="375" rx="116" ry="18" fill="#113e35" opacity=".35"/>'+group(748,271,3.25,'<g class="friend">'+mascot(i)+'</g>')
}
const stampKey='wei-stamps-v1'
let stamps=new Set(),savedOK=true
try{stamps=new Set(JSON.parse(localStorage.getItem(stampKey)||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<7))}catch{}
function seal(i){
 return circle(0,0,48,'#fff7da')+'<circle r="46" fill="none" stroke="#bd4d2c" stroke-width="2.6"/><circle r="41" fill="none" stroke="#bd4d2c" stroke-width="1.5" stroke-dasharray="2 2"/>'+group(0,-8,.67,mascot(i))+label(0,29,data[i][0],13,'#a43623')
}
function badges(){return data.map(([n],i)=>`<button class="stamp ${stamps.has(i)?'':'empty'}" data-dest="${i}" aria-label="${n}，${stamps.has(i)?'已集章':'尚未集章'}"><svg viewBox="-52 -52 104 104" aria-hidden="true">${seal(i)}</svg>${n}</button>`).join('')}
function updateBook(){
 $('#book').textContent='集章冊 '+stamps.size+'/7'
 $('#collection').innerHTML=badges()
 if(!$('#stampStory'))story.insertAdjacentHTML('beforeend','<button id="stampStory"></button>')
 $('#stampStory').textContent=stamps.has(active)?'已收集這一站・重看插畫 ↗':'走進這一站，收集角色章 ↗'
 $('#stampStory').onclick=()=>visit(active)
}
function panel(html){if(!modal.open)show(html);else content.innerHTML=html;modal.scrollTop=0;modal.querySelector('form button').focus({preventScroll:true})}
function book(){
 panel(`<div class="trip"><small>CHANGHUA　 /　 MY PASSPORT</small><h3>我的彰化集章冊</h3><p class="bookCopy">${stamps.size===7?'七站全到齊！把這七枚章一起印在明信片上吧。':'已收集 '+stamps.size+' / 7 枚。點一枚章，走進那一站的插畫。'}</p><div class="stamps">${badges()}</div><p class="fine">${savedOK?'這是線上走讀紀念，進度保存在這個瀏覽器。':'目前無法長期儲存，請在離開前下載明信片。'}</p><div class="tripBar"><button id="again">繼續走讀</button><button class="primary" id="make">製作明信片 ↗</button></div></div>`)
 $('#again').onclick=()=>visit(data.findIndex((_,i)=>!stamps.has(i))<0?active:data.findIndex((_,i)=>!stamps.has(i)))
 $('#make').onclick=()=>post(active)
}
function visit(i){
 select(i)
 const [n,k,q]=data[i],has=stamps.has(i)
 panel(`<div class="trip scene" style="--paper:${tint[i]}"><div class="sceneArt"><svg aria-label="${n}・${towns[i]}意象插畫" role="img" viewBox="0 0 1000 450">${landscape(i,night)}</svg></div><div class="miniTrack">${many(7,j=>'<i class="'+(i===j?'here':stamps.has(j)?'done':'')+'"></i>')}</div><small>第 0${i+1} 站　／　${n} · ${towns[i]}　／　意象插畫</small><h3>${q}</h3><div class="ticket"><small>預擬政見　·　討論稿</small><p>${esc(plans[i][1])}</p></div><div role="status" class="stampMark">${has?'已收集 '+n+' 紀念章':'線上走讀　'+stamps.size+' / 7'}</div><div class="tripBar"><button id="sealIt" class="primary">${has?'做成明信片':'蓋下這一站'}</button><button id="myBook">集章冊</button><button class="forward" id="forward">${i===6?'回第一站':'下一站'} →</button></div></div>`)
 animate($('.sceneArt'),[{opacity:.55,transform:'scale(1.035)'},{opacity:1,transform:'none'}],480)
 $('#myBook').onclick=book;$('#forward').onclick=()=>visit((i+1)%7)
 $('#sealIt').onclick=()=>{
  if(stamps.has(i)){post(i);return}
  stamps.add(i);try{localStorage.setItem(stampKey,JSON.stringify([...stamps]))}catch{savedOK=false}
  updateBook()
  $('.sceneArt').insertAdjacentHTML('beforeend','<div class="stampBurst"><svg viewBox="-52 -52 104 104">'+seal(i)+'</svg></div>')
  animate($('.stampBurst'),[{opacity:0,transform:'scale(2.5) rotate(16deg)'},{opacity:1,transform:'scale(.88) rotate(-15deg)',offset:.72},{transform:'scale(1) rotate(-12deg)'}],430)
  $('.stampMark').textContent=stamps.size===7?'七站集滿！明信片已加上全套紀念章。':n+' 已蓋章　'+stamps.size+' / 7'
  $('#sealIt').textContent='做成明信片'
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-dest]');if(b)visit(+b.dataset.dest)})
document.addEventListener('townchange',updateBook);updateBook()
$('#go').onclick=()=>visit(active);$('#book').onclick=book;$('#cardLink').onclick=()=>post(active)
let noteText='',cardNight=null,cardOrder=0
function postcard(i,message,dark){
 const chars=Array.from(message),rows=[chars.slice(0,16).join(''),chars.slice(16).join('')]
 const marks=[...stamps]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">`+rect(0,0,1080,1350,'#fffaeb')+rect(32,32,1016,1286,'#214d42',12)+rect(36,36,1008,1278,'#fffaeb',10)+label(82,119,'CHANGHUA     /     FIELD NOTES      0'+(i+1),24,'#427063','start')+label(82,232,data[i][0],88,'#183e38','start')+label(87,290,towns[i]+'　・　彰化走讀',32,'#23564a','start',400)+group(881,175,1.95,seal(i))+group(40,347,1,landscape(i,dark,'cardSky'))+label(82,895,rows[0],53,'#173e38','start',600)+label(82,970,rows[1],53,'#173e38','start',600)+line('M82 1024H998','#afbaa6',2)+(marks.length?marks.map((j,k)=>group(141+k*133,1121,1.14,seal(j))).join(''):label(82,1124,'一路走，一路聽。',38,'#477366','start'))+label(82,1249,'彰化第四選區　／　線上走讀紀念',24,'#426052','start',400)+label(995,1249,'魏平政　·　提案預覽',24,'#426052','end',400)+'</svg>'
}
function tallCard(i,message,dark){
 const bg=dark?'#19374d':tint[i],ink=dark?'#fff5ce':'#193f37',letters=Array.from(message)
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">'+rect(0,0,1080,1920,bg)+
 many(7,j=>circle(384+j*52,192,j===i?12:6,j===i?'#f47744':ink))+
 label(540,294,'CHANGHUA    /    STOP  0'+(i+1)+'    OF    07',29,ink)+
 label(540,461,data[i][0],140,ink)+label(540,539,towns[i]+'　・　彰化走讀',40,ink)+
 rect(40,626,1000,1002,'#fff9e8',26)+group(40,663,1,landscape(i,dark,'tallSky'))+
 group(911,649,1.96,seal(i))+label(540,1230,letters.slice(0,16).join(''),52)+label(540,1313,letters.slice(16).join(''),52)+
 '<path d="M54 1382H1026" stroke="#819389" stroke-width="2" stroke-dasharray="12 12"/>'+circle(40,1382,24,bg)+circle(1040,1382,24,bg)+
 (stamps.size?[...stamps].map((j,k)=>group(540+(k-(stamps.size-1)/2)*132,1503,1.17,seal(j))).join(''):label(540,1515,'七站風景　・　線上走讀紀念',36))+
 label(540,1720,'魏平政　／　彰化走讀　・　提案預覽',29,ink)+'</svg>'
}
function post(i){
 if(cardNight===null)cardNight=night
 panel(`<div class="trip"><small>POSTCARD　 /　 彰化走讀</small><h3 class="posthead">寫一張彰化明信片</h3><div class="photo"><img id="proof" style="aspect-ratio:4/5;background:#fff9eb" alt="明信片預覽"><div><label>圖片比例<select id="ratio"><option value="feed">貼文 4:5</option><option value="story">限時動態 9:16</option></select></label><label>選一站<select id="placePick">${data.map(([n],j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+n+' · '+towns[j]+'</option>').join('')}</select></label><label>風景<select id="season"><option value="day">日景</option><option value="night" ${cardNight?'selected':''}>夜景</option></select></label><label>寫一句話（最多 32 字）<input id="greeting" maxlength="32" value="${esc(noteText)}" placeholder="${greetings[i]}"></label><p class="fine">上方是所選地點的圖章，下方印上已收集的章。留言只用來製作圖片。圖片為提案預覽。</p><div class="tripBar"><button class="primary" id="saveCard" disabled>下載 PNG</button><button id="sharePNG" style="display:none">分享圖片</button><button id="backBook">集章冊</button></div><p id="result" role="status" class="fine">1080 × 1350 像素，適合直式貼文。</p></div></div></div>`)
 const img=$('#proof'),save=$('#saveCard'),result=$('#result'),input=$('#greeting')
 let imageUrl='', file
 const share=$('#sharePNG')
 share.onclick=async()=>{try{await navigator.share({files:[file]})}catch(err){if(err.name!=='AbortError')result.textContent='請改用下載或長按圖片儲存。'}}
 function draw(){
  let order=++cardOrder
  const tall=$('#ratio').value==='story',height=tall?1920:1350
  img.style.aspectRatio='1080/'+height;img.classList.toggle('vertical',tall)
  i=+$('#placePick').value;cardNight=$('#season').value==='night';noteText=input.value;input.placeholder=greetings[i]
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent((tall?tallCard:postcard)(i,noteText.trim()||greetings[i],cardNight))
  save.disabled=true;share.style.display="none"
  const temp=new Image()
  temp.onload=()=>{if(order!==cardOrder)return;try{const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=height;canvas.getContext('2d').drawImage(temp,0,0);imageUrl=canvas.toDataURL('image/png');img.src=imageUrl;canvas.toBlob(blob=>{if(order!==cardOrder||!blob)return;file=new File([blob],'彰化走讀_'+data[i][0]+'.png',{type:'image/png'});save.disabled=false;if(navigator.share&&navigator.canShare?.({files:[file]}))share.style.display='inline-flex'},'image/png');result.textContent='1080 × '+height+' 像素。手機也可以長按圖片儲存。'}catch{result.textContent='圖片轉檔失敗，請重新開啟明信片。'}}
  temp.onerror=()=>{if(order===cardOrder)result.textContent='圖片載入失敗，請重新選擇地點。'}
  temp.src=src
 }
 $('#backBook').onclick=book;$('#placePick').onchange=draw;$('#season').onchange=draw;$('#ratio').onchange=draw;input.oninput=draw
 save.onclick=()=>{let a=document.createElement('a');const url=URL.createObjectURL(file);a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);result.textContent='若手機未自動下載，可以長按預覽圖儲存。'}
 draw()
}
