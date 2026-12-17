'use strict';
const $=id=>document.getElementById(id), q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const small=matchMedia('(max-width:900px)'), calm=matchMedia('(prefers-reduced-motion:reduce)'), rack=q('.rackControl'), rail=q('.rail');
const parts=all('[data-part]'), nav=all('[data-nav]'), index=all('[data-work]');
const zh=document.documentElement.lang==='zh-CN';
let manual=null, ticking=false, chapter='';
function fold(closed){
 document.body.classList.toggle('folded',closed);
 rack.setAttribute('aria-pressed',String(closed));
 $('pose').setAttribute('aria-pressed',String(closed));
}
function togglePose(){
 manual=!document.body.classList.contains('folded');fold(manual);
}
rack.addEventListener('click',togglePose);
$('pose').addEventListener('click',togglePose);
function positionRack(){
 const portrait=q('.introImage'),box=q(small.matches?'.profileImage':'.assembly');
 if(portrait.parentNode!==box) box.prepend(portrait);
}
function mark(nodes,key,field){nodes.forEach(n=>{if(n.dataset[field]===key)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')})}
function sync(){
 ticking=false;
 const pos=innerHeight*.4;
 let current=parts.filter(s=>s.getBoundingClientRect().top<=pos).at(-1);
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)current=parts.at(-1);
 const key=current?.id||'start';
 if(key!==chapter){
   chapter=key;mark(nav,current?.dataset.part,'nav');mark(index,current?.dataset.id,'work');
   $('lang').hash = key==='intro' || key==='start' ? '' : key;
   manual=null;
 }
 const screen=Math.max(1,innerHeight);
 const entering=1-$('research').getBoundingClientRect().top/screen;
 const leaving=$('background').getBoundingClientRect().top/screen;
 const progress=Math.max(0,Math.min(1,entering,leaving));
 const t=progress*progress*(3-2*progress);
 const showRack=progress>.53 && !small.matches;
 rail.classList.toggle('past',showRack);
 rack.disabled=!showRack;
 $('pose').disabled=!showRack;
 if(!small.matches&&!calm.matches){
   rail.style.setProperty('--rise',Math.round(Math.min(innerHeight*.18,Math.max(0,innerHeight-560))*t)+'px');
   rail.style.setProperty('--scale',String(1-.09*t));
 }else{rail.style.removeProperty('--rise');rail.style.removeProperty('--scale')}
 const target=manual??(!small.matches&&!calm.matches&&progress>.95);
 if(target!==document.body.classList.contains('folded'))fold(target);
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(sync)}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',()=>{positionRack();schedule()});
calm.addEventListener('change',schedule);
positionRack();sync();
const movie=$('movie'),clip=$('clip');
let opener;
all('.openMovie').forEach(btn=>btn.addEventListener('click',()=>{
 opener=btn;movie.showModal();clip.currentTime=0;clip.play().catch(()=>{});
}));
$('close').onclick=()=>movie.close();
movie.addEventListener('click',event=>{
 if(event.target===movie){const b=movie.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)movie.close()}
});
movie.addEventListener('close',()=>{clip.pause();opener?.focus({preventScroll:true})});
// S18_searches.csv, main + alt, width 3. Every row planned, C <= 14, cap_C = 16, cap_G = 1080.
// Each layout holds the recorded generation-call count for L, R, P, E. Only completed plans are counted.
const data=[["split",813,309,105,91],["grid",64,64,64,64],["perm_0123",64,64,64,64],["perm_0132",64,64,64,64],["perm_0213",64,64,64,64],["perm_0231",813,309,105,91],["perm_0312",64,64,64,64],["perm_1023",64,64,64,64],["perm_1032",64,64,64,64],["perm_1203",64,64,64,64],["perm_1230",555,267,109,95],["perm_1302",64,64,64,64],["perm_1320",555,267,109,95],["perm_2013",64,64,64,64],["perm_2031",389,263,79,77],["perm_2103",64,64,64,64],["perm_2130",274,157,82,78],["perm_2301",389,263,79,77],["perm_2310",274,157,82,78],["perm_3012",64,64,64,64],["perm_3021",454,265,82,78],["perm_3102",64,64,64,64],["perm_3120",339,159,85,79],["perm_3201",454,265,82,78],["perm_3210",339,159,85,79],["services",64,64,64,64],["shift_xm10",813,309,105,91],["shift_xm5",813,309,105,91],["shift_xp10",813,309,105,91],["shift_xp5",813,309,105,91],["shift_ym10",813,309,105,91],["shift_ym5",813,309,105,91],["shift_yp10",813,309,105,91],["shift_yp5",813,309,105,91]];
const slider=$('budget'), rows=all('.metric');
for(const row of rows) for(const run of data)row.querySelector('.ticks').append(document.createElement('i'));
function plot(){
 const cap=Number(slider.value), nums=[];
 $('bval').textContent=cap.toLocaleString('en-US');
 slider.style.setProperty('--pct',((cap-1)/1079*100)+'%');
 all('button[data-cap]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.cap)===cap)));
 rows.forEach((row,j)=>{
   let count=0;
   const marks=row.querySelectorAll('i');
   data.forEach((run,k)=>{
    const fits=run[j+1]<=cap;
    if(fits)count++;
    marks[k].classList.toggle('pass',fits);
    marks[k].title=run[0]+' · '+run[j+1]+(zh?' 次调用':' calls');
   });
   nums.push(count);row.querySelector('b').textContent=count;
 });
 const diff=nums[2]-nums[0];let res='';
 if(diff>0) res=zh?'在这个预算下，规划到首次开瓶就检查，比整套生成后再查多找到 '+diff+' 个布局的完整方案。':'Checking after planning the first uncapping step, instead of waiting until the end, let the planner solve '+diff+' more '+(diff===1?'layout.':'layouts.');
 else if(nums[0]===34)res=zh?'预算足够时，四种方法都能找到全部 34 个布局的完整方案。检查时机影响找到方案所需的计算量。':'At this budget, all four methods found plans for all 34 layouts. They differed in how much work it took to get there.';
 else if(nums[0]===0)res=zh?'调用上限低于 64 次时，四种方法都找不到完整方案。':'Below 64 calls, none of the four methods could finish a plan.';
 else res=zh?'这个预算下，首次开瓶后检查和整套生成后检查的完整方案数相同。':'At this budget, checking after the first vial and checking at the end covered the same number of layouts.';
 $('finding').textContent=res;
}
slider.addEventListener('input',plot);
all('button[data-cap]').forEach(b=>b.onclick=()=>{slider.value=b.dataset.cap;plot()});
plot();
const viewer=$('viewer'),plates=all('[data-plate]');
let activeIndex=0,focusBack;
const pane=$('imagePanel'),photo=$('printFigure'),detailZoom=$('detailZoom');
function setDetail(on,point){
 const pic=photo.getBoundingClientRect(),width=photo.naturalWidth,height=photo.naturalHeight;
 const pad=parseFloat(getComputedStyle(photo).paddingLeft)||0;
 const size=Math.min((pic.width-2*pad)/width,(pic.height-2*pad)/height);
 const dx=point?(point.clientX-pic.left-pic.width*.5):0,dy=point?(point.clientY-pic.top-pic.height*.5):0;
 const scale=Math.max(2.5*size,1);
 detailZoom.setAttribute('aria-pressed',String(on));
 pane.classList.toggle('zoomed',on);
 if(on&&width&&height){
   photo.style.width=Math.round(width*scale)+'px';
   photo.style.marginTop=Math.max(0,(pane.clientHeight-height*scale)*.5)+'px';
   pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)*.5+dx*scale/size;
   pane.scrollTop=(pane.scrollHeight-pane.clientHeight)*.5+dy*scale/size;
 }else{
   photo.style.removeProperty('width');photo.style.removeProperty('margin-top');
   pane.scrollLeft=0;pane.scrollTop=0;
 }
}
const isZoomed=()=>pane.classList.contains('zoomed');
detailZoom.onclick=()=>{if(photo.naturalWidth)setDetail(!isZoomed())};
photo.onclick=e=>{if(photo.naturalWidth)setDetail(!isZoomed(),e)};
pane.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();detailZoom.click()}});
function lightbox(idx){
 setDetail(false);
 activeIndex=(idx+plates.length)%plates.length;
 const plate=plates[activeIndex],img=plate.querySelector('img'),fig=plate.closest('figure');
 const large=$('printFigure');
 large.src=img.src; large.alt=img.alt;
 $('figureHead').textContent=fig.querySelector('figcaption>span').innerText;
 $('photoCredit').replaceChildren(...[...all('.creditText p')[activeIndex].childNodes].map(n=>n.cloneNode(true)));
 $('figPaper').href=all('.pubIndex .paper')[activeIndex].href;
 $('plateCount').textContent='0'+(activeIndex+1)+' / 04';
}
function showDialog(el,from){
 focusBack=from;el.showModal();el.scrollTop=0;
}

