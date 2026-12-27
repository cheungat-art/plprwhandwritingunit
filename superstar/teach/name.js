'use strict';
const el=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
const books=/^(?:1[a-j]|2[a-i]|3a|4a)$/, params=new URLSearchParams(location.search);
const given=params.get('book')?.toLowerCase(), book=books.test(given||'')&&given!=='2j'?given:'1a';
const style=params.get('style');
const lines=style==='lines'||style!=='boxes'&&(book==='3a'||book[0]==='2'&&'defghi'.includes(book[1]));
const printedPage=/^[1-9]\d{0,2}$/.test(params.get('page')||'')?params.get('page'):'';
el('where').textContent='Book '+book.toUpperCase()+(printedPage?' · '+printedPage:'');
el('activities').href='./index.html?book='+book+'&picker=1'+(printedPage?'&page='+printedPage:'')+(params.get('edition')==='long'?'&edition=long':'');
el('row').classList.toggle('lines',lines);
let chars=[],page=0,index=-1,frame=0,seq=0;
const cue=el('tip'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
function create(tag,attrs){const s=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))s.setAttribute(k,v);return s;}
const view='-12 -18 124 179';
function norm(m){
 const k=44/(m.lines[3]-m.lines[1]),cx=(m.v[2]>150?94:50);
 return {k,dx:50-k*cx,dy:90-k*m.lines[3]};
}
function guides(g,m){g.replaceChildren();if(!lines)return;
 g.append(create('rect',{x:4,y:46,width:92,height:44,fill:'#f7e8ab'}));
 for(const y of [46,90])g.append(create('path',{d:'M4 '+y+' H96',fill:'none',stroke:'#243634','stroke-width':y===46?1:1.6}));
}
function makeInk(g,m){
 const {k,dx,dy}=norm(m);g.replaceChildren();g.setAttribute('transform','translate('+dx+' '+dy+') scale('+k+')');
 return m.strokes.flatMap(s=>s.parts||[s.path]).filter(Boolean).map(x=>{
  let p;if(typeof x==='string')p=create('path',{d:x,stroke:'#142625','stroke-width':m.w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
  else {const [x0,y,w,h]=x.dot;p=create('ellipse',{cx:x0+w/2,cy:y+h/2,rx:w/2,ry:h/2,fill:'#142625'});}
  g.append(p);return p;
 });
}
function stop(){seq++;if(frame){cancelAnimationFrame(frame);frame=0;}}
function watch(active=true){
 stop();const m=models[chars[index]];if(!m)return;el('watch').hidden=false;
 const ink=makeInk(el('strokes'),m);guides(el('guide'),m);
 const dot=el('dot');const {k,dx,dy}=norm(m);dot.setAttribute('cx',dx+k*m.dot[0]);dot.setAttribute('cy',dy+k*m.dot[1]);dot.setAttribute('fill','#a54a10');dot.setAttribute('visibility','visible');
 el('big').setAttribute('aria-label','How to form '+chars[index]);
 if(!active||reduce.matches)return;
 const measured=ink.map(p=>{const length=p.tagName==='path'?p.getTotalLength():0;if(length){p.setAttribute('stroke-dasharray',length+' '+length);p.setAttribute('stroke-dashoffset',length);}p.setAttribute('visibility','hidden');return {p,length,time:Math.max(400,9*length)};});
 const span=measured.reduce((a,p)=>a+p.time+130,0)+450,start=performance.now(),ticket=seq;
 function draw(now){
  if(ticket!==seq)return;const total=now-start;let elapsed=total>=span*3?span:total%span;
  for(const {p,length,time} of measured){
   const x=Math.max(0,Math.min(1,elapsed/time));p.setAttribute('visibility',x>0?'visible':'hidden');p.setAttribute('stroke-dashoffset',length*(1-x));elapsed-=time+130;
  }
  frame=total<span*3?requestAnimationFrame(draw):0;
 }
 frame=requestAnimationFrame(draw);
}
function modelRow(){
 const row=el('row');row.replaceChildren();
 chars.slice(page*10,page*10+10).forEach((c,n)=>{
  const i=page*10+n;
  if(c===' '){const s=document.createElement('span');s.className='space';s.setAttribute('aria-hidden','true');row.append(s);return;}
  const m=models[c];if(!m){const s=document.createElement('span');s.className='token sign';s.textContent=c;row.append(s);return;}
  const b=document.createElement('button'); b.type='button';b.className='token';b.setAttribute('aria-label','Watch '+c+' at position '+(i+1));b.setAttribute('aria-pressed',String(i===index));
  const svg=create('svg',{viewBox:view,'aria-hidden':'true'}),g=create('g',{});guides(g,m);svg.append(g);const a=create('g',{});makeInk(a,m);svg.append(a);b.append(svg);
  b.onclick=()=>{index=i;row.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));watch();};row.append(b);
 });
 const many=chars.length>10;
 el('move').hidden=!many;el('number').textContent=(page+1)+' / '+Math.ceil(chars.length/10);
 el('previous').disabled=page===0;el('following').disabled=(page+1)*10>=chars.length;
}
function reset(){stop();chars=[];page=0;index=-1;el('example').value='';el('watch').hidden=true;el('strokes').replaceChildren();modelRow();cue.textContent='Type an example, then tap a letter.';}
function update(){
 stop();index=-1;page=0;el('watch').hidden=true;el('strokes').replaceChildren();
 const raw=el('example').value.trim();
 if(/[^A-Za-z '\u2019-]/.test(raw)){
  chars=[];cue.textContent='Use English letters, spaces, an apostrophe or a hyphen.';modelRow();return;
 }
 const clean=raw.replace(/ +/g,' ');
 if(clean.length>30){chars=[];cue.textContent='This demo can show examples up to 30 characters.';modelRow();return;}
 chars=[...(lines?clean:clean.toUpperCase())];
 cue.textContent=chars.length?'Tap a letter. Copy it on paper.':'Type an example, then tap a letter.';modelRow();
}
el('example').addEventListener('input',update);
el('example').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur();}});
el('clear').onclick=()=>{reset();el('example').focus();};
el('replay').onclick=()=>watch();
function move(d){stop();page+=d;index=-1;el('watch').hidden=true;el('strokes').replaceChildren();modelRow();}
el('previous').onclick=()=>move(-1);el('following').onclick=()=>move(1);
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset();});
reset();
