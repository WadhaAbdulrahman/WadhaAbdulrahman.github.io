let audible=false
const fx={pen:new Audio('pen.wav'),page:new Audio('page.wav')}
function silence(){Object.values(fx).forEach(a=>a.pause())}
function sound(type){
if(!audible)return
silence()
const a=fx[type];a.currentTime=0;a.play().catch(()=>{})
}
function journal(){
let button=$('#sound')
function update(){
button.setAttribute('aria-pressed',audible)
button.title=t(audible?'كتم الصوت':'تشغيل صوت القلم والورق',audible?'Mute sounds':'Enable pen and page sounds')
button.setAttribute('aria-label',button.title)
button.innerHTML=icon('<path d="M3 9h4l5-4v14l-5-4H3Z"/>'+(audible?'<path d="M16 9q3 3 0 6M19 6q6 6 0 12"/>':'<path d="M16 9l6 6m0-6-6 6"/>'))
}
update()
button.onclick=()=>{audible=!audible;update();if(audible)drawName();else silence()}
drawName()
$('.brand').onclick=drawName
document.querySelectorAll('.bookmarks a').forEach(a=>a.onclick=()=>sound('page'))
}
function sketch(i){
return '<span class="sketch" aria-hidden="true" style="background-position:'+(i%2)*100+'% '+[0,54,100][Math.floor(i/2)]+'%"></span>'
}
let pageMotion
function turn(back=false){
sound('page')
if(frozen)return
pageMotion?.cancel()
pageMotion=d.animate([{transform:'perspective(1500px) rotateY('+((l?-1:1)*(back?-1:1)*(innerWidth<600?18:32))+'deg) translateY(5px)',opacity:.38},{transform:'perspective(1600px) rotateY(0)',opacity:1}],{duration:335,easing:'cubic-bezier(.2,.72,.18,1)'})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
