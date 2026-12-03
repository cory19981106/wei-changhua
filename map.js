// 以地方物產和生活場景繪製的互動示意圖。區塊不代表行政界線。
const land=[
[334,130,'#ffda8d','M253 83L361 43Q466 63 447 156L413 220L290 219L238 166Z','蜜餞'],
[166,80,'#d9c5eb','M76 112Q64 18 150 21L226 10Q266 20 253 83L238 166L157 173Z','葡萄'],
[161,207,'#b8d89b','M76 112L157 173L238 166L290 219L231 286L91 282Q39 223 76 112Z','樹苗'],
[342,284,'#ffc3ac','M290 219L413 220L451 298L409 356L286 367L231 286Z','襪子'],
[150,353,'#f6c0cd','M91 282L231 286L286 367L239 418L100 423Q26 394 91 282Z','花朵'],
[319,427,'#a9d7dc','M286 367L409 356L442 456L389 500L265 499L239 418Z','列車'],
[378,546,'#c8d9ad','M265 499L389 500L442 456Q475 486 495 565Q464 621 359 620L260 585Z','獼猴']]
const faces=(x,y)=>`<g transform="translate(${x} ${y})" stroke="none">${circle(-11,0,3.2,'#392f33')+circle(11,0,3.2,'#392f33')+circle(-17,6,3.7,'#ff988b')+circle(17,6,3.7,'#ff988b')}<path d="M-4 4Q0 10 4 4" fill="none" stroke="#392f33" stroke-width="2.4"/></g>`
const icons=[
'<path fill="#feaa55" d="M-32 4Q-40-32 0-23Q36-34 34 3Q33 36 0 33Q-29 38-32 4Z"/><path fill="#6bb27d" d="M0-22Q-1-44 26-37Q20-19 0-22Z"/><path d="M-23-5l5-6" stroke="#fff4ca" stroke-width="5"/>'+faces(0,4),
'<path fill="#739958" d="M0-18Q-35-14-34-36Q-6-42 0-18L12-39"/>'+circle(0,22,14,'#9e76bd')+circle(-16,7,15,'#a17dc9')+circle(16,7,15,'#a17dc9')+circle(-21,-12,14,'#c6a5ea')+circle(21,-12,14,'#c6a5ea')+circle(0,-5,23,'#ccade9')+faces(0,-5),
'<path fill="#64a968" d="M0-5Q-36 1-34-29Q-8-30 0-10Q2-44 34-37Q38-12 0-5Z"/><path fill="#e98a50" d="M-27 0H27L22 35H-22Z"/><rect x="-31" y="-6" width="62" height="12" rx="5" fill="#ffbc78"/>'+faces(0,15),
'<path fill="#fff8df" d="M-18-29H28V12Q26 32 4 33L-22 35Q-45 33-33 14L-18 3Z"/><rect x="-22" y="-35" width="54" height="15" rx="6" fill="#e87b55"/><path d="M-17-13H27" stroke="#5ba7a2" stroke-width="6"/>'+faces(4,1),
many(8,i=>circle(Math.cos(i*.7854)*24,Math.sin(i*.7854)*24,14,'#fff4d4'))+circle(0,0,23,'#ffbf49')+faces(0,-1),
'<path d="M-19 25l-8 11m46-11 8 11"/><rect x="-35" y="-31" width="70" height="61" rx="18" fill="#fff6de"/><path d="M-33 14H33" stroke="#ed7441" stroke-width="8"/><rect x="-25" y="-21" width="50" height="27" rx="10" fill="#94c9d9"/>'+faces(0,-10)+circle(-21,23,3,'#ffcf63')+circle(21,23,3,'#ffcf63'),
circle(-32,1,12,'#d59c71')+circle(32,1,12,'#d59c71')+'<path fill="#aa7756" d="M-34 0Q-35-29-5-31L2-40L8-31Q35-26 34 2Q35 36 0 35Q-33 36-34 0Z"/><path fill="#ffe1b4" d="M-24 6Q-31-20-10-16L0-10Q28-29 24 7Q31 27 0 27Q-31 26-24 6Z"/>'+faces(0,2)]
const mascot=i=>'<g class="mascot" stroke="#303e38" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">'+icons[i]+'</g>'
const key='wei-policy-v1'
let plans=proposals.map(r=>[...r])
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
$('#map').innerHTML=`<svg viewBox="0 0 550 665" role="group" aria-label="彰化第四選區七鄉鎮市互動示意圖"><defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.2" fill="#bec9b4"/></pattern></defs><rect width="550" height="665" fill="url(#dots)"/><path d="M5 531Q128 499 219 596T546 624" stroke="#aad9e2" fill="none" stroke-width="16"/><path d="M5 531Q128 499 219 596T546 624" stroke="white" fill="none" stroke-dasharray="22 11" stroke-width="2"/><g fill="#46695b" text-anchor="middle" font-size="17"><text x="487" y="47">北</text><path d="M487 58l-11 36 11-9 11 9Z"/><text x="105" y="602" letter-spacing="4">濁水溪</text></g>${[[475,176],[40,460],[178,484],[490,348],[66,48]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.48)">${tree(0,20,76)+tree(32,20,52)}</g>`).join('')}${land.map(([x,y,c,d,label],i)=>`<g class="region" tabindex="0" role="button" aria-label="${data[i][0]}，${label}" data-i="${i}"><path class="land" d="${d}" fill="${c}"/><g transform="translate(${x} ${y-8})">${mascot(i)}<rect class="townlabel" x="-68" y="30" width="136" height="47" rx="22"/><text x="0" y="66" text-anchor="middle" font-weight="800" font-size="36">${data[i][0]}</text></g></g>`).join('')}</svg><div class="mapnote">七鄉鎮市示意圖</div>`
let active=0,topic=0
const fields=['政見標題','預擬做法','分工與協調','怎麼追蹤']
function select(i,move=false){
 active=i
 document.querySelectorAll('.region').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 const [n,k,q,a]=data[i],[title,how,who,measure]=plans[i].map(esc)
 $('#story').innerHTML=`<div class="localTitle"><small>${n}　／　${k}・預擬政見</small><h3>${title}</h3></div><div class="localActions"><button class="primary" id="readPlan">看完整政見 ↓</button><button class="localFilm" data-related="${i}">▷ 相關影片</button><button id="nextTown">下一站 →</button></div>`
 $('#readPlan').onclick=()=>{document.querySelector('#topics button').click();let el=$('#plan'+i);el.open=true;el.scrollIntoView({block:'start'});el.querySelector('summary').focus({preventScroll:true})}
 $('#nextTown').onclick=()=>select((i+1)%7,true)
 document.dispatchEvent(new CustomEvent('townchange',{detail:i}))

}
document.querySelectorAll('.region').forEach(el=>{el.onclick=()=>select(+el.dataset.i,true);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}}})
function render(){
 $('#plans').innerHTML=plans.map((row,i)=>{if(topic&&data[i][1]!==['','交通','家庭','產業'][topic])return '';let r=row.map(esc);return `<details id="plan${i}"><summary><svg viewBox="-46 -46 92 92" aria-hidden="true">${mascot(i)}</svg><span><small>${data[i][0]}　／　${data[i][1]}</small><br>${r[0]}</span></summary><div class="copy"><b>${data[i][2]}</b><p>${data[i][3]}</p>${r.slice(1).map((v,j)=>'<b>'+fields[j+1]+'</b><p>'+v+'</p>').join('')}<button class="related" data-related="${i}">看相關影片 ▷</button>  <button data-local="${i}">查看選區地圖 ↑</button></div></details>`}).join('')
 document.querySelectorAll('[data-local]').forEach(b=>b.onclick=()=>{select(+b.dataset.local);$('#places').scrollIntoView({block:'start'})})
}
select(0);choices('#topics',['全部','交通','家庭','產業'],i=>{topic=i;render()})