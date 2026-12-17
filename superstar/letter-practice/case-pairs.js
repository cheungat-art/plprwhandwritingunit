'use strict';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k),letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let key='A',seq=[],running=false,slow=false,raf=0,generation=0,voice=null;
const arg=new URL(location.href).searchParams.get('letter');if(arg?.length===1&&own(models,arg))key=arg.toUpperCase();
function shape(tag,a){const d=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))d.setAttribute(k,v);return d;}
function cancel(msg){if(voice){voice.pause();voice=null;}$('hear-pair').textContent='Hear both letters';generation++;running=false;cancelAnimationFrame(raf);$('watch').textContent='Watch both';if(msg)$('cue').textContent=msg;}
function ink(g,k,x){
 g.replaceChildren();g.removeAttribute('transform');
 const m=models[k],scale=58/(m.lines[3]-m.lines[1]);
 const out=m.strokes.map((s,i)=>({cue:s.cue||pairClip(k)?.english?.[i]?.caption||'Watch this stroke.',paths:(s.parts??[s.path]).map(v=>{
  if(typeof v==='string')return StrokeReview.attach(g,v,m.w);
  const [a,b,w,h]=v.dot,pt={x:a+w/2,y:b+h/2};const el=shape('ellipse',{cx:pt.x,cy:pt.y,rx:w/2,ry:h/2,stroke:'none',fill:'#172526'});g.append(el);return {el,n:0,pt};
 })}));
 const b=g.getBBox(),dx=x-(b.x+b.width/2)*scale,dy=164-m.lines[3]*scale;
 g.setAttribute('transform',`translate(${dx} ${dy}) scale(${scale})`);
 const screen=p=>({x:dx+p.x*scale,y:dy+p.y*scale});
 return {out,screen,height:m.lines[3]-m.lines[1],dot:screen({x:m.dot[0],y:m.dot[1]})};
}
function draw(t){
 const factor=slow?1.6:1,gap=210*factor;let cursor=seq[0].dot,tip='Watch the capital first.',at=t,lift=false;
 const start=r=>r?.paths.find(p=>p.n>0)?.start??r?.paths.find(p=>p.pt)?.pt;
 const end=r=>{const p=r?.paths.at(-1);return p?.n?p.end:p?.pt;};
 for(const [idx,r] of seq.entries()){
  if(at>=0&&idx===1)cursor=r.dot;
  for(const [i,s] of r.out.entries()){
   const total=s.paths.reduce((a,b)=>a+b.n,0),ink=StrokeReview.tempo(total,r.height)*factor;
   const z=at,a=end(s),b=start(r.out[i+1]);at-=ink+gap;
   if(z>=ink&&z<ink+gap&&a&&b&&Math.hypot(a.x-b.x,a.y-b.y)>1.2)lift=true;
   const p=Math.min(1,Math.max(0,z/ink));if(z>=0)tip=(idx===0?'Capital: ':'Lowercase: ')+s.cue;
   let remaining=p*total;
   for(const v of s.paths){
    const visible=v.n?Math.min(v.n,Math.max(0,remaining)):0;
    if(v.paint){const atp=v.paint(visible);if(atp)cursor=r.screen(atp);remaining-=visible;}else if(v.pt){v.el.style.visibility=p>=.65?'visible':'hidden';if(p>=.65)cursor=r.screen(v.pt);}
   }
  }
  at-=350;
 }
 $('point').style.visibility=lift?'hidden':'visible';
 $('point').setAttribute('cx',cursor.x);$('point').setAttribute('cy',cursor.y);
 if(t>=0&&$('cue').textContent!==tip)$('cue').textContent=tip;
 return at>=0;
}
function pairClip(letter){
 const d=study[letter];
 if(!d?.approvedExisting2E)return d&&{...d,src:'bilingual-audio/'+d.audio+'?v=20261216smooth1'};
 const legacy=typeof audioModels==='undefined'?null:audioModels[letter];
 if(!legacy)return null;
 const phases=pass=>legacy.beats.filter(b=>b.passName===pass&&b.segment!==null).map(b=>({startMs:b.startMs,endMs:b.endMs,caption:b.captions[0]}));
 return {src:'../'+legacy.recording,phaseMs:{english:legacy.clockMs.English,cantonese:legacy.clockMs.Cantonese,silent:legacy.clockMs.SilentCopy,end:legacy.clockMs.End},english:phases('en-GB'),cantonese:phases('yue-HK'),silent:phases('silent')};
}
function setup(ch,focus=false){
 cancel();key=ch;
 const url=new URL(location.href);url.searchParams.set('letter',key);history.replaceState(null,'',url);
 const sm=key.toLowerCase();$('big').textContent='Capital '+key;$('little').textContent='Lowercase '+sm;
 seq=[ink($('first'),key,164),ink($('second'),sm,396)];
 $('hear-pair').hidden=!(pairClip(key)&&pairClip(sm));
 const old=$('classic-pair-audio');if(old){old.hidden=!study[sm]?.approvedExisting2E;old.href='../2e-standard.html?letter='+encodeURIComponent(sm);}
 $('pairs').replaceChildren();
 for(const q of letters){
  const w=document.createElement('button');w.type='button';w.textContent=q+q.toLowerCase();w.setAttribute('aria-label',q+' and '+q.toLowerCase());w.setAttribute('aria-pressed',String(q===key));w.onclick=()=>setup(q,true);$('pairs').append(w);
 }
 draw(-1);$('cue').textContent='Watch the capital, then the lowercase letter.';
 if(focus)$('pairs').querySelector('button[aria-pressed=true]').focus();
}
$('watch').onclick=()=>{
 if(running){cancel('Stopped. Tap Watch both to replay.');return;}
 if(voice)cancel();
 running=true;const token=++generation,start=performance.now();$('watch').textContent='Stop';draw(-1);
 function tick(t){if(token!==generation)return;if(draw(t-start-220)){cancel('Look at both letters. Now copy the pair.');return;}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
};
$('slow').onclick=()=>{slow=!slow;$('slow').setAttribute('aria-pressed',String(slow));if(running){cancel();$('watch').click();}};
// Audio clock drives the active letter; the first letter stays visible while its partner animates.
function drawPairVoice(i,t,d){
 const phase=t>=d.phaseMs.silent?'silent':d.phaseMs.cantonese!==null&&t>=d.phaseMs.cantonese?'cantonese':'english';
 const bs=d[phase],side=seq[i],sheet=$('point').ownerSVGElement;
 sheet.dataset.phase=phase;sheet.dataset.case=i===0?'capital':'lowercase';
 let cursor=side.dot,hiding=false, caption=phase==='cantonese'?'Listen in Cantonese.':phase==='silent'?'Copy silently.':'Listen in English.';
 for(const [j,row] of side.out.entries()){
  const b=bs[j],z=Math.min(1,Math.max(0,(t-b.startMs)/(b.endMs-b.startMs)));let n=z*row.paths.reduce((a,v)=>a+v.n,0);
  if(t>=b.startMs&&phase!=='cantonese')caption=b.caption;
  if(t>=b.endMs&&bs[j+1]&&t<bs[j+1].startMs){
    const q=row.paths.at(-1),w=side.out[j+1]?.paths.find(p=>p.n);
    if(q?.end&&w?.start&&Math.hypot(q.end.x-w.start.x,q.end.y-w.start.y)>1.2)hiding=true;
  }
  for(const v of row.paths){
    if(v.paint){const a=Math.max(0,Math.min(v.n,n));const xy=v.paint(a);if(xy)cursor=side.screen(xy);n-=a;}
    else if(v.pt){v.el.style.visibility=z>=.65?'visible':'hidden';if(z>=.65)cursor=side.screen(v.pt);}
  }
 }
 const tip=(i===0?'Capital: ':'Lowercase: ')+caption;if($('cue').textContent!==tip)$('cue').textContent=tip;
 $('point').setAttribute('cx',cursor.x);$('point').setAttribute('cy',cursor.y);$('point').style.visibility=hiding?'hidden':'visible';
}
$('hear-pair').onclick=async()=>{
 if(voice){cancel('Stopped.');return;}
 cancel();draw(-1);const g=++generation;const clips=[pairClip(key),pairClip(key.toLowerCase())];
 if(clips.some(x=>!x))return;
 $('hear-pair').textContent='Stop';
 const a=new Audio();
 async function run(i){
  if(generation!==g)return;
  const d=clips[i];voice=a;a.src=d.src;
  a.onended=()=>{if(g!==generation||voice!==a)return;drawPairVoice(i,d.phaseMs.end,d);if(i===0){run(1);}else{cancel('Look at both letters. Now copy them.');}};
  a.onerror=()=>{if(g===generation)cancel('Audio could not play.');};
  function f(){if(g!==generation||voice!==a)return;drawPairVoice(i,a.currentTime*1000,d);raf=requestAnimationFrame(f);}
  try{await a.play();f();}catch{if(g===generation)cancel('Audio could not play.');}
 }
 run(0);
};
window.addEventListener('pagehide',()=>cancel());setup(key);
