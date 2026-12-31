function mountExplorer(id,initial={}){
 const host=$('#lab'),f=facts,all=t('الكل','All'),years=Array.from({length:7},(_,i)=>2019+i),qs=['Q1','Q2','Q3','Q4']
 let tab=initial.tab??0,metric=initial.metric??0,filters=initial.filters?.slice()??(id===4?[6,3]:[-1,-1,-1]),line=initial.line??0,stop=0,region=0,sector=0
 const fmt=(v,u='')=>v==null?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:2})+u
 const btn=(key,i,on,s)=>`<button data-action="${key}" data-value="${i}" aria-pressed="${on}">${s}</button>`
 const tabs=names=>'<div class="season-pages" style="grid-template-columns:repeat('+names.length+',1fr)">'+names.map((v,i)=>btn('tab',i,tab===i,v)).join('')+'</div>'
 const menu=(name,values,key,value,any=false)=>`<label>${name}<select data-action="${key}">${(any?['<option value="-1">'+all+'</option>']:[]).concat(values.map((v,i)=>'<option value="'+i+'" '+(value===i?'selected':'')+'>'+v+'</option>')).join('')}</select></label>`
 const cards=(names,values)=>'<div class="season-metrics" style="--cols:'+names.length+'">'+names.map((v,i)=>btn('metric',i,i===metric,v+'<b dir="ltr">'+values[i]+'</b>')).join('')+'</div>'
 const bars=(names,values,key,chosen,unit='')=>{
  const peak=Math.max(...values,1e-8)
  return '<div class="compare">'+names.map((x,i)=>btn(key,i,i===chosen,'<span>'+x+'</span><i><em style="width:'+100*values[i]/peak+'%"></em></i><b dir="ltr">'+fmt(values[i],unit)+'</b>')).join('')+'</div>'
 }
 function metro(){
  const colors=['#086BC0','#CB2F3B','#F47A17','#F7C923','#14965C','#8044B8']
  const labels=f.lines.map((r,i)=>(i+1)+' · '+t(r[0],['Blue','Red','Orange','Yellow','Green','Purple'][i]))
  const stations=f.lines[line][2],chosen=stations[stop],km=t(' كم',' km')
  const names=t(['المحطات المدرجة','طول المسار','محطات التحويل'],['Listed stops','Line length','Interchanges'])
  const data=f.lines.map(([,length,s])=>[s.length,length,s.filter(x=>x[2]>1).length])
  host.classList.add('metro')
  host.style.setProperty('--route',colors[line])
  const number=i=>'<span class="routeNo" style="--inkOnLine:'+([2,3,4].includes(i)?'#10140f':'white')+';--route:'+colors[i]+'">'+(i+1)+'</span>'
  const transfers=(s,i)=>f.lines.flatMap(([,,list],k)=>k!==i&&list.some(r=>r[0]===s[0])?[k]:[])
  const links=transfers(chosen,line)
  let body='<div class="routePick">'+number(line)+menu(t('المسار','Line'),labels,'line',line)+(tab?menu(t('المحطة','Station'),stations.map(s=>s[l]),'stop',stop):'')+'</div>'
  if(!tab){
   const vals=data.map(r=>r[metric]),peak=Math.max(...vals)
   body+=cards(names,data[line].map((v,i)=>fmt(v,i===1?km:'')))
   body+='<div class="compare routes">'+labels.map((x,i)=>btn('line',i,i===line,
    '<span class="routeLabel">'+number(i)+x.split(' · ')[1]+(line===i?' <span aria-hidden="true">✓</span>':'')+'</span><i><em style="background:'+colors[i]+';width:'+100*vals[i]/peak+'%"></em></i><b><bdi>'+fmt(vals[i],metric===1?km:'')+'</bdi></b>')).join('')+'</div>'
   body+='<small>'+t('يذكر ملخص الشبكة 85 محطة، ويورد جدول التفاصيل 83 محطة مختلفة. تُحسب محطة التحويل ضمن كل مسار يخدمها.','The summary reports 85 stations. The detailed table lists 83 distinct stations. Interchanges count on every line they serve.')+'</small>'
  }else{
   body+='<div class="stationInfo" aria-live="polite"><strong>'+chosen[l]+'</strong><span>'+t('المحطة ','Stop ')+(stop+1)+t(' من ',' of ')+stations.length+'</span>'
   if(links.length)body+='<div class="transfer">'+t('انتقل إلى','Change to')+links.map(k=>btn('transfer',k,false,number(k)+labels[k].split(' · ')[1])).join('')+'</div>'
   body+='</div><div class="stops">'+stations.map((s,i)=>btn('stop',i,stop===i,'<small>'+(i+1)+'</small><span>'+s[l]+'</span><span class="dots">'+transfers(s,line).map(number).join('')+'</span>')).join('')+'</div>'
  }
  return tabs([t('مقارنة المسارات','Compare lines'),t('تسلسل المحطات','Station order')])+body
 }
 function totals(){
  const tourism=id===2
  const groups=tourism?[years,qs,t(['الرياض والدرعية','مكة المكرمة','المدينة المنورة','جدة وساحل البحر الأحمر','الدمام والخبر والأحساء','أبها والسودة','العلا','الطائف والهدا','الباحة وبلجرشي','تبوك وساحل نيوم وأملج'],f.cities)]:[t(f.regions,['Central','Western','Eastern','Northern','Southern']),t(['أكتوبر','نوفمبر','ديسمبر'],['October','November','December']),t(f.products,['Diriyah','Bisht','Incense burner','Ardah sword','Embroidered agal','Asiri dress'])]
  const dims=tourism?t(['السنة','الربع','الوجهة'],['Year','Quarter','Destination']):t(['المنطقة','الشهر','المنتج'],['Region','Month','Product'])
  const measures=tourism?t(['السياح بالآلاف','الإنفاق بمليون ر.س','الليالي بالآلاف'],['Tourists (K)','Spend (M SAR)','Nights (K)']):t(['المبيعات (ر.س)','صافي الأرباح (ر.س)','الوحدات'],['Sales (SAR)','Net profit (SAR)','Units'])
  const source=tourism?f.visits:f.heritage
  function sum(sel,k){
   let rows=source.filter(r=>sel.every((v,j)=>v===-1||v===r[j]))
   return rows.length?rows.reduce((acc,r)=>acc+r[3+k],0):null
  }
  const values=groups[tab].map((_,i)=>sum(filters.map((v,j)=>j===tab?i:v),metric))
  const note=tourism?t('التقسيمات الربع سنوية والقطاعية محاكاة للتدريب. الشرطة تعني عدم وجود سجلات.','Quarterly and sector breakdowns are simulated for training. A dash means no records.'):t('مبيعات الربع الرابع من 2021 من ملف التدريب.','Q4 2021 sales from the training dataset.')
  return '<div class="picker">'+dims.map((name,i)=>menu(name,groups[i],'filter'+i,filters[i],true)).join('')+'</div>'+cards(measures,measures.map((_,k)=>fmt(sum(filters,k))))+tabs(dims)+'<strong>'+measures[metric]+' · '+t('مقارنة حسب ','Compare by ')+dims[tab]+'</strong>'+bars(groups[tab],values,'filter'+tab,filters[tab])+'<small>'+note+'</small>'
 }
 function labor(){
  const titles=t(['الأرباع','المناطق','القطاعات'],['Quarters','Regions','Sectors'])
  let text=tabs(titles)
  const rates=t(['بطالة السعوديين','مشاركة السعوديين','البطالة الإجمالية'],['Saudi unemployment','Saudi participation','Overall unemployment'])
  if(!tab){
   const rows=f.quarters.slice(filters[0]*4,filters[0]*4+4)
   text+=menu(t('السنة','Year'),years,'filter0',filters[0])+menu(t('الربع','Quarter'),qs,'filter1',filters[1])
   text+=cards(rates,rates.map((_,i)=>fmt(rows[filters[1]][i+1]*100,'%')))+bars(qs,rows.map(r=>100*r[metric+1]),'filter1',filters[1],'%')
  }else{
   const regional=tab===1,rows=regional?f.areas:f.sectors,key=regional?'region':'sector',sel=regional?region:sector
   const en=regional?['Riyadh','Makkah','Eastern Province','Madinah','Qassim','Asir','Tabuk','Hail','Northern Borders','Jazan','Najran','Al Baha','Al Jawf']:['Wholesale & retail','Construction','Manufacturing','ICT','Finance & insurance','Mining & energy','Health & social work','Education','Hospitality','Transport & logistics']
   const labels=rows.map((r,i)=>t(r[0],en[i]))
   const names=[regional?rates[0]:t('المشتغلون بالآلاف','Employed (K)'),regional?rates[1]:t('التوطين','Saudization'),t('متوسط أجر السعوديين الشهري (ر.س)','Avg. Saudi pay (SAR/mo)')]
   const unit=k=>k===1||(regional&&k===0)?'%':''
   const value=(r,k)=>r[k+1]*(unit(k)?100:1)
   text+=menu(titles[tab],labels,key,sel)+cards(names,names.map((_,i)=>fmt(value(rows[sel],i),unit(i))))+bars(labels,rows.map(r=>value(r,metric)),key,sel,unit(metric))
  }
  return text+'<small>'+t('جداول المناطق والقطاعات مستقلة عن فلتر الفترة.','Region and sector tables are independent of the quarter filter.')+'</small>'
 }
 function draw(){
  host.innerHTML='<div class="season-top"><strong>'+t('استكشف البيانات','Explore the data')+'</strong><button class="reset">'+t('إعادة ضبط','Reset')+' ↺</button></div>'+(id===1?metro():id===4?labor():totals())
 }
 function set(key,v){
  if(key==='tab'){tab=v;if(id===4){metric=0;window.slide(tab)}else sound('page')}
  if(key==='line'){line=v;stop=0}
  if(key==='stop')stop=v
  if(key==='transfer'){
   const station=f.lines[line][2][stop][0]
   line=v;stop=f.lines[line][2].findIndex(s=>s[0]===station)
  }
  if(key==='metric')metric=v
  if(key==='region')region=v
  if(key==='sector')sector=v
  if(key.startsWith('filter'))filters[+key.slice(-1)]=v
  draw()
 }
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.classList.contains('reset')){if(id===4)window.slide(0);mountExplorer(id);return}
  const {action,value}=b.dataset
  set(action,+value)
  if(action==='transfer'||action==='stop'){
   const panel=host.querySelector('.stationInfo')
   const dest=panel.getBoundingClientRect().top-d.getBoundingClientRect().top-d.querySelector('.heading').offsetHeight
   if(dest<0||action==='transfer')d.scrollTop+=dest-8
   host.querySelector('[data-action=stop][aria-pressed=true]').focus({preventScroll:true})
   return
  }
  host.querySelector('button[data-action="'+action+'"][data-value="'+value+'"]')?.focus({preventScroll:true})
 }
 host.onchange=e=>{const k=e.target.dataset.action;set(k,+e.target.value);host.querySelector('select[data-action="'+k+'"]').focus({preventScroll:true})}
 const box=d.querySelector('.archive')
 box.ontoggle=()=>{const video=box.querySelector('video');if(!box.open)video.pause();else if(!frozen)video.play().catch(()=>{})}
 draw()
}
