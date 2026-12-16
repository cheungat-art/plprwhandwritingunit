'use strict';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k),letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let key='A',seq=[],running=false,slow=false,raf=0,generation=0;
const arg=new URL(location.href).searchParams.get('letter');if(arg?.length===1&&own(models,arg))key=arg.toUpperCase();
function shape(tag,a){const d=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))d.setAttribute(k,v);return d;}
function cancel(msg){generation++;running=false;cancelAnimationFrame(raf);$('watch').textContent='Watch both';if(msg)$('cue').textContent=msg;}
function ink(g,k,x){
 g.replaceChildren();g.removeAttribute('transform');
 const m=models[k],scale=58/(m.lines[3]-m.lines[1]);
 const out=m.strokes.map(s=>({cue:s.cue,paths:(s.parts??[s.path]).map(v=>{
  if(typeof v==='string'){const el=shape('path',{d:v,'stroke-width':m.w});g.append(el);const n=el.getTotalLength();el.style.strokeDasharray=n+' '+n;return {el,n};}
  const [a,b,w,h]=v.dot,pt={x:a+w/2,y:b+h/2};const el=shape('ellipse',{cx:pt.x,cy:pt.y,rx:w/2,ry:h/2,stroke:'none',fill:'#172526'});g.append(el);return {el,n:0,pt};
 })}));
 const b=g.getBBox(),dx=x-(b.x+b.width/2)*scale,dy=164-m.lines[3]*scale;
 g.setAttribute('transform',`translate(${dx} ${dy}) scale(${scale})`);
 const screen=p=>({x:dx+p.x*scale,y:dy+p.y*scale});
 return {out,screen,dot:screen({x:m.dot[0],y:m.dot[1]})};
}
function draw(t){
 const span=slow?1450:955,beat=span-170;let cursor=seq[0].dot,tip='Watch the capital first.',at=t,lift=false;
 const start=r=>r?.paths.find(p=>p.n>0)?.el.getPointAtLength(0)??r?.paths.find(p=>p.pt)?.pt;
 const end=r=>{const p=r?.paths.at(-1);return p?.n?p.el.getPointAtLength(p.n):p?.pt;};
 for(const [idx,r] of seq.entries()){
  if(at>=0&&idx===1)cursor=r.dot;
  for(const [i,s] of r.out.entries()){
   const z=at-i*span,a=end(s),b=start(r.out[i+1]);
   if(z>=beat&&z<span&&a&&b&&Math.hypot(a.x-b.x,a.y-b.y)>1.2)lift=true;
   const p=Math.min(1,Math.max(0,z/beat));if(z>=0)tip=(idx===0?'Capital: ':'Lowercase: ')+s.cue;
   let remaining=p*s.paths.reduce((a,b)=>a+b.n,0);
   for(const {el,n,pt} of s.paths){
    const visible=n?Math.min(n,Math.max(0,remaining)):0;
    el.style.visibility=(n?visible>0:p>=.65)?'visible':'hidden';
    if(n){el.style.strokeDashoffset=String(n-visible);if(visible>0)cursor=r.screen(el.getPointAtLength(visible));remaining-=visible;}
    else if(pt&&p>=.65)cursor=r.screen(pt);
   }
  }
  at-=r.out.length*span+350;
 }
 $('point').style.visibility=lift?'hidden':'visible';
 $('point').setAttribute('cx',cursor.x);$('point').setAttribute('cy',cursor.y);
 if(t>=0&&$('cue').textContent!==tip)$('cue').textContent=tip;
 return at>=0;
}
function setup(ch,focus=false){
 cancel();key=ch;
 const url=new URL(location.href);url.searchParams.set('letter',key);history.replaceState(null,'',url);
 const sm=key.toLowerCase();$('big').textContent='Capital '+key;$('little').textContent='Lowercase '+sm;
 seq=[ink($('first'),key,164),ink($('second'),sm,396)];
 $('pairs').replaceChildren();
 for(const q of letters){
  const w=document.createElement('button');w.type='button';w.textContent=q+q.toLowerCase();w.setAttribute('aria-label',q+' and '+q.toLowerCase());w.setAttribute('aria-pressed',String(q===key));w.onclick=()=>setup(q,true);$('pairs').append(w);
 }
 draw(-1);$('cue').textContent='Watch the capital, then the lowercase letter.';
 if(focus)$('pairs').querySelector('button[aria-pressed=true]').focus();
}
$('watch').onclick=()=>{
 if(running){cancel('Stopped. Tap Watch both to replay.');return;}
 running=true;const token=++generation,start=performance.now();$('watch').textContent='Stop';draw(-1);
 function tick(t){if(token!==generation)return;if(draw(t-start-220)){cancel('Look at both letters. Now copy the pair.');return;}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
};
$('slow').onclick=()=>{slow=!slow;$('slow').setAttribute('aria-pressed',String(slow));if(running){cancel();$('watch').click();}};
window.addEventListener('pagehide',()=>cancel());setup(key);
