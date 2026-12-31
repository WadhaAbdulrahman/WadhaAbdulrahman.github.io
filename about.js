let expandedBio=false
function bioPage(){
 return `<section id="about" aria-labelledby="bio-title"><div class="wrap section notebook">
 <div class="storyhead">
 <small dir="ltr">MY STORY　✧</small>
 <h2 id="bio-title"><span>${t('أهلًا، أنا وضحى.','Hi, I’m Wadha.')}</span></h2>
 <div dir="ltr">Data Analytics · Business Intelligence</div>
 </div>
 <article class="paper">
 <div class="pencil-label" dir="ltr">✎　A little about me…</div>
 <h3>${t('من أنا؟','Who am I?')}</h3>
 <p>${t('أنا وضحى عبدالرحمن، خريجة علوم الحاسب من جامعة شقراء بمعدل <bdi>4.83</bdi> من 5، مهتمة بتحليل البيانات وذكاء الأعمال، وأسعى إلى توظيف خلفيتي التقنية ومهاراتي التحليلية لتحويل البيانات إلى رؤى تدعم اتخاذ القرار.','I’m Wadha Abdulrahman, a Computer Science graduate from Shaqra University with a GPA of 4.83 out of 5. I’m interested in data analytics and business intelligence, and I aim to use my technical background and analytical skills to turn data into insights that guide decisions.')}</p>
 <p>${t('أطوّر مهاراتي من خلال مشاريع تطبيقية باستخدام <bdi>Excel</bdi> و<bdi>Power BI</bdi>، تشمل تجهيز البيانات وتنظيفها ونمذجتها، وتصميم لوحات معلومات تفاعلية تُبرز المؤشرات والأنماط بأسلوب بصري واضح.','I build my skills through hands-on projects in Excel and Power BI. I prepare, clean and model data, then design interactive dashboards that make key metrics and patterns easy to see.')}</p>
 <div id="bio-extra" ${expandedBio?'':'hidden'}><p>${t('وإيمانًا مني بأن مشاركة المعرفة جزء من رحلة التعلّم، أوثّق ما أتعلمه من خلال سلسلة <bdi>Data Notes</bdi>، التي تجمع بين التحليل والتبسيط والإبداع البصري.','I believe sharing knowledge is part of learning. In my Data Notes series, I document what I learn through clear explanations and creative visuals that make analytical concepts easier to understand.')}</p></div>
 <blockquote>${t('التميّز لا يكمن في إتقان الأدوات فحسب، بل في القدرة على توظيفها لفهم الواقع وصناعة القيمة.','Mastering the tools is only part of the work. What matters is how we use them to understand the world and create value.')}</blockquote>
 <button id="bio-toggle" aria-expanded="${expandedBio}" aria-controls="bio-extra">${bioLabel()}</button>
 </article>
 <dl class="kpi">
 <div><dt>${t('المعدل الأكاديمي','Academic GPA')}</dt><dd dir="ltr"><span class="grade">4.83</span><small> / 5</small></dd></div>
 <div><dt>${t('علوم الحاسب','Computer Science')}</dt><dd dir="ltr">CS</dd></div>
 <div><dt>${t('تعلّم مستمر','Lifelong learning')}</dt><dd dir="ltr"><svg class="infinity" role="img" aria-label="∞" viewBox="0 0 78 40"><path pathLength="1" d="M39 20C28 4 23 4 17 4A16 16 0 0 0 17 36C25 36 31 30 39 20S53 4 61 4A16 16 0 0 1 61 36C53 36 47 30 39 20Z"/></svg></dd></div>
 </dl>
 <button class="openProfile" onclick="profileCard()"><img src="wadha.webp" alt=""><span>${t('اعرف أكثر عنّي ←','More about me →')}</span></button>
 <div class="cvbar"><details class="cvbox"><summary class="btn primary"><span class="showcv">${t('عرض السيرة الذاتية','View CV')}</span><span class="hidecv">${t('إخفاء السيرة الذاتية','Hide CV')}</span></summary><img alt="Wadha Abdulrahman CV" src="cv-preview.png"><a href="Wadha_Abdulrahman_CV.pdf?v=9" target="_blank" rel="noopener">${t('فتح ملف PDF في صفحة جديدة','Open PDF in a new tab')}</a></details><a class="btn" download="Wadha_Abdulrahman_CV.pdf" href="Wadha_Abdulrahman_CV.pdf?v=9">${t('تحميل السيرة الذاتية','Download CV')} (PDF)</a></div>
 </div></section>`
}
function bioLabel(){return expandedBio?t('عرض أقل','Show less'):t('اقرأ المزيد','Read more')}
function wireBio(){
 startBioMotion()
 const btn=$('#bio-toggle')
 btn.onclick=()=>{
 expandedBio=!expandedBio
 $('#bio-extra').hidden=!expandedBio
 btn.setAttribute('aria-expanded',String(expandedBio))
 btn.textContent=bioLabel()
 if(expandedBio&&!frozen)$('#bio-extra').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],260)
 if(btn.getBoundingClientRect().bottom>innerHeight||btn.getBoundingClientRect().top<95)btn.scrollIntoView({block:'center',behavior:frozen?'instant':'smooth'})
 window.onscroll()
 }
}
let stopBioMotion=()=>{}
function startBioMotion(){
 stopBioMotion()
 if(frozen)return
 const section=$('#about'),title=$('#bio-title'),line=title.querySelector('span'),grade=$('.grade')
 const paper=$('.paper'),stats=$('.kpi')
 title.insertAdjacentHTML('beforeend',penArt.replaceAll('lacquer','bioLacquer').replaceAll('metal','bioMetal'))
 const nib=title.querySelector('.nib')
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const target=entry.target
   observer.unobserve(target)
   if(target===title){
    const trace=traceLine(line)
    if(!d.open&&!document.hidden)sound('pen')
    const start=performance.now()
    function write(now){
     const p=Math.min(1,Math.max(0,(now-start)/1260))
     if(p===1){nib.style.opacity=0;line.style.clipPath='';title.classList.add('signed');return}
     const [x,y]=trace(p)
     line.style.clipPath=l?'inset(-12% '+(1-p)*100+'% -12% -10%)':'inset(-12% -10% -12% '+(1-p)*100+'%)'
     nib.style.opacity=Math.min(1,p*16,(1-p)*10)
     nib.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-99.1%) rotate('+((l?-1:1)*(29+3*Math.sin(p*37)))+'deg)'
     writing=requestAnimationFrame(write)
    }
    writing=requestAnimationFrame(write)
   }else if(target===paper){
    paper.classList.add('placed')
   }else{
    stats.classList.add('traced')
    const start=performance.now()
    function count(now){
     const p=Math.max(0,Math.min(1,(now-start)/1350))
     grade.textContent=(4.83*(1-(1-p)**3)).toFixed(2)
     if(p<1)counting=requestAnimationFrame(count)
    }
    counting=requestAnimationFrame(count)
   }
  }
 },{rootMargin:'0px'})
 let writing,counting
 section.classList.add('bio-motion')
 for(const el of [title,paper,stats])observer.observe(el)
 stopBioMotion=()=>{
  observer.disconnect()
  cancelAnimationFrame(writing);cancelAnimationFrame(counting)
  nib.remove()
  line.style.clipPath=''
  grade.textContent='4.83'
  section.classList.remove('bio-motion')
 }
}
