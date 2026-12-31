function caseNotes(i){
 const entries=[
 [t('كيف تغيّر عدد الحجاج عبر عشرة مواسم، وما دور حجاج الداخل والخارج في هذا التغيّر؟','How did domestic and international pilgrims contribute to changes across ten Hajj seasons?'),
 t('وحّدت تنسيق الأعداد في Excel، واستبعدت تكرار الإجماليات. وفي Power BI فصلت اتجاه الأعداد عن خصائص الحجاج ووسائل قدومهم.','I standardized counts in Excel and avoided double-counting totals. In Power BI, I separated trends, demographics and arrival modes.'),
 t('ارتفع عدد الحجاج في 2026 مقارنةً بعام 2025. زاد عدد حجاج الخارج بمقدار 40,079 حاجًا، وانخفض عدد حجاج الداخل بمقدار 6,008 حجاج.','In 2026, international pilgrims increased by 40,079 while domestic pilgrims fell by 6,008 compared with 2025.'),
 t('قارن حجاج الداخل والخارج بين موسمي 2025 و2026.','Compare domestic and international pilgrims in 2025 and 2026.'),['Excel','Power BI'],t(['تنظيف البيانات','تحليل الاتجاهات','مقارنة المواسم'],['Data cleaning','Trend analysis','Seasonal comparisons'])],
 [t('هل المسار الأطول هو الأكثر محطات؟ وكيف نحسب محطات التحويل عند مقارنة المسارات؟','Does the longest line have the most stops? How should interchanges count across lines?'),
 t('ربطت كل محطة بالمسارات التي تخدمها، ورتّبت المحطات داخل كل مسار. عرضت طول المسار وعدد محطاته معًا لتسهيل المقارنة.','I linked stations to their lines, ordered stops along each route and displayed line lengths alongside stop counts.'),
 t('يضم المسار الأزرق أكبر عدد من المحطات المدرجة، 25 محطة بطول 38 كم. أما المسار البرتقالي فهو الأطول، ويضم 22 محطة.','The Blue Line has the most listed stops, with 25 along 38 km. The Orange Line covers more distance with 22 stops.'),
 t('بدّل بين طول المسار وعدد المحطات.','Switch between line length and stop count.'),['Power BI','Slicers'],t(['نمذجة العلاقات','التحليل المكاني','تتبّع المؤشرات'],['Relationship modeling','Spatial analysis','KPI tracking'])],
 [t('كيف أقارن أعداد السياح والإنفاق وليالي الإقامة عبر السنوات مع اختلاف وحدات القياس؟','How can visitor counts, spending and overnight stays be compared across years when the units differ?'),
 t('وحّدت المسميات في Power Query وربطت جداول الرحلات والتقويم والوجهات بنموذج نجمي. استخدمت DAX لحساب المؤشرات ووضّحت وحدة كل قيمة.','I standardized labels in Power Query, connected trips, dates and destinations in a star schema, and used DAX to calculate each measure with explicit units.'),
 t('ارتفع الإنفاق من نحو 275.7 إلى 298.1 مليار ريال بين 2024 و2025. ونما عدد السياح بنحو 6% خلال الفترة نفسها، أي بوتيرة أبطأ من الإنفاق.','Spending rose from about SAR 275.7 billion to SAR 298.1 billion between 2024 and 2025. Tourist numbers grew more slowly, by about 6%.'),
 t('اختر السنة ثم بدّل بين السياح والإنفاق والليالي.','Choose a year and compare visitors, spending and nights.'),['Power BI','Power Query','DAX'],t(['النموذج النجمي','حساب المؤشرات','التحليل الزمني'],['Star schema','Measure design','Time series analysis'])],
 [t('كيف أحدد المنتجات الأعلى مبيعًا وأعرف إن كان ترتيبها يتغيّر بين المناطق والشهور؟','Which products generate the most sales, and does their ranking change across regions or months?'),
 t('لخّصت 2,085 سجلًا في ستة جداول محورية في Excel وربطتها بأدوات التصفية حتى تتغيّر الرسوم والمؤشرات معًا عند اختيار منطقة أو شهر.','I summarized 2,085 records in six Excel PivotTables and connected slicers so charts and KPIs update together for a region or month.'),
 t('تصدّر سيف العرضة المبيعات وصافي الربح في بيانات الربع الرابع من 2021. وبلغ صافي ربحه نحو 12.56 مليون ريال، تليه المبخرة التراثية بنحو 11.15 مليون ريال.','The Ardah sword led both sales and net profit in the Q4 2021 training data. Its net profit was SAR 12.56 million, followed by the incense burner at SAR 11.15 million.'),
 t('اختر «المنتج» وقارن المبيعات بصافي الأرباح.','Select Product and switch from sales to profit.'),['Excel','PivotTables','Slicers','Charts'],t(['تحليل المبيعات','قياس الربحية','تصميم اللوحات'],['Sales analysis','Profitability analysis','Dashboard design'])],
 [t('كيف أقارن البطالة والمشاركة الاقتصادية دون خلط معدلات السعوديين بمعدلات إجمالي السكان؟','How can unemployment and participation be compared while keeping Saudi rates separate from overall rates?'),
 t('فصلت مؤشرات 28 ربعًا عن جداول المناطق والقطاعات، ووضّحت الفئة التي يخصّها كل معدل. أضفت مقارنة الأجور والتوطين بين القطاعات.','I separated 28 quarters of indicators from regional and sector data, labeled each population and compared sector wages and Saudization.'),
 t('بلغ معدل بطالة السعوديين 6.7% مقابل 3.2% لإجمالي السكان في القوى العاملة في الربع الرابع من 2025، وفق بيانات التدريب. تختلف الفئة المشمولة في كل معدل.','In the Q4 2025 training data, unemployment was 6.7% among Saudis and 3.2% across the full labor force. Each rate covers a different population.'),
 t('اختر الربع الرابع من 2025 وقارن معدلي البطالة.','Select Q4 2025 and compare the two unemployment rates.'),['Power BI','Slicers'],t(['تحليل سوق العمل','مقارنة الفئات','تحليل القطاعات'],['Labor market analysis','Group comparisons','Sector analysis'])]]
 const [challenge,work,value,tryIt,tools,skills]=entries[i]
 const names=t(['التحدّي','منهجي في التحليل','النتيجة ودلالتها'],['The challenge','What I did','Key finding'])
 const finding=[['+34,071',t('صافي الزيادة في عدد الحجاج','Net increase in pilgrims')],['40.7 '+t('كم','km'),t('طول المسار البرتقالي','Length of the Orange Line')],['+8.1%',t('نمو الإنفاق السياحي في بيانات المشروع','Growth in tourism spending in the project data')],['23.0%',t('حصة سيف العرضة من المبيعات','Ardah sword share of sales')],['3.5',t('نقطة مئوية بين معدّلي البطالة','Percentage points between the two rates')]][i]
 const tags=(label,a)=>'<h4>'+label+'</h4><div class="tags">'+a.map(x=>'<bdi>'+x+'</bdi>').join('')+'</div>'
 return `<section class="casebook">${[challenge,work,value].map((p,k)=>'<article><h3><i>0'+(k+1)+'</i> '+names[k]+'</h3>'+(k===2?'<div class="keyResult"><b dir="ltr">'+finding[0]+'</b><span>'+finding[1]+'</span></div>':'')+'<p>'+p+'</p></article>').join('')}<button class="try" onclick="tryFinding(${i})">${t('جرّب بنفسك','Try it')} ↑ · ${tryIt}</button>${tags(t('الأدوات المستخدمة','Tools'),tools)}${tags(t('المهارات','Skills'),skills)}</section>`
}
function tryFinding(i){
 const settings=[{},{line:2,metric:1},{metric:1,filters:[6,-1,-1]},{tab:2,filters:[-1,-1,3]},{filters:[6,3]}]
 if(i===0)mountSeasons();else mountExplorer(i,settings[i])
 if(i===0||i===4)window.slide(0)
 const pane=d.querySelector('#season,#lab')
 d.scrollTop+=pane.getBoundingClientRect().top-d.getBoundingClientRect().top-d.querySelector('.heading').offsetHeight
 pane.setAttribute('tabindex','-1');pane.focus({preventScroll:true})
}

