
const $=s=>document.querySelector(s),d=$('dialog'),linkedin='https://www.linkedin.com/in/wadha-abdulrahman-236783277/'
let l=+(localStorage.lang==='en'),dark=localStorage.theme==='dark',filter=0
const t=(a,b)=>l?b:a
function icon(p){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>'}
const moon=icon('<path d="M21 13A9 9 0 0 1 11 3a7.5 7.5 0 0 0 10 10Z"/>'),sun=icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1"/>'),grid=icon([3,14].flatMap(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="1.5"/>')).join('')),mail=icon('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>')
function theme(){document.body.classList.toggle('dark',dark);$('#theme').innerHTML=dark?sun:moon;$('#theme').setAttribute('aria-pressed',dark)}
function render(){
document.documentElement.lang=l?'en':'ar';document.documentElement.dir=l?'ltr':'rtl'
let links=[t('الرئيسية','Home'),t('مشاريعي','Projects'),t('عنّي','About'),t('تواصل معي','Contact')],ids=['home','projects','about','contact','skills','notes'];links.push(t('المهارات','Skills'),t('ملاحظاتي','Data Notes'));ids.push('certificates');links.push(t('الشهادات','Certificates'))
$('#app').innerHTML=`
<div id="home"></div><header><div id="progress"></div><div class="wrap bar"><a href="#home" class="brand"><span class="emblem"><img src="wadha.webp" alt=""></span><span>${t('وضحى عبدالرحمن','Wadha Abdulrahman')}<small dir="ltr">Data Analyst</small></span></a>
<nav>${[2,4,1,6,5,3].map(i=>'<a href="#'+ids[i]+'">'+links[i]+'</a>').join('')}</nav>
<div class="controls"><button id="lang">${l?'عربي':'EN'} ${icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>')}</button><button id="sound"></button><button id="theme" aria-label="${t('الوضع الليلي','Dark mode')}"></button><button id="menu" aria-label="${t('القائمة','Menu')}" aria-expanded="false">${icon('<path d="M3 6h18M3 12h18M3 18h18"/>')}</button></div></div></header>
<main><section class="hero"><div class="curves" aria-hidden="true">${waves()}</div><div class="wrap intro"><div class="copy"><div class="script" dir="ltr">✧ Welcome to My Data Journey ✧</div>
<h1 class="lines">${(l?['Learn with Curiosity.','Analyze with Purpose.','Innovate with Passion.']:['أتعلّم بفضول،','أحلّل بوعي،','وأبتكر بشغف.']).map(line=>'<span>'+line+'</span>').join(' ')}</h1>
<p class="translation" dir="${l?'rtl':'ltr'}">${t('Learn with Curiosity. Analyze with Purpose.<br>Innovate with Passion.','أتعلّم بفضول، أحلّل بوعي، وأبتكر بشغف.')}</p>
<p class="journey">${t('رحلتي في عالم البيانات، حيث تتحول المعرفة إلى تطبيق، والأرقام إلى رؤى.','My journey through data, where learning becomes practice and numbers reveal insights.')}</p>
<div class="actions"><a class="btn primary" href="#projects">${t('استكشف أعمالي','Explore my work')}</a><a class="btn" href="#about">${t('تعرّف عليّ','About me')}</a></div><a class="work-status" href="#contact">${t('متاحة للعمل','Open to work')}</a></div>
<div class="sky"><div class="drawing">${sketch(0)}<i aria-hidden="true">✦</i></div><div class="motto" dir="ltr">LEARN • ANALYZE • INNOVATE</div></div></div>
<div class="bookmarks">${[2,1,5].map((n,j)=>'<a href="#'+ids[n]+'" aria-label="'+links[n]+'">'+icon(['<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/>','<path d="M2 20V4h8l3 3h9v13Z"/>','<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>'][j])+'</a>').join('')}</div><div class="ticker" dir="ltr"><div class="rail"><div class="belt"></div></div><button id="moving"></button></div></section>
${bioPage()}
${skillsPage()}
<section id="projects" class="wrap section"><div class="heading"><h2>${t('من دفتر مشاريعي','From my project journal')}</h2><div class="filters">${[t('الكل','All'),'Power BI','Excel'].map((v,i)=>'<button data-i="'+i+'">'+v+'</button>').join('')}</div></div><div id="cards"></div></section>
${certAndNotes()}</main>
<footer class="wrap section" id="contact"><div class="signature"><span class="emblem"><img src="wadha.webp" alt=""></span><div><h2>${links[3]}</h2><p>${t('أرحّب بفرص العمل في مجال تحليل البيانات بالرياض.','Open to data analyst roles in Riyadh.')}</p></div></div><div class="reach"><a class="btn primary" href="${linkedin}" target="_blank" rel="noopener"><b>in</b> LinkedIn</a><button class="btn" id="copyLink">${t('نسخ الرابط','Copy link')}</button><a class="btn" href="https://github.com/WadhaAbdulrahman" target="_blank" rel="noopener">GitHub ↗</a><a class="btn" href="mailto:wadhaabdulrahmman@gmail.com">${mail} ${t("البريد الإلكتروني","Email")}</a></div></footer>
<div class="foot wrap"><span dir="ltr">© ${new Date().getFullYear()} Wadha Abdulrahman</span>${[2,4,1,6,5,3].map(i=>'<a href="#'+ids[i]+'">'+links[i]+'</a>').join('')}</div>
<a id="back" href="#home" aria-label="${t('العودة للأعلى','Back to top')}">${icon('<path d="m5 15 7-7 7 7"/>')}</a>`
theme();setupMotion();journal();cards();wireBio()




$('#theme').onclick=()=>{dark=!dark;localStorage.theme=dark?'dark':'light';theme()}
$('#lang').onclick=()=>{l=1-l;localStorage.lang=l?'en':'ar';render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('show'))
$('nav').onclick=()=>{$('nav').classList.remove('show');$('#menu').setAttribute('aria-expanded',false)}
}
function cards(){
document.querySelectorAll('.filters button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===filter);b.onclick=()=>{filter=i;cards()}})
$('#cards').innerHTML=projects.map((p,i)=>filter&&!p.tools.includes(['','Power BI','Excel'][filter])?'':`<button class="card" onclick="explore(${i})">${sketch(i+1)}<span class="info"><span class="tools">${p.tools.join(' · ')}</span><strong>${p.title[l]}</strong><span>${p.desc[l]}</span>${metrics(i)}<b>${t('عرض المشروع','View project')}</b></span></button>`).join('')
reveal('#cards .card')
}
function openProject(i,initial={}){

let p=projects[i]
d.innerHTML=`<div class="heading"><h2 id="title">${p.title[l]}</h2><button class="close" aria-label="${t('إغلاق','Close')}" onclick="d.close()">×</button></div>${sourceNote(i)}<section id="${p.series?'season':'lab'}"></section><details class="archive"><summary>${t('شاهد التقرير الأصلي والفيديو','Original report and video')}</summary><video controls loop muted playsinline  preload="none" poster="${p.poster}" ${mediaSegments[p.video]?'':'src="'+p.video+'"'} aria-label="${p.title[l]}"></video>

${p.photos?`<div class="tabs" ${p.photos.length===1?"hidden":""}>${(i===4?[t('نظرة عامة','Overview'),t('الجغرافيا','Geography'),t('القطاعات','Sectors')]:[t('نظرة عامة','Overview'),t('الخصائص','Demographics'),t('وسائل القدوم','Arrivals')]).map((v,k)=>'<button onclick="slide('+k+')">'+v+'</button>').join('')}</div><a id="full" target="_blank" rel="noopener"><img alt="${p.title[l]}"><span>${t('فتح الصورة بالحجم الكامل','Open full-size image')}</span></a>`:''}

${p.pdf?'<a class="btn primary" target="_blank" rel="noopener" href="'+p.pdf+'">'+t('قراءة دراسة المشروع (PDF)','Read case study (Arabic PDF)')+'</a>':''}
</details>${caseNotes(i)}${p.embed?'<iframe title="'+p.title[l]+'" src="'+p.embed+'" allowfullscreen></iframe>':''}`
d.setAttribute('aria-labelledby','title')
if(p.series) mountSeasons(initial);else mountExplorer(i,initial)
if(mediaSegments[p.video]) attachFilm(d.querySelector(".archive"),p.video)
if(p.photos){window.slide=k=>{if(d.open){sound('page');if(!frozen)$('#full img').animate([{transform:'perspective(900px) rotateY(35deg)',opacity:.1},{transform:'none',opacity:1}],350)}$('#full img').src=$('#full').href=p.photos[k];document.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',k===j))};slide(initial.page??0)}
if(!d.open)d.showModal();d.scrollTop=0;turn()
}
d.onclose=()=>{silence();d.innerHTML=''}
d.onclick=e=>{if(e.target===d&&e.clientX!==0){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}

const show=openProject
function explore(i){
show(i)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let frozen=localStorage.freeze==='yes'||reduce.matches,watch,cycle,step=0
function waves(){
return '<svg viewBox="0 0 1200 320" preserveAspectRatio="none">'+Array.from({length:12},(_,i)=>'<path d="M-20 '+(95+i*12)+' C265 '+(380-i*15)+' 405 '+(15+i*13)+' 700 '+(160+i*7)+' S1060 '+(48+i*5)+' 1250 '+(120+i*9)+'"/>').join('')+'</svg>'
}
function metrics(i){
const rows=[
[[10,'مواسم','seasons'],[3,'صفحات','pages']],
[[6,'مسارات','lines'],[85,'محطة','stations']],
[[7,'سنوات','years'],['2019–2025','فترة الدراسة','study period']],
[[6,'جداول محورية','PivotTables'],['Excel','أداة التحليل','analysis tool']],
[[28,'ربعًا','quarters'],[7,'سنوات','years']]
]
return '<span class="stats">'+rows[i].map(([v,a,b])=>'<span><em dir="ltr">'+v+'</em>'+t(a,b)+'</span>').join('')+'</span>'
}
function reveal(selector){
document.querySelectorAll(selector).forEach(el=>{if(!frozen){el.classList.add('waiting');watch.observe(el)}})
}
function setupMotion(){
clearInterval(cycle);watch?.disconnect()
watch=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
if(!isIntersecting)return
watch.unobserve(target);target.classList.remove('waiting')
target.querySelectorAll('em').forEach(e=>{
let n=Number(e.textContent);if(!n||frozen)return
let start=performance.now()
function tick(now){let a=Math.min(1,Math.max(0,(now-start)/820));e.textContent=Math.round(n*(1-(1-a)**3));if(a<1)requestAnimationFrame(tick)}
requestAnimationFrame(tick)
})
}),{threshold:0.04})
const skills=['Power BI','Excel','Power Query','DAX','PivotTables','Data Visualization','Slicers','Data Cleaning','Data Modeling']
let list=skills.map((x,i)=>'<a href="#skills">'+(i%2?grid:icon('<path d="M4 19V9m8 10V4m8 15v-7"/>'))+x+'</a>').join('')
$('.belt').innerHTML='<div>'+list+'</div><div aria-hidden="true">'+list.replaceAll('<a ','<a tabindex="-1" ')+'</div>'
const m=$('#moving')
function sync(){
document.body.classList.toggle('still',frozen)
m.innerHTML=icon(frozen?'<path d="m7 4 12 8-12 8z"/>':'<path d="M8 5v14m8-14v14"/>')
m.title=frozen?t('تشغيل الحركة','Play animations'):t('إيقاف الحركة','Pause animations')
m.setAttribute('aria-label',m.title)
if(frozen){stopBioMotion();watch.disconnect();document.querySelectorAll('.waiting').forEach(x=>x.classList.remove('waiting'))}
}
sync();m.onclick=()=>{frozen=!frozen;localStorage.freeze=frozen?'yes':'no';sync()}
reveal('#skills,#notes,footer')
const c=$('#copyLink')
c.onclick=async()=>{try{await navigator.clipboard.writeText(linkedin);c.textContent=t('تم النسخ','Copied');setTimeout(()=>c.textContent=t('نسخ الرابط','Copy link'),1900)}catch{prompt(t('انسخي رابط لينكدإن','Copy LinkedIn URL'),linkedin)}}
const nav=[...document.querySelectorAll('nav a')]
window.onscroll=()=>{
const max=document.documentElement.scrollHeight-innerHeight
$('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(max||1)))+')'
$('#back').classList.toggle('up',scrollY>340)
let current=nav.slice().sort((a,b)=>$(a.hash).offsetTop-$(b.hash).offsetTop).filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).pop()
if(scrollY>=max-3)current=nav.at(-1)
nav.forEach(a=>a.classList.toggle('active',current===a))
}
window.onresize=window.onscroll;requestAnimationFrame(window.onscroll)
document.onclick=e=>{if(!e.target.closest('#menu')){$('nav').classList.remove('show');$('#menu').setAttribute('aria-expanded','false')}}
}
render()

const mediaSegments={'hajj.mp4':['hajj-aa','hajj-ab','hajj-ac'],'tourism.mp4':['tourism-aa','tourism-ab']}
async function assembleFilm(name,signal){
 const parts=await Promise.all(mediaSegments[name].map(async part=>{
  const response=await fetch('media/'+part,{signal})
  if(!response.ok)throw Error(part)
  return response.arrayBuffer()
 }))
 return new Blob(parts,{type:'video/mp4'})
}
function attachFilm(panel,name){
 const video=panel.querySelector('video')
 const status=document.createElement('small')
 status.setAttribute('role','status')
 video.after(status)
 const controller=new AbortController()
 let url,loading=false
 const observer=new MutationObserver(()=>{
  if(panel.isConnected)return
  observer.disconnect()
  controller.abort()
  video.pause()
  if(url)URL.revokeObjectURL(url)
 })
 observer.observe(panel.parentNode,{childList:true})
 panel.ontoggle=async()=>{
  if(!panel.open){video.pause();return}
  if(loading)return
  if(!url){
   loading=true
   status.textContent=t('جارٍ تحميل الفيديو…','Loading video…')
   try{
    const film=await assembleFilm(name,controller.signal)
    if(!panel.isConnected)return
    url=URL.createObjectURL(film)
    video.src=url
    status.textContent=''
   }catch{
    status.textContent=t('تعذّر التحميل. أغلقي القسم وافتحيه للمحاولة مجددًا.','Unable to load video. Close and reopen this section to retry.')
    return
   }finally{loading=false}
  }
  if(panel.open&&!frozen)video.play().catch(()=>{})
 }
}