plates.forEach((el,i)=>{
 const loadFigure=e=>{lightbox(i);showDialog(viewer,e.currentTarget)};
 el.onclick=loadFigure;el.closest('figure').querySelector('.zoomText').onclick=loadFigure;
});
{ const el=viewer;
 el.querySelector('[data-dismiss]').onclick=()=>el.close();
 el.addEventListener('close',()=>{focusBack?.focus({preventScroll:true})});
 el.addEventListener('click',e=>{if(e.target!==el)return;const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()});
}
$('prev').onclick=()=>lightbox(activeIndex-1);
$('next').onclick=()=>lightbox(activeIndex+1);
viewer.addEventListener('keydown',e=>{if(isZoomed()&&e.target===pane)return;if(e.key==='ArrowRight')lightbox(activeIndex+1);if(e.key==='ArrowLeft')lightbox(activeIndex-1)});
let startSwipe;
$('imagePanel').addEventListener('touchstart',e=>{startSwipe=!isZoomed()&&e.touches.length===1?e.touches[0]:null},{passive:true});
$('imagePanel').addEventListener('touchend',e=>{
 if(!startSwipe || e.changedTouches.length!==1)return;
 const x=e.changedTouches[0].clientX-startSwipe.clientX,y=e.changedTouches[0].clientY-startSwipe.clientY;
 if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.5)lightbox(activeIndex+(x<0?1:-1));
 startSwipe=null;
},{passive:true});
all('details').forEach(el=>el.addEventListener('toggle',schedule));