function sourceNote(i){
 const hybrid=t('بيانات مختلطة','Hybrid Data')
 const [kind,label,note]=[
  ['official',t('بيانات رسمية','Official Data'),t('إحصاءات الحج من الهيئة العامة للإحصاء (GASTAT) لمواسم 1438–1447هـ.','Hajj statistics from the General Authority for Statistics (GASTAT), 1438–1447 AH.')],
  ['real',t('بيانات حقيقية','Real Data'),t('جمعتُ بيانات الشبكة من عدة مصادر، منها الهيئة الملكية لمدينة الرياض وأدلة المحطات، واستعنت بالذكاء الاصطناعي في جمعها وتنظيمها.','I used AI to help collect and organize network data from several sources, including the Royal Commission for Riyadh City and station guides.')],
  ['hybrid',hybrid,t('المؤشرات العامة من وزارة السياحة والهيئة العامة للإحصاء. استخدمتُ المحاكاة لتوزيع الأرقام حسب الربع والقطاع لأغراض التحليل.','Headline indicators come from the Ministry of Tourism and GASTAT. I used simulated quarterly and sector breakdowns for analysis.')],
  ['practice',t('بيانات تدريبية','Practice Data'),t('ملف مبيعات المنتجات التراثية من إمداد المعرفة. استعنتُ بـ Gemini في جمع معلومات المشروع، ولم أتحقق من جميع المصادر بمقارنتها بمراجع رسمية.','The heritage sales workbook comes from Emdad Almarefa. I used Gemini to help gather project information. I have not verified every source against official publications.')],
  ['hybrid',hybrid,t('يجمع ملف سوق العمل بين مؤشرات رسمية وتفاصيل محاكاة للتدريب على التحليل. قد تختلف الأرقام التفصيلية عن النشرات الرسمية.','The labor market dataset combines official indicators with simulated details for analytical practice. Detailed figures may differ from official releases.')]
 ][i]
 return `<aside class="sourceNote ${kind}"><div><strong>${t('مصدر البيانات','Data source')}</strong><span>${label}</span></div><p>${note}</p><small>${t('جهّزتُ البيانات وحلّلتها وصمّمتُ لوحة المعلومات.','I prepared and analyzed the data and designed the dashboard.')}</small></aside>`
}
