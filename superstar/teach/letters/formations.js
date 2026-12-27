'use strict';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
let k='A',model=null,rows=[],raf=0,token=0,active=false,slower=false,player=null;
const phaseText={english:'Listen in English.',cantonese:'Listen in Cantonese.',silent:'Copy silently.'};
function endVoice(){
 if(player){player.pause();player=null;}
 if($('bilingual'))$('bilingual').textContent=(study[k]?.voice==='English only'?'Play English':'▶ Watch and listen');
}
const make=(tag,a)=>{const e=document.createElementNS(ns,tag);for(const [x,y] of Object.entries(a))e.setAttribute(x,y);return e;};
const requested=new URL(location.href).searchParams.getAll('letter');
const bookID=new URL(location.href).searchParams.get('book');
const match=bookID&&typeof bookletGuide!=='undefined'&&own(bookletGuide,bookID)?bookletGuide[bookID]:null;
const classicEdition=match?.[2]==='8× Practice'?'8x':match?.[2]==='3× Practice'?'3x':'standard';
if(match?.[0]==='2E'&&$('classic-lesson'))$('classic-lesson').href='../2e-'+classicEdition+'.html';
const heading=$('booklet-match');
if(match&&heading){heading.hidden=false;heading.textContent='Booklet '+match[0]+' • '+match[2]+' — '+match[1]+'. Use this page to check letter formation.';}
const hkLink=$('hk-vocab-link');if(match&&hkLink)hkLink.href='vocabulary.html?book='+encodeURIComponent(bookID);
const pics=$('booklet-pictures');if(pics&&match&&typeof pictureData!=='undefined'&&Object.hasOwn(pictureData,match[0])){pics.hidden=false;pics.href='pictures.html?book='+encodeURIComponent(bookID);}
if(requested.length===1&&own(models,requested[0]))k=requested[0];
else if(match?.[3]?.length&&own(models,match[3][0]))k=match[3][0];
const text=t=>{if($('cue').textContent!==t)$('cue').textContent=t;};
function stop(status){endVoice();token++;active=false;cancelAnimationFrame(raf);$('watch').textContent='Watch';if(status)text(status);}
function finishForCopy(){
 stop();draw(Infinity);$('point').style.visibility='hidden';delete $('sheet').dataset.phase;text('Now try the letter.');
}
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
 $('bilingual').hidden=!study[k]||study[k].approvedExisting2E;
 const old=$('classic-audio');if(old){old.hidden=!study[k]?.approvedExisting2E;old.href='../2e-'+classicEdition+'.html?letter='+encodeURIComponent(k);}
 $('watch').disabled=!model;if(!model){text('Formation still under review.');return;}
 $('sheet').setAttribute('viewBox',model.v.join(' '));const [left,top,right,base]=model.lines;
 $('guide').append(make('rect',{x:left,y:top,width:right-left,height:base-top,fill:'#f7e8ab'}));
 for(const y of [top,base])$('guide').append(make('path',{d:`M${left} ${y} H${right}`,stroke:y===base?'#192526':'#a29678','stroke-width':y===base?1.4:.8}));
 rows=model.strokes.map(s=>({cue:s.cue,parts:(s.parts??[s.path]).map(v=>{
  let el;if(typeof v==='string')return StrokeReview.attach($('ink'),v,model.w);
  const [x,y,w,h]=v.dot;el=make('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,fill:'#172526',stroke:'none'});$('ink').append(el);return {el,n:0,p:{x:x+w/2,y:y+h/2}};
 })}));
 draw(-1);
}
function draw(now){
 let xy={x:model.dot[0],y:model.dot[1]},message='Start at the dot.';
 const factor=slower?1.6:1, gap=210*factor;let lift=false, clock=now;
 const start=r=>r?.parts.find(p=>p.n>0)?.start??r?.parts.find(p=>p.p)?.p;
 const end=r=>{const p=r?.parts.at(-1);return p?.n?p.end:p?.p;};
 for(const [i,row] of rows.entries()){
  const total=row.parts.reduce((n,p)=>n+p.n,0), ink=StrokeReview.tempo(total,model.lines[3]-model.lines[1])*factor;
  const t=clock,a=end(row),b=start(rows[i+1]);clock-=ink+(model.continuousAfter?.includes(i)?0:gap);
  if(t>=ink&&t<ink+gap&&a&&b&&Math.hypot(a.x-b.x,a.y-b.y)>1.2)lift=true;
  const percent=Math.max(0,Math.min(t/ink,1));let left=percent*total;
  if(t>=0)message=row.cue;
  for(const p of row.parts){
   const shown=p.n?Math.max(0,Math.min(left,p.n)):0;
   if(p.paint){const tip=p.paint(shown);if(tip)xy=tip;left-=shown;}else if(p.p){p.el.style.visibility=percent>=.65?'visible':'hidden';if(percent>=.65)xy=p.p;}
  }
 }
 $('point').style.visibility=lift?'hidden':'visible';
 $('point').setAttribute('cx',xy.x);$('point').setAttribute('cy',xy.y);
 if(now>=0)text(message);
 return clock>=220;
}
function choose(ch,focus=false){k=ch;const url=new URL(location.href);url.searchParams.set('letter',ch);history.replaceState(null,'',url);board();if(focus)$('letters').querySelector('[aria-pressed=true]').focus();}
$('upper').onclick=()=>choose(k.toUpperCase());$('lower').onclick=()=>choose(k.toLowerCase());
$('slow').onclick=()=>{slower=!slower;$('slow').setAttribute('aria-pressed',String(slower));if(active){stop();$('watch').click();}};
$('watch').onclick=()=>{if(active){finishForCopy();return;}if(!model)return; if(player)stop();
 active=true;const el=++token,start=performance.now();$('watch').textContent='Stop';draw(-1);text('Start at the dot.');
 function tick(t){if(el!==token)return;if(draw(t-start-350)){stop('Now try the letter.');return;}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
};
function drawVoice(t,d){
 const phase=t>=d.phaseMs.silent?'silent':d.phaseMs.cantonese!==null&&t>=d.phaseMs.cantonese?'cantonese':'english';
 let xy={x:model.dot[0],y:model.dot[1]},tip=phaseText[phase],hide=false;
 const bs=d[phase]; $('sheet').dataset.phase=phase;
 for(const [i,r] of rows.entries()){
   const b=bs[i],endMs=model.continuousAfter?.includes(i)&&bs[i+1] ? bs[i+1].startMs : b.endMs;
   const z=Math.max(0,Math.min(1,(t-b.startMs)/(endMs-b.startMs)));
   let n=z*r.parts.reduce((a,c)=>a+c.n,0);
   if(t>=b.startMs&&phase!=='cantonese')tip=b.caption;
   if(t>=endMs&&bs[i+1]&&t<bs[i+1].startMs){
    const x=r.parts.at(-1),y=rows[i+1]?.parts.find(p=>p.n);
    if(x?.end&&y?.start&&Math.hypot(x.end.x-y.start.x,x.end.y-y.start.y)>1.2)hide=true;
   }
   for(const p of r.parts){
     const k=Math.min(p.n,Math.max(0,n));n-=k;
     if(p.paint){const tip=p.paint(k);if(tip)xy=tip;}
     else if(p.p){p.el.style.visibility=z>=.65?'visible':'hidden';if(z>=.65)xy=p.p;}
   }
 }
 $('point').style.visibility=hide?'hidden':'visible';$('point').setAttribute('cx',xy.x);$('point').setAttribute('cy',xy.y);text(tip);
}
$('bilingual').onclick=async()=>{
 if(player){finishForCopy();return;}
 const d=study[k];if(!d||d.approvedExisting2E)return;
 stop();delete $('sheet').dataset.phase;draw(-1);const epoch=++token,m=new Audio('bilingual-audio/'+d.audio+'?v=20261216smooth1');player=m;$('bilingual').textContent='Stop';
 m.onended=()=>{if(player!==m)return;drawVoice(d.phaseMs.end,d);stop('Now try the letter.');};
 m.onerror=()=>{if(player===m)stop('Audio could not play.');};
 function tick(){if(player!==m||token!==epoch)return;drawVoice(m.currentTime*1000,d);raf=requestAnimationFrame(tick);}
 try{await m.play();if(player===m)tick();}catch{if(player===m)stop('Audio could not play.');}
};
window.addEventListener('pagehide',()=>stop());board();
