projects.forEach((p,i)=>{
 p.video=['hajj','metro','tourism','heritage','labor'][i]+'.mp4'
 p.photos=[p.photos,['metro.jpg'],['tourism.jpg'],['heritage.jpg'],['l2.jpg','l3.jpg','l1.jpg']][i]
 p.poster=p.photos[0]
})
function skillsPage(){
 const cards=[
 ['Excel',t('ربطت ستة جداول محورية في لوحة التراث لتتغيّر المبيعات والأرباح مع الفلاتر.','I linked six PivotTables so heritage sales and profit respond to the same filters.'),['PivotTables','Slicers','Charts','XLOOKUP','VLOOKUP','INDEX + MATCH','IF / IFS','TRIM / CLEAN'],t('قارن مبيعات المنتجات','Compare product sales'),'openProject(3,{tab:2})'],
 ['Power BI',t('ربطت الرحلات بالوجهات والتقويم في نموذج نجمي، وحسبت مؤشرات الإنفاق السياحي.','I linked trips, destinations and dates in a star schema to calculate tourism spending.'),['Power Query',t('نمذجة البيانات','Data modeling'),t('أساسيات DAX','DAX basics'),t('تصميم اللوحات','Dashboard design')],t('تتبّع الإنفاق السياحي','Track tourism spending'),'openProject(2,{metric:1})'],
 [t('تحليل البيانات','Data analysis'),t('قارنت معدلات البطالة على مدى 28 ربعًا مع توضيح الفئة التي يمثّلها كل مؤشر.','I compared unemployment across 28 quarters and identified the population behind each rate.'),t(['تنظيف البيانات','تحليل الاتجاهات','تصوير البيانات','تفسير النتائج'],['Data cleaning','Trend analysis','Visualization','Interpretation']),t('استكشف سوق العمل','Explore the labor market'),'openProject(4)'],
 [t('مهارات شخصية','People skills'),t('قدت فريق مشروع الريّ الذكي، وتدرّبت على تشخيص المشكلات مع مستخدمي الأنظمة في المستشفى.','I led the Smart Irrigation team and worked with hospital staff to troubleshoot technical issues.'),t(['قيادة الفريق','حل المشكلات','التواصل','إدارة الوقت'],['Team leadership','Problem solving','Communication','Time management']),t('مشروع التخرّج والتدريب','Graduation project and training'),'profileCard(0)']]
 return `<section class="wrap section" id="skills"><h2>${t('مهاراتي','My skills')}</h2><div class="papers">${cards.map(([name,body,tags,link,action],i)=>`<article class="paper"><div class="skillTitle"><span>${journeyIcon([4,3,5,2][i])}</span><h3>${name}</h3><i dir="ltr">0${i+1}</i></div><p>${body}</p><div class="skillList">${tags.map(tag=>'<bdi>'+tag+'</bdi>').join('')}</div><button class="jLink" onclick="${action}">${link} ${t('←','→')}</button></article>`).join('')}</div><button class="processJump" onclick="profileCard(1)">${t('كيف أشتغل؟ خمس خطوات من مشاريعي ←','My process in five steps →')}</button></section>`
}
function certs(){return [
 ['bi.jpeg',t('تحليل البيانات باستخدام Power BI','Data Analysis with Power BI')],
 ['excel.jpeg',t('تحليل البيانات باستخدام Excel','Data Analysis with Excel')],
 ['governance.webp',t('حوكمة البيانات','Data Governance')],
 ['pki.webp',t('البنية التحتية للمفاتيح العامة وشهادات SSL','PKI and SSL Certificates')]]}
function certAndNotes(){
 return `<section class="wrap section" id="certificates"><h2>${t('شهاداتي','Certificates')}</h2><div class="papers">${certs().map(([f,title],i)=>`<button class="paper cert" onclick="certificate(${i})"><img loading="lazy" src="${f}" alt=""><strong>${title}</strong><small>${t('عرض الشهادة','View certificate')} ↗</small></button>`).join('')}</div></section>
 <section id="notes" class="wrap section"><h2>Data Notes</h2><div class="shelf"><article class="paper volume"><button onclick="reader()" aria-label="${t('افتح الدفتر','Open notebook')}"><img loading="lazy" src="note-01.jpg" alt="Power BI Data Notes"></button><div><i>Vol. 01</i><h3>Power BI Data Notes</h3><p>${t('١١ ورقة مصوّرة من رحلتي مع Power BI، من تجهيز البيانات إلى تصميم لوحة تفاعلية.','11 illustrated notes from my Power BI journey, from preparing data to designing an interactive dashboard.')}</p><div class="booknav"><button class="btn primary" onclick="reader()">${t('تصفّح الدفتر','Read notes')}</button><a class="btn" download href="Power-BI-Data-Notes.pdf">${t('تحميل','Download')} PDF ↓</a></div></div></article>
 <article class="paper soon"><i>Coming Soon</i><h3>Excel Data Notes</h3><p>${t('دفتر ملاحظاتي في Excel قريبًا.','My Excel notebook is coming soon.')}</p></article></div></section>`
}
function sheet(title,html){
 d.innerHTML=`<div class="heading"><h2 id="title">${title}</h2><button class="close" aria-label="${t('إغلاق','Close')}" onclick="d.close()">×</button></div>${html}`
 d.setAttribute('aria-labelledby','title');d.showModal();d.scrollTop=0;turn()
}
function certificate(i){
 let [url,title]=certs()[i]
 sheet(title,`<a href="${url}" target="_blank" rel="noopener"><img class="proof" src="${url}" alt="${title}"></a><a class="btn" href="${url}" download>${t('تحميل الشهادة','Download certificate')} ↓</a>`)
}
function reader(){
 const names=['Cover','Contents','Power Query vs DAX','Data Quality & Tidy Data','Data Types','Data Profiling','Data Cleaning','Star vs Snowflake','Relationships','Report vs Dashboard','Chart Selection','Dashboard Design','Interactive Features']
 sheet('Power BI Data Notes',`<div class="booknav paging"><button class="btn" id="prev">${t('السابق','Prev')}</button><select dir="ltr" aria-label="${t('الصفحة','Page')}">${names.map((x,i)=>'<option>'+(i+1)+' / 13 · '+x+'</option>').join('')}</select><button class="btn" id="next">${t('التالي','Next')}</button></div><a id="leaf" target="_blank" rel="noopener"><img alt=""></a>`)
 const sel=d.querySelector('select')
 function flip(n){
  sel.selectedIndex=n
  $('#prev').disabled=!n;$('#next').disabled=n===12
  const img=$('#leaf img')
  img.src=$('#leaf').href='note-'+String(n+1).padStart(2,'0')+'.jpg';img.alt=names[n]
  if(!frozen)img.animate([{opacity:.3,transform:'perspective(950px) rotateY(25deg)'},{opacity:1,transform:'none'}],300)
  d.scrollTop=0
 }
 sel.onchange=()=>{sound('page');flip(sel.selectedIndex)}
 $('#prev').onclick=()=>{sound('page');flip(sel.selectedIndex-1)}
 $('#next').onclick=()=>{sound('page');flip(sel.selectedIndex+1)}
 flip(0)
}
