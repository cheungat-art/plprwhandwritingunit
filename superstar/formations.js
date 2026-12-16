'use strict';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
let k='A',model=null,rows=[],raf=0,token=0,active=false,slower=false;
const make=(tag,a)=>{const e=document.createElementNS(ns,tag);for(const [x,y] of Object.entries(a))e.setAttribute(x,y);return e;};
const requested=new URL(location.href).searchParams.getAll('letter');
if(requested.length===1&&own(models,requested[0]))k=requested[0];
const text=t=>{if($('cue').textContent!==t)$('cue').textContent=t;};
function stop(status){token++;active=false;cancelAnimationFrame(raf);$('watch').textContent='Watch';if(status)text(status);}
function board(){
 stop('Press Watch.');model=models[k];
 const lower=k===k.toLowerCase();$('letter-title').textContent=(lower?'Lowercase ':'Capital ')+k;
 $('lower').setAttribute('aria-pressed',String(lower));$('upper').setAttribute('aria-pressed',String(!lower));
 $('letters').replaceChildren();
 for(const ch of (lower?'abcdefghijklmnopqrstuvwxyz':'ABCDEFGHIJKLMNOPQRSTUVWXYZ')){
  const b=document.createElement('button');b.type='button';b.textContent=ch;b.setAttribute('aria-label',(lower?'Lowercase ':'Capital ')+ch);b.setAttribute('aria-pressed',String(ch===k));
  b.onclick=()=>choose(ch,true);$('letters').append(b);
 }
 $('guide').replaceChildren();$('ink').replaceChildren();$('note').textContent=model?.note||(lower?'The yellow band shows small-letter height.':'The thin line shows small-letter height, not where a capital crossbar goes.');
 $('watch').disabled=!model;if(!model){text('Formation still under review.');return;}
 $('sheet').setAttribute('viewBox',model.v.join(' '));const [left,top,right,base]=model.lines;
 $('guide').append(make('rect',{x:left,y:top,width:right-left,height:base-top,fill:'#f7e8ab'}));
 for(const y of [top,base])$('guide').append(make('path',{d:`M${left} ${y} H${right}`,stroke:y===base?'#192526':'#a29678','stroke-width':y===base?1.4:.8}));
 rows=model.strokes.map(s=>({cue:s.cue,parts:(s.parts??[s.path]).map(v=>{
  let el;if(typeof v==='string'){el=make('path',{d:v,'stroke-width':model.w});$('ink').append(el);const n=el.getTotalLength();el.style.strokeDasharray=n+' '+n;return {el,n};}
  const [x,y,w,h]=v.dot;el=make('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,fill:'#172526',stroke:'none'});$('ink').append(el);return {el,n:0,p:{x:x+w/2,y:y+h/2}};
 })}));
 draw(-1);
}
function draw(now){
 let xy={x:model.dot[0],y:model.dot[1]},message='Start at the dot.';
 const beat=slower?1460:970, ink=beat-190; let lift=false;
 const start=r=>r?.parts.find(p=>p.n>0)?.el.getPointAtLength(0)??r?.parts.find(p=>p.p)?.p;
 const end=r=>{const p=r?.parts.at(-1);return p?.n?p.el.getPointAtLength(p.n):p?.p;};
 for(const [i,row] of rows.entries()){
  const t=now-i*beat;const a=end(row),b=start(rows[i+1]);
  if(t>=ink&&t<beat&&a&&b&&Math.hypot(a.x-b.x,a.y-b.y)>1.2)lift=true;
  const percent=Math.max(0,Math.min(t/ink,1)),total=row.parts.reduce((s,p)=>s+p.n,0);let left=percent*total;
  if(t>=0)message=row.cue;
  for(const p of row.parts){
   const shown=p.n?Math.max(0,Math.min(left,p.n)):0;
   p.el.style.visibility=(p.n?shown>0:percent>=.65)?'visible':'hidden';
   if(p.n){p.el.style.strokeDashoffset=String(p.n-shown);if(shown>0)xy=p.el.getPointAtLength(shown);left-=shown;}else if(p.p&&percent>=.65)xy=p.p;
  }
 }
 $('point').style.visibility=lift?'hidden':'visible';
 $('point').setAttribute('cx',xy.x);$('point').setAttribute('cy',xy.y);
 if(now>=0)text(message);
 return now>=rows.length*beat+220;
}
function choose(ch,focus=false){k=ch;const url=new URL(location.href);url.searchParams.set('letter',ch);history.replaceState(null,'',url);board();if(focus)$('letters').querySelector('[aria-pressed=true]').focus();}
$('upper').onclick=()=>choose(k.toUpperCase());$('lower').onclick=()=>choose(k.toLowerCase());
$('slow').onclick=()=>{slower=!slower;$('slow').setAttribute('aria-pressed',String(slower));if(active){stop();$('watch').click();}};
$('watch').onclick=()=>{if(active){stop('Stopped. Tap Watch to replay.');return;}if(!model)return;
 active=true;const el=++token,start=performance.now();$('watch').textContent='Stop';draw(-1);text('Start at the dot.');
 function tick(t){if(el!==token)return;if(draw(t-start-350)){stop('Now try the letter.');return;}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
};
window.addEventListener('pagehide',()=>stop());board();
