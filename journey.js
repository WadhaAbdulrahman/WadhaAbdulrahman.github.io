function journeyIcon(i){
 return icon([
  '<path d="m2 8 10-5 10 5-10 5zM6 10v6q6 5 12 0v-6m4-2v9"/>',
  '<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0C19 11 15 7 12 2ZM9 15q0 3 3 3"/>',
  '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4m-5 0h10M8 11h2l1-3 2 6 1-3h2"/>',
  '<path d="M3 3v18h18M7 16v-4m5 4V9m5 7V5M6 8l5-5"/>',
  '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M11 9v12m4-4 3-4"/>',
  '<path d="M12 6Q7 2 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M5 10l4 1m-4 3 4 1m6-4 4-1"/>'
 ][i])
}
function profileCard(start=0){
 const trail=[
  [t('المرحلة الجامعية','University'),t('علوم الحاسب','Computer Science'),t('في جامعة شقراء تعلّمت كيف أفكّك المشكلة إلى أجزاء أصغر، وأحوّلها إلى خطوات برمجية. تخرّجت عام 2023 بمعدل <bdi>4.83 / 5</bdi>.','At Shaqra University, I learned to break problems down into steps I could implement in code. I graduated in 2023 with a GPA of 4.83/5.'),['Programming','Databases']],
  [t('مشروع التخرّج','Graduation project'),t('الريّ الذكي','Smart Irrigation'),t('قدت فريق المشروع، وشاركت في تصميم واجهات التطبيق وربطه بقاعدة البيانات وتوثيق مراحل التطوير. هنا تعلّمت كيف أربط ما يراه المستخدم على الشاشة بما يحدث في قاعدة البيانات.','I led the project team, helped design the app screens, connected the app to Firebase and documented development. I learned how the interface reflects changes in the database.'),['Android Studio','Firebase','UI Design']],
  [t('التدريب الميداني','Field training'),t('الدعم الفني في مستشفى الرويضة العام','IT support at Al Ruwaidah General Hospital'),t('استقبلت البلاغات وساعدت المستخدمين في حل مشكلات الأجهزة والبرامج. تعلّمت أن أبدأ بسؤال المستخدم عمّا حدث قبل ظهور المشكلة، ثم أختبر الأسباب المحتملة.','I handled support tickets and helped staff with hardware and software issues. I learned to ask what happened before an issue appeared, then test possible causes.'),['IT Support','Troubleshooting']],
  [t('اكتشاف المسار','Finding my focus'),t('تحليل البيانات وذكاء الأعمال','Data analytics and business intelligence'),t('وجدت في التحليل ما يجمع بين اهتمامي بالتقنية والتصميم. بدأت بتنظيم الجداول وتنظيفها في Excel، ثم تعلّمت بناء العلاقات والمقاييس وتصميم التقارير في Power BI.','Analytics brought together my interests in technology and design. I practiced cleaning tables in Excel, then learned to build relationships, measures and reports in Power BI.'),['Excel','Power Query','Power BI','DAX']],
  [t('التعلّم بالممارسة','Hands-on learning'),t('خمسة مشاريع، خمسة أسئلة','Five projects, five questions'),t('من تغيّر أعداد الحجاج إلى مقارنة مسارات المترو، تعلّمت أن أختار المؤشر حسب السؤال. وفي السياحة والتراث وسوق العمل جرّبت طرقًا مختلفة للمقارنة بين الفترات والفئات.','Hajj seasons and metro routes taught me to choose a metric that fits the question. Tourism, heritage sales and the labor market gave me different ways to compare periods and groups.'),[]],
  [t('محطتي الحالية','Today'),t('أتعلّم، أطبّق، وأشارك','Learn, apply and share'),t('أرسم ما أتعلّمه في دفتر Data Notes. أرجع لكل مفهوم وأسأل نفسي كيف أشرحه بمثال واحد ورسم بسيط. جمعت في دفتر Power BI إحدى عشرة ورقة تعليمية.','I sketch what I learn in Data Notes. I revisit each concept and ask how I could explain it with one example and a simple drawing. My Power BI notebook has 11 illustrated notes.'),['Data Notes','Power BI']]
 ]
 const process=[
  [t('أسأل','Ask'),t('أحدّد السؤال، ثم أختار المؤشرات التي أحتاجها للإجابة عنه.','I define the question and choose the measures that can answer it.'),t('هل المسار الأطول هو الأكثر محطات؟','Does the longest line have the most stops?'),t('اخترت المسار البرتقالي. بدّل بين طول المسار وعدد المحطات وقارنه بالأزرق.','Start with the Orange Line. Switch between length and stop count and compare it with the Blue Line.'),1,{line:2,metric:1}],
  [t('أجهّز','Prepare'),t('أراجع التكرار والقيم المفقودة وأوحّد تنسيق الأعداد قبل حساب الإجماليات.','I check for duplicates and missing values and standardize numbers before computing totals.'),t('كيف تعاملت مع البيانات الناقصة في موسم الحج؟','How did I handle missing Hajj data?'),t('توزيع الحجاج حسب الجنس غير متاح في 2020. قارنه بموسم 2021 لترى الفرق بين غياب البيانات والقيمة صفر.','The 2020 gender breakdown is missing. Compare it with 2021 to see why missing values should stay distinct from zero.'),0,{page:1,year:2020}],
  [t('أحلّل','Analyze'),t('أربط الجداول وأبني المقاييس وأقارن الفترات حتى أفهم اتجاه التغيّر.','I relate tables, build measures and compare periods to understand trends.'),t('كيف تغيّر الإنفاق السياحي عبر السنوات؟','How did tourism spending change over time?'),t('قارن الإنفاق السنوي بملايين الريالات، ثم اختر وجهة لترى كيف يتغيّر الاتجاه.','Compare annual spending in millions of riyals, then select a destination to see how its trend differs.'),2,{tab:0,metric:1}],
  [t('أصمّم','Design'),t('أرتّب المؤشرات وأختار الرسم والفلاتر التي تجعل المقارنة أسهل.','I arrange the measures and choose charts and filters that make comparisons easy.'),t('كيف جمعت بين التحليل والهوية التراثية؟','How did I bring heritage into a sales dashboard?'),t('قارن مبيعات المنتجات وغيّر المنطقة. افتح التقرير الأصلي لترى كيف رتّبت الرسوم حول الهوية التراثية.','Compare product sales and change the region. Open the original report to see how the heritage theme shapes the layout.'),3,{tab:2,metric:0}],
  [t('أستنتج وأشارك','Interpret and share'),t('أشرح ما تعنيه النتيجة وأذكر حدود البيانات حتى تكون المقارنة واضحة.','I explain what the result means and which comparisons the data supports.'),t('كيف اختلفت البطالة بين الفئات؟','How did unemployment vary by group?'),t('في الربع الرابع من 2025، قارن معدل بطالة السعوديين بالمعدل الإجمالي في ملف التدريب.','Compare Saudi and overall unemployment for Q4 2025 in the training data.'),4,{filters:[6,3],metric:0}]
 ]
 const signatures=[
  [3,t('الدقّة قبل الاستنتاج','Accuracy before conclusions'),t('في مشروع المترو راجعت الفرق بين عدّ المحطة مرة واحدة ضمن الشبكة وعدّها مع كل مسار يخدمها. أذكر طريقة العدّ حتى يعرف القارئ ما يمثّله الرقم.','For the metro, I distinguish unique stations from stops on each line. I explain how interchanges are counted so readers know what each number means.')],
  [4,t('تصميم يخدم المعنى','Design with a purpose'),t('في لوحة التراث وضعت مبيعات المنتجات بجانب مؤشرات الربح، حتى يستطيع القارئ أن يسأل إن كان المنتج الأكثر مبيعًا هو الأعلى ربحًا أيضًا.','In the heritage dashboard, I pair product sales with profit so readers can check whether the best seller is also the most profitable product.')],
  [2,t('نتائج يستطيع القارئ اختبارها','Findings readers can test'),t('في مشروع الحج يستطيع القارئ تغيير الموسم وفصل حجاج الداخل عن الخارج، ليرى أيّهما يفسّر التغيّر في الإجمالي.','In my Hajj project, readers can switch seasons and separate domestic and international pilgrims to see what drove the total change.')],
  [5,t('معرفة أشاركها بالرسم','Sharing knowledge through sketches'),t('في Data Notes أختصر الفكرة في ورقة مرسومة. مثلًا، أوضّح متى أستخدم Power Query لتجهيز البيانات ومتى أستخدم DAX لحساب مؤشر.','In Data Notes, I turn concepts into illustrated pages. One shows when to prepare data in Power Query and when to calculate a measure in DAX.')]
 ]
 const labels=t(['رحلتي','كيف أشتغل؟','ما يميّزني'],['Journey','My process','My approach'])
 const heads=t(['كيف بدأت رحلتي؟','من السؤال إلى الاستنتاج','ما الذي يميّز شغلي؟'],['Where my journey began','From question to insight','What sets my work apart'])
 const intros=t(['من علوم الحاسب إلى اكتشاف القصص التي تحملها البيانات.','خمس خطوات من عملي، لكل خطوة مثال تفاعلي.','تفاصيل صغيرة تغيّر طريقة قراءة الأرقام.'],['From computer science to the stories in data.','Five steps, each with an interactive example.','Small choices that change how numbers are read.'])
 const pageHead=i=>`<div class="jIntro"><small dir="ltr">✧ ${['MY JOURNEY','MY PROCESS','MY SIGNATURE'][i]} ✧</small><h3>${heads[i]}</h3><svg viewBox="0 0 180 14" aria-hidden="true"><path d="M3 10Q85 -3 176 7M32 13Q100 3 163 11"/></svg><p>${intros[i]}</p></div>`
 const body=trail.map(([tag,title,p,tools],i)=>`<article><i dir="ltr">0${i+1}</i><small>${journeyIcon(i)}${tag}</small><h4>${title}</h4><p>${p}</p>${tools.length?'<div class="tags">'+tools.map(x=>'<bdi>'+x+'</bdi>').join('')+'</div>':'<button class="jLink" data-process>'+t('اكتشف خطوات عملي ←','Explore my process →')+'</button>'}</article>`).join('')
 const steps=process.map(([title,p,q,hint,id],i)=>`<article class="jStep"><i dir="ltr">0${i+1}</i><div><h4>${title}</h4><p>${p}</p><details><summary>${t('مثال من مشاريعي','Project example')} · ${projects[id].title[l]}</summary><div><strong>${q}</strong><p>${hint}</p><button class="jGo" data-case="${i}">${t('استكشف المشروع ←','Explore project →')}</button></div></details></div></article>`).join('')
 const features=signatures.map(([i,h,p])=>`<article class="jFeature">${journeyIcon(i)}<h4>${h}</h4><p>${p}</p></article>`).join('')
 sheet(t('وضحى عبدالرحمن','Wadha Abdulrahman'),`<div id="journalBio"><div class="jTabs">${labels.map((x,i)=>'<button aria-controls="jPage'+i+'" data-j="'+i+'">'+x+'</button>').join('')}</div><div id="jPage0">${pageHead(0)}<div class="jTrail">${body}</div><blockquote>${t('كل مشروع يعلّمني شيئًا جديدًا، وكل ملاحظة أكتبها تجعلني أفهمه بشكل أعمق.','Each project teaches me something new. Writing it down helps me understand it better.')}</blockquote></div><div id="jPage1">${pageHead(1)}${steps}</div><div id="jPage2">${pageHead(2)}${features}</div></div>`)
 const heading=d.querySelector('.heading')
 heading.querySelector('h2').insertAdjacentHTML('afterbegin','<img class="jLogo" src="wadha.webp" alt="">')
 const journal=$('#journalBio')
 function choose(i){
  journal.querySelectorAll('[data-j]').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);journal.querySelector('#jPage'+j).hidden=i!==j})
  d.scrollTop=0
 }
 choose(start)
 journal.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.hasAttribute('data-j')||b.hasAttribute('data-process')){
   const i=Number(b.dataset.j??1);choose(i);sound('page')
   journal.querySelector('[data-j="'+i+'"]').focus({preventScroll:true});return
  }
  if(!b.hasAttribute('data-case'))return
  const [title,,question,hint,id,initial]=process[Number(b.dataset.case)]
  const offset=d.scrollTop
  const previous=[...d.childNodes]
  openProject(id,initial)
  const bar=d.querySelector('.heading')
  bar.insertAdjacentHTML('beforeend','<button class="jBack">'+t('→ العودة إلى طريقة عملي','← Back to my process')+'</button>')
  bar.insertAdjacentHTML('afterend','<div class="jPrompt"><strong>'+title+' · '+question+'</strong><p>'+hint+'</p></div>')
  const back=bar.querySelector('.jBack')
  back.onclick=()=>{
   const v=d.querySelector('video');if(v)v.pause()
   d.replaceChildren(...previous);d.scrollTop=offset;b.focus({preventScroll:true});turn(true)
  }
  d.scrollTop=0;back.focus({preventScroll:true})
 }
}
