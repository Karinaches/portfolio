const $=s=>document.querySelector(s),v=Number(new URLSearchParams(location.search).get('v'))||1,
names=['Берег','Красная линия','Высота','В такт','Геометрия света'],genre=['Портрет','Автомобили','Путешествия','Танец','Архитектура'],each=f=>names.map(f).join(''),dlg=$('dialog')
let n=0
document.body.className=['','cin','ed','arc'][v]
$('.variants').children[v-1].className='on'
const intro='<div class="intro"><div class="small">Видеооператор &nbsp; / &nbsp; Омск</div><h1>Карина <br><i>Чеснокова</i></h1><button class="play" onclick="reel()">Смотреть шоурил <span>Демо · 00:12</span></button></div>'
$('main').innerHTML=(v===1?'<div class="hero"><img class="bg" src="0.jpg" alt=""><div class="shade"></div>'+intro+'<div class="foot"><div class="arrows"><button aria-label="Назад" onclick="select(n-1)">←</button><button aria-label="Вперёд" onclick="select(n+1)">→</button><span class="meta"></span></div><div class="strip">'+each((t,i)=>'<button onclick="select('+i+')"><img src="'+i+'.jpg" alt="'+t+'"></button>')+'</div></div></div>':intro)+
'<section id="work"><div class="row"><h2>'+(v===3?'Архив кадров':'Избранное')+'</h2><span class="meta">05 проектов · Демо</span></div>'+
(v===3?'<div class="archive"><div class="index">'+each((t,i)=>'<button class="row" onclick="select('+i+')" onmouseenter="select('+i+')">0'+(i+1)+' / '+t+'<span>↗</span></button>')+'</div><button class="screen" onclick="openFrame(n)"><img src="0.jpg" alt="Открыть кадр"><span></span></button></div>':'<div class="grid">'+each((t,i)=>'<button class="card" onclick="openFrame('+i+')"><img src="'+i+'.jpg" alt=""><span class="row">'+t+' ↗<span class="meta">'+genre[i]+'</span></span></button>')+'</div>')+'</section>'
function select(i){n=(i+5)%5;if(v===2)return
$(v===1?'.bg':'.screen img').src=n+'.jpg'
$(v===1?'.arrows span':'.screen span').textContent='0'+(n+1)+' / '+names[n]
document.querySelectorAll('.strip button,.index button').forEach((el,k)=>el.classList.toggle('sel',k===n))}
select(0)
function openFrame(i){select(i);$('#title').textContent=names[n]+' · '+genre[n];$('#media').innerHTML='<img src="'+n+'.jpg" alt="'+names[n]+'">';dlg.lastElementChild.style.display='flex';dlg.showModal()}
function reel(){$('#title').textContent='Демо-шоурил · Раскадровка';$('#media').innerHTML='<video autoplay playsinline controls src="reel.mp4"></video>';dlg.lastElementChild.style.display='none';dlg.showModal()}
dlg.onclose=()=>$('#media').replaceChildren()
document.onkeydown=e=>{if($('video')||(!dlg.open&&v===2))return;let d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d)(dlg.open?openFrame:select)(n+d)}
