const seasons=[[1438, 2017, 2352122, 600108, 1752014, 1334080, 1018042, 1648332, 88855, 14827, 1692], [1439, 2018, 2371675, 612953, 1758722, 1327127, 1044548, 1656936, 85623, 16163, 103057], [1440, 2019, 2489406, 634379, 1855027, 1385234, 1104172, 1741568, 96209, 17250, 171919], [1441, 2020, 1000, 1000, 0, null, null, 0, 0, 0, 0], [1442, 2021, 58745, 58745, 0, 32954, 25791, 0, 0, 0, 0], [1443, 2022, 926062, 144653, 781409, 499775, 426287, 740000, 35163, 6246, 98816], [1444, 2023, 1845045, 184130, 1660915, 969694, 875351, 1593271, 60813, 6831, 242272], [1445, 2024, 1833164, 221854, 1611310, 958137, 875027, 1546345, 60251, 4714, 322901], [1446, 2025, 1673230, 166654, 1506576, 877841, 795389, 1435017, 66465, 5094, 314337], [1447, 2026, 1707301, 160646, 1546655, 893396, 813905, 1485729, 54429, 6497, 388694]]
function mountSeasons(initial={}){
 const names=[t('نظرة عامة','Overview'),t('الخصائص','Demographics'),t('وسائل القدوم','Arrivals')]
 const measures=['','',t('إجمالي الحجاج','All pilgrims'),t('حجاج الداخل','Domestic'),t('حجاج الخارج','International'),t('الذكور','Male'),t('الإناث','Female'),t('جوًا','Air'),t('برًا','Land'),t('بحرًا','Sea'),t('مبادرة طريق مكة','Makkah Route Initiative')]
 const groups=[[2,3,4],[5,6],[7,8,9,10]]
 let page=initial.page??0, metric=groups[page][0], idx=initial.year?seasons.findIndex(r=>r[1]===initial.year):seasons.length-1
 const host=$('#season')
 const fmt=n=>n==null?t('غير متاح','N/A'):n.toLocaleString('en-US')
 const btn=(key,i,active,label)=>'<button type="button" data-'+key+'="'+i+'" aria-pressed="'+active+'">'+label+'</button>'
 host.innerHTML=`<div class="season-top"><strong>${t('استكشف بيانات الحج','Explore Hajj data')}</strong><label>${t('الموسم','Season')} <select>${seasons.map(([h,y],i)=>'<option value="'+i+'">'+y+' / '+h+t(' هـ',' AH')+'</option>').reverse().join('')}</select></label></div><div class="season-pages">${names.map((name,i)=>btn('page',i,i===0,name)).join('')}</div><div id="season-view"></div>`
 const pick=host.querySelector('select'), view=host.querySelector('#season-view')
 function renderSeason(){
  const row=seasons[idx],total=row[page===2?4:2],value=row[metric],prev=seasons[idx-1]?.[metric]
  const peak=Math.max(...seasons.map(r=>r[metric]||0))
  const pct=n=>n==null||!total?'':(100*n/total).toFixed(1)+'%'
  const change=value!=null&&prev!=null?value-prev:null
  pick.value=idx
  host.querySelectorAll('[data-page]').forEach((b,i)=>b.setAttribute('aria-pressed',i===page))
  const context=page===1&&row[5]==null?t('تفصيل الجنس غير متاح لهذا الموسم.','Gender breakdown unavailable for this season.'):page===2?(total?t('النسب من حجاج الخارج. مبادرة طريق مكة تشمل جزءًا منهم.','Shares of international pilgrims. Makkah Route participants are a subset.'):t('لم يسجّل هذا الموسم حجاجًا من الخارج.','No international pilgrims this season.')):t('النسب من إجمالي الحجاج.','Shares of all pilgrims.')
  view.innerHTML=`<div class="season-metrics" style="--cols:${groups[page].length}">${groups[page].map(j=>btn('metric',j,j===metric,measures[j]+'<b dir="ltr">'+fmt(row[j])+'</b><small>'+pct(row[j])+'</small>')).join('')}</div>
  <small>${context}</small>
  <div class="season-key" aria-live="polite"><strong>${measures[metric]} · ${row[1]}</strong><span>${change==null?'':'<bdi dir="ltr">'+(change>0?'+':'')+fmt(change)+'</bdi> '+t('مقارنةً بـ ','vs ')+(row[1]-1)}</span></div>
  <div class="season-bars" dir="ltr">${seasons.map((r,i)=>btn('year',i,i===idx,'<span style="height:'+((r[metric]||0)*100/peak)+'%" class="'+(r[metric]?'positive':r[metric]==null?'missing':'')+'">'+(r[metric]==null?'—':'')+'</span><small>'+r[1]+'</small>')).join('')}</div>
  <small>${t('اختر مؤشرًا ثم اضغط على سنة للمقارنة.','Select a metric, then a year to compare.')}</small>`
  view.querySelectorAll('[data-year]').forEach((b,i)=>{b.title=seasons[i][1]+' · '+fmt(seasons[i][metric]);b.setAttribute('aria-label',b.title)})
 }
 pick.onchange=()=>{idx=Number(pick.value);renderSeason()}
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const {page:p,metric:m,year:y}=b.dataset
  if(p!=null){page=+p;metric=groups[page][0];window.slide(page)}
  if(m!=null)metric=+m
  if(y!=null)idx=+y
  renderSeason()
  if(p==null)view.querySelector(m!=null?'[data-metric="'+m+'"]':'[data-year="'+y+'"]').focus({preventScroll:true})
 }
 const archive=d.querySelector('.archive')
 archive.ontoggle=()=>{const video=archive.querySelector('video');if(!archive.open)video.pause();else if(!frozen)video.play().catch(()=>{})}
 renderSeason()
}
