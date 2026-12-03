;(()=>{
 let model=window.seriesData
 const items=model.items,types=['本人獨白','政見解說','街訪現場','地方走訪','認識平政']
 let filter='',town=-1,more=false
 const safe=s=>{try{const u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return ''}}
 const yt=s=>{try{const u=new URL(s),host=u.hostname.replace(/^(www|m)\./,'');const id=host==='youtu.be'?u.pathname.split('/')[1]:host==='youtube.com'?(u.searchParams.get('v')||u.pathname.split('/')[2]):'';return /^[\w-]{11}$/.test(id)?id:''}catch{return ''}}
 const photo=()=>model.portrait==='wei.png'||/^data:image\/(jpeg|png|webp);base64,/.test(model.portrait)?model.portrait:safe(model.portrait)||'wei.png'
 function jump(el){el.scrollIntoView({block:'start'})}
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{$('#topics').children[+b.dataset.topic].click();jump($('#policy'))})
 $('.leadLinks a').onclick=()=>$('#topics').firstChild.click()
 $('nav a[href="#policy"]').onclick=()=>$('#topics').firstChild.click()
 function goPlan(i){$('#topics').firstChild.click();const p=$('#plan'+i);p.open=true;jump(p)}
 function thumb(i,uid){
  const e=items[i],id=yt(e.url),src=safe(e.cover)||(id?'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg':e.town<0?photo():'')
  return '<span class="thumb">'+(src?'<img class="portraitStill" loading="lazy" alt="" src="'+esc(src)+'">':'<svg aria-hidden="true" viewBox="0 0 1000 450" preserveAspectRatio="xMidYMid slice">'+landscape(e.town,false,uid+i)+'</svg>')+'<em>'+(safe(e.url)?'▶ 觀看影片':'籌備中')+'</em></span>'
 }
 function buttonFor(i){return '<button class="episode" data-view="'+i+'">'+thumb(i,'episode')+'<small>'+esc(items[i].genre)+(items[i].town>=0?'　／　'+data[items[i].town][0]:'')+'</small><b>'+esc(items[i].title)+'</b></button>'}
 function list(){
  const ids=items.map((e,i)=>i).filter(i=>(!filter||items[i].genre===filter)&&(town<0||items[i].town===town)).sort((a,b)=>Number(!!safe(items[b].url))-Number(!!safe(items[a].url)))
  $('#episodes').innerHTML=(more?ids:ids.slice(0,6)).map(buttonFor).join('')||'<p>這個分類還沒有影片。</p>'
  $('#moreFilms').hidden=ids.length<=6;$('#moreFilms').textContent=more?'收合影片 ↑':'查看其餘 '+(ids.length-6)+' 集 ↓'
  $('#genres').innerHTML=['',...types].map(g=>'<button data-genre="'+g+'" aria-pressed="'+(filter===g&&town<0)+'">'+(g||'全部')+'</button>').join('')+(town<0?'':'<button aria-pressed="true" data-genre="">'+data[town][0]+'　×</button>')
 }
 function refresh(){
  $('.portrait').classList.toggle('originalFace',photo()==='wei.png');$('#headshot').src=photo();$('#headshot').hidden=false;$('.portrait').classList.add('hasPhoto')
  const ready=items.map((e,i)=>i).filter(i=>safe(items[i].url)),i=ready.at(-1)??0,e=items[i]
  $('#seriesNote').textContent=ready.length?'已有 '+ready.length+' 支影片可觀看。選擇下方分類找影片。':'影片籌備中。可先查看各集主題與相關政見。'
  $('#feature').innerHTML='<button class="thumb" aria-label="開啟主打影片" data-view="'+i+'">'+thumb(i,'hero')+'</button><div class="blurb"><small>'+(ready.length?'影片精選':'首支企劃')+'　／　'+esc(e.genre)+'</small><h3>'+esc(e.title)+'</h3><p>'+esc(e.intro)+'</p><button class="primary" data-view="'+i+'">'+(ready.length?'▶ 播放影片':'查看首集企劃 →')+'</button></div>'
  $('#series h2').textContent=ready.length?'魏平政・系列影片':'從魏平政的第一支獨白開始';list()
 }
 function resetSeries(){filter='';town=-1;more=false;list()}
 document.querySelectorAll('a[href="#series"]').forEach(a=>a.onclick=resetSeries)
 $('#moreFilms').onclick=()=>{more=!more;list();if(!more)jump($('#genres'))}
 function view(i){
  const e=items[i],url=safe(e.url),id=yt(url)
  let player=''
  if(id)player='<iframe title="YouTube 影片播放器" src="https://www.youtube-nocookie.com/embed/'+id+'" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>'
  else if(url&&/\.(mp4|webm|mov)(\?|#|$)/i.test(url))player='<video controls playsinline preload="metadata" src="'+esc(url)+'"></video>'
  show('<div class="viewer"><small>'+esc(e.genre)+'　／　'+(url?'系列影片':'籌備中')+'</small><h3>'+esc(e.title)+'</h3>'+player+'<p>'+esc(e.intro||(!url?'本集尚未上片。':''))+'</p>'+(url?'<a class="primary" target="_blank" rel="noopener" href="'+esc(url)+'">'+(player?'在原平台開啟 ↗':'前往觀看影片 ↗')+'</a>':'')+(e.town>=0?'<h4>'+esc(plans[e.town][0])+'</h4><p>'+esc(plans[e.town][1])+'</p><button class="mediaBtn" data-plan="'+e.town+'">看完整預擬政見 →</button>':'')+'</div>')
 }
 modal.addEventListener('close',()=>{if(!modal.open&&$('.viewer'))content.replaceChildren()})
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;const d=b.dataset
  if('view'in d){if(modal.open)modal.close();view(+d.view)}
  if('genre'in d){filter=d.genre;town=-1;more=false;list()}
  if('plan'in d){modal.close();goPlan(+d.plan)}
  if('related'in d&&b.classList.contains('localFilm')){
   const j=+d.related,ids=items.map((e,k)=>k).filter(k=>items[k].town===j)
   show('<div class="localVideos"><small>'+data[j][0]+'　／　相關影片</small><h3>'+esc(plans[j][0])+'</h3><p>'+esc(plans[j][1])+'</p><div class="localGrid">'+(ids.map(buttonFor).join('')||'這一站的影片還在規劃中。')+'</div><button class="mediaBtn" data-plan="'+j+'">看完整政見 ↓</button></div>')
   return
  }
  if('related'in d){town=+d.related;filter='';more=true;list();jump($('#genres'))}
 })
 refresh()
})()