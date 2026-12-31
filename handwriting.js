const penArt=`<svg aria-hidden="true" class="nib" viewBox="-9 -110 18 111">
<defs><linearGradient id="lacquer"><stop stop-color="#281036"/><stop offset=".28" stop-color="#794399"/><stop offset=".41" stop-color="#c8a0e5"/><stop offset=".57" stop-color="#733e8f"/><stop offset="1" stop-color="#291237"/></linearGradient>
<linearGradient id="metal"><stop stop-color="#885630"/><stop offset=".38" stop-color="#ffe5b4"/><stop offset="1" stop-color="#ac6938"/></linearGradient></defs>
<rect x="-6.5" y="-107" width="13" height="82" rx="6" fill="url(#lacquer)"/>
<path d="M-6.5-32H6.5L4-15H-4Z" fill="url(#lacquer)"/>
<path d="M-6.5-101h13v3h-13zM-6.5-37h13v4h-13zM-5-18H5v3H-5z" fill="url(#metal)"/>
<path d="M4-99Q8-99 7-94L6-72" fill="none" stroke="#e8c58a" stroke-width="2" stroke-linecap="round"/>
<path d="M-3.7-15Q-3-12-4.5-9L0 0 4.5-9Q3-12 3.7-15Z" fill="url(#metal)" stroke="#75482f" stroke-width=".6"/>
<path d="M0-9V0" stroke="#342037" stroke-width=".7"/><circle cy="-9" r="1" fill="#472b46"/>
</svg>`
let finishWriting=()=>{}
function traceLine(line){
 const w=line.offsetWidth,h=line.offsetHeight,style=getComputedStyle(line)
 const c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
 ctx.direction=style.direction;ctx.textAlign='center'
 const tm=ctx.measureText(line.textContent)
 const base=(h+(tm.fontBoundingBoxAscent||h*.65)-(tm.fontBoundingBoxDescent||h*.22))/2
 ctx.fillText(line.textContent,w/2,base,w)
 const px=ctx.getImageData(0,0,w,h).data
 const mid=Array.from({length:w},(_,x)=>{
   let mass=0,sum=0
   for(let y=0;y<h;y++){let a=px[(y*w+x)*4+3];sum+=a*y;mass+=a}
   return mass?sum/mass:base-h*.23
 })
 const smooth=mid.map((y,i)=>{const sub=mid.slice(Math.max(0,i-4),i+5);return sub.reduce((a,b)=>a+b,0)/sub.length})
 return p=>{const x=w*(l?p:1-p),i=Math.min(w-1,Math.floor(x))
 return [line.offsetLeft+x,line.offsetTop+smooth[i]+(x-i)*((smooth[i+1]??smooth[i])-smooth[i])]}
}
function drawName(){
 finishWriting()
 const title=$('h1.lines'),lines=Array.from(title.querySelectorAll('span'))
 if(frozen)return
 if(!title.querySelector('.inkline')){
  title.insertAdjacentHTML('beforeend','<svg class="inkline" viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M296 10 Q179 -5 4 12"/><path pathLength="1" d="M259 17 Q152 7 40 20"/></svg>'+penArt)
 }
 const tip=title.querySelector('.nib'),paths=[...title.querySelectorAll('path[pathLength]')]
 title.classList.add('writing')
 let stopped=false,frame
 finishWriting=()=>{
  stopped=true;cancelAnimationFrame(frame);title.classList.remove('writing','marked')
  lines.forEach(el=>el.style.clipPath='');paths.forEach(path=>path.style.strokeDashoffset=0)
  fx.pen.pause();fx.pen.loop=false
 }
 lines.forEach(el=>el.style.clipPath='inset(0 100% 0 0)')
 paths.forEach(path=>path.style.strokeDashoffset=1)
 function begin(){
 if(stopped||!title.isConnected)return
 const tracks=lines.map(traceLine)
 const lengths=paths.map(p=>p.getTotalLength())
 const ink=title.querySelector('.inkline')
 function arc(i,t){
  const pt=paths[i].getPointAtLength(lengths[i]*(l?1-t:t))
  return [(title.offsetWidth-ink.clientWidth)/2+pt.x*ink.clientWidth/300,title.offsetHeight+pt.y*ink.clientHeight/22]
 }
 const segments=[...tracks,p=>arc(0,p),p=>arc(1,p)]
 const times=[795,710,820,340,230]
 const start=performance.now()
 fx.pen.loop=true;sound('pen')
 function move(now){
  if(stopped||frozen||!title.isConnected||d.open||document.hidden){finishWriting();return}
  let elapsed=now-start,x,y,angle=0,opacity=1
  for(let i=0;i<segments.length;i++){
   const t=Math.min(1,Math.max(0,elapsed/times[i]))
   const p=t*.65+.35*(1-Math.cos(Math.PI*t))/2
   if(i<3){const cut=(1-p)*100
    lines[i].style.clipPath=p===1?'none':l?'inset(-12% '+cut+'% -12% -10%)':'inset(-12% -10% -12% '+cut+'%)'
    if(i===1&&p>.88)title.classList.add('marked')
   }else paths[i-3].style.strokeDashoffset=(l?-1:1)*(1-p)
   ;[x,y]=segments[i](p)
   if(t<1){angle=Math.sin(t*22)*1.6;break}
   elapsed-=times[i]
   const gap=i===4?190:162
   if(elapsed<gap){
    const u=elapsed/gap,a=(1-Math.cos(Math.PI*u))/2
    const [nx,ny]=segments[i+1]?.(0)||[x+(l?13:-13),y-25]
    x+=(nx-x)*a;y+=(ny-y)*a-Math.sin(u*Math.PI)*20
    angle=10*Math.sin(u*Math.PI)
    if(i===4)opacity=1-u
    break
   }
   if(i===4){finishWriting();return}
   elapsed-=gap
  }
  tip.style.opacity=opacity*Math.min(1,(now-start)/100)
  tip.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-99.1%) rotate('+((l?-1:1)*(30+angle))+'deg)'
  frame=requestAnimationFrame(move)
 }
 frame=requestAnimationFrame(move)
 }
 if(document.fonts.status==='loaded'&&document.fonts.check('bold 48px Journal'))begin()
 else Promise.race([document.fonts.load('bold 48px Journal'),new Promise(resolve=>setTimeout(resolve,650))]).then(begin,begin)
}
let penWidth=innerWidth;window.addEventListener('resize',()=>{if(innerWidth!==penWidth){penWidth=innerWidth;finishWriting()}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishWriting()})
