'use strict';
const el=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
const p=new URLSearchParams(location.search), group=p.get('edition')==='long'?'long':'standard';
const key=p.get('book')||'', books=paperReview[group]||{};
const book=Object.hasOwn(books,key)?key:'', folio=Number(p.get('page'));
const data=book&&Number.isSafeInteger(folio)&&folio>0&&Object.hasOwn(books[book],folio)?books[book][folio]:null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');let row=0,idx=0,frame=0,stamp=0,voice=null,voiceInk=[],tokenInk=[],companionActive=false;
function make(tag,attrs={}){
 const s=document.createElementNS(ns,tag);
 for(const [a,x] of Object.entries(attrs))s.setAttribute(a,x);
 return s;
}
function normalized(m){const k=44/(m.lines[3]-m.lines[1]);return {k,dx:50-k*(m.centre??(m.v[2]>150?94:50)),dy:90-k*m.lines[3]};}
const numeric=Object.fromEntries(Object.values(exactNumberLessons).flatMap(b=>Object.values(b)).map(a=>{
 const xs=a.strokes.flatMap(s=>s.points.map(p=>p[0]));
 return [String(a.number),{centre:(Math.min(...xs)+Math.max(...xs))/2,extent:Math.max(...xs)-Math.min(...xs),v:[0,0,100,100],lines:[0,35.496,100,73.95],dot:a.strokes[0].points[0],w:a.strokes[0].width,strokes:a.strokes.map(s=>({path:s.points.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ')}))}];
}));
function ink(g,m){
 const n=normalized(m);g.replaceChildren();g.setAttribute('transform','translate('+n.dx+' '+n.dy+') scale('+n.k+')');
 return m.strokes.flatMap(q=>q.parts||[q.path]).filter(Boolean).map(x=>{
  let o;
  if(typeof x==='string')o=make('path',{d:x,fill:'none',stroke:'#142625','stroke-width':m.w,'stroke-linecap':'round','stroke-linejoin':'round'});
  else {const [a,b,w,h]=x.dot;o=make('ellipse',{cx:a+w/2,cy:b+h/2,rx:w/2,ry:h/2,fill:'#142625'});}
  g.append(o);return o;
 });
}
function hasVoice(){return Boolean(data?.bilingual&&typeof study!=='undefined'&&study[data.targets[idx]]);}
function pairTokens(){return data?.type==='shapes'?data.targets[idx].split(' '):[]}
function hasPairVoice(){const a=pairTokens();return a.length>1&&typeof study!=='undefined'&&a.every(c=>study[c]);}
function numberVoice(){return data?.numberVoice?.[data.targets[idx]]||null;}
function syncAudioControl(){
 if(!data?.numberVoice)return;
 el('play').textContent=numberVoice()?'▶ Watch and listen':'▶ Watch';
 el('silent').hidden=Boolean(numberVoice());
 delete el('board').dataset.phase;
}
function stop(){
 stamp++;if(frame){cancelAnimationFrame(frame);frame=0;}
 if(voice){voice.ontimeupdate=null;voice.pause();voice=null;}
 syncAudioControl();
 if(data?.bilingual){const recorded=hasVoice()||hasPairVoice()||numberVoice();el('play').textContent=recorded?'▶ Watch and listen':'▶ Watch';el('silent').hidden=Boolean(recorded);delete el('board').dataset.phase;}
}
async function playVoice(){
 if(voice){displayLetter(false);return;}
 displayLetter(false);
 const d=study[data.targets[idx]], elAudio=new Audio('letters/bilingual-audio/'+d.audio);
 voice=elAudio;const ticket=stamp;el('play').textContent='■ Stop';
 const shapes=voiceInk.map(es=>es.map(node=>({node,len:node.tagName==='path'?node.getTotalLength():0})));
 function draw(){
  if(ticket!==stamp||voice!==elAudio)return;
  const t=elAudio.currentTime*1000, phase=t>=d.phaseMs.silent?'silent':t>=d.phaseMs.cantonese?'cantonese':'english';
  el('board').dataset.phase=phase;
  if(!reduce.matches)for(const [i,parts] of shapes.entries()){
   const b=d[phase][i];
   if(!b)continue;
   const f=Math.max(0,Math.min(1,(t-b.startMs)/(b.endMs-b.startMs)));
   let left=f*parts.reduce((sum,p)=>sum+p.len,0);
   for(const {node,len} of parts){
    if(len){const inkLength=Math.max(0,Math.min(len,left));left-=inkLength;node.setAttribute('visibility',inkLength?'visible':'hidden');node.setAttribute('stroke-dasharray',len+' '+len);node.setAttribute('stroke-dashoffset',len-inkLength);}
    else node.setAttribute('visibility',f>=.65?'visible':'hidden');
   }
  }
  frame=requestAnimationFrame(draw);
 }
 elAudio.onended=()=>{if(ticket===stamp)displayLetter(false);};
 const failed=()=>{if(ticket===stamp){displayLetter(false);el('play').textContent='Try audio again';}};
 elAudio.onerror=failed;
 try{draw();await elAudio.play();}catch{failed();}
}
async function playPairVoice(){
 if(voice){displayLetter(false);return;}
 displayLetter(false);const tokens=pairTokens(), ticket=stamp;el('play').textContent='■ Stop';
 for(const groups of tokenInk)for(const parts of groups)for(const node of parts)node.setAttribute('visibility','hidden');
 function one(i){
  if(ticket!==stamp)return;
  if(i>=tokens.length){displayLetter(false);return;}
  const d=study[tokens[i]], player=new Audio('letters/bilingual-audio/'+d.audio);voice=player;
  const shapes=tokenInk[i].map(parts=>parts.map(node=>({node,len:node.tagName==='path'?node.getTotalLength():0})));
  function draw(){
   if(ticket!==stamp||voice!==player)return;
   const t=player.currentTime*1000,phase=t>=d.phaseMs.silent?'silent':t>=d.phaseMs.cantonese?'cantonese':'english';el('board').dataset.phase=phase;
   if(!reduce.matches)for(const [k,parts] of shapes.entries()){
    const b=d[phase][k];if(!b)continue;const f=Math.max(0,Math.min(1,(t-b.startMs)/(b.endMs-b.startMs)));let remain=f*parts.reduce((sum,z)=>sum+z.len,0);
    for(const {node,len} of parts){if(len){const v=Math.max(0,Math.min(len,remain));remain-=v;node.setAttribute('visibility',v?'visible':'hidden');node.setAttribute('stroke-dasharray',len+' '+len);node.setAttribute('stroke-dashoffset',len-v);}else node.setAttribute('visibility',f>=.65?'visible':'hidden');}
   }else for(const parts of shapes)for(const {node} of parts)node.setAttribute('visibility','visible');
   frame=requestAnimationFrame(draw);
  }
  player.onended=()=>{if(ticket!==stamp)return;cancelAnimationFrame(frame);for(const parts of shapes)for(const {node}of parts){node.setAttribute('visibility','visible');node.removeAttribute('stroke-dasharray');node.removeAttribute('stroke-dashoffset');}one(i+1);};
  player.onerror=()=>{if(ticket===stamp){displayLetter(false);el('play').textContent='Try audio again';}};
  draw();player.play().catch(player.onerror);
 }
 one(0);
}
function playNumberVoice(){
 if(voice){displayLetter(false);return;}
 displayLetter(true);
 const cue=numberVoice(), player=new Audio('bilingual-new/'+cue.audio), ticket=stamp;
 voice=player;el('play').textContent='■ Stop';el('board').dataset.phase='english';
 player.ontimeupdate=()=>{if(ticket===stamp)el('board').dataset.phase=cue.copyAt&&player.currentTime>=cue.copyAt?'english':player.currentTime>=cue.cantoneseAt?'cantonese':'english';};
 player.onended=()=>{if(ticket===stamp)displayLetter(false);};
 const fail=()=>{if(ticket===stamp){displayLetter(false);el('play').textContent='Try audio again';}};
 player.onerror=fail;
 player.play().catch(fail);
}
function displayLetter(play){
 stop();
 if(data.bridge){
  const a=data.bridge[idx],count=el('bridge-count'),word=el('bridge-word');
  count.hidden=false;count.src=a.quantity;count.alt=a.quantityAlt||('Place-value picture for '+data.targets[idx]);
  word.hidden=false;word.src=a.model;word.alt=a.word;
 }
 const img=el('model-context');
 const shapeArt=data.shapeArt?.[idx];
 img.hidden=!shapeArt;
 if(shapeArt)img.src=shapeArt;else img.removeAttribute('src');
 const char=data.targets[idx],compoundNumber=/^\d{2,3}$/.test(char)&&!numeric[char];
 const tokens=compoundNumber?[...char]:char.split(' '), ms=tokens.map(c=>models[c]||numeric[c]), n=normalized(ms[0]),a=[],start=el('start');
 const gap=data.closePair?53:compoundNumber?Math.max(...ms.slice(1).map((m,i)=>(normalized(m).k*m.extent+normalized(ms[i]).k*ms[i].extent)/2+11)):88;
 const board=el('board'),root=el('guide-ink'), width=100+gap*(tokens.length-1);
 if(data.countDots){
  let dots=el('model-quantity');
  if(!dots){dots=make('g',{id:'model-quantity',role:'img','aria-label':data.countDots+' counting dots'});board.append(dots);}
  dots.replaceChildren(...Array.from({length:data.countDots},(_,i)=>make('circle',{cx:data.countDots>6?width/2-36+(i%5)*18:data.countDots>3?30+(i%3)*20:50+(i-(data.countDots-1)/2)*20,cy:data.countDots>6?108+Math.floor(i/5)*17:data.countDots>3?108+Math.floor(i/3)*17:118,r:5,fill:'#193333'})));
 }
 
 board.setAttribute('viewBox','-16 -14 '+(width+32)+' 167');
 board.querySelector('rect').setAttribute('width',width);
 board.querySelector(':scope > path').setAttribute('d','M0 46H'+width+' M0 90H'+width);
 root.removeAttribute('transform');root.replaceChildren();tokenInk=[];
 ms.forEach((m,i)=>{const wrap=make('g',{transform:'translate('+(gap*i)+' 0)'});const g=make('g');root.append(wrap);wrap.append(g);const nodes=ink(g,m);a.push(...nodes);let j=0;tokenInk.push(m.strokes.map(q=>{const n=(q.parts||[q.path]).filter(Boolean).length;const v=nodes.slice(j,j+n);j+=n;return v;}));});
 if(hasVoice()){
  let i=0;
  voiceInk=ms[0].strokes.map(q=>{const size=(q.parts||[q.path]).filter(Boolean).length;const nodes=a.slice(i,i+size);i+=size;return nodes;});
 }
 start.setAttribute('cx',n.dx+n.k*ms[0].dot[0]);start.setAttribute('cy',n.dy+n.k*ms[0].dot[1]);board.setAttribute('aria-label','Formation of '+(data.closePair?tokens.join(''):char));
 document.querySelectorAll('#letters button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));updateReviewNav();
 if(hasPairVoice()){el('play').textContent='▶ Watch and listen';el('silent').hidden=true;}
 if((data.closePair||(data.optional4a||data.stopOnToggle))&&!hasVoice()&&!hasPairVoice()&&!numberVoice())el('play').textContent=play&&!reduce.matches?'■ Stop':'▶ Watch';
 if(!play||reduce.matches)return;
 const seq=a.map(p=>{const d=p.tagName==='path'?p.getTotalLength():0;if(d){p.setAttribute('stroke-dasharray',d+' '+d);p.setAttribute('stroke-dashoffset',d);}p.setAttribute('visibility','hidden');return {p,d,t:Math.max(330,d*7)};});
 const span=seq.reduce((m,q)=>m+q.t+105,550), begin=performance.now(), ticket=stamp;
 function draw(now){
  if(ticket!==stamp)return;const all=now-begin;const loops=data.once?1:3;let t=all>=span*loops?span:all%span;
  for(const e of seq){const pct=Math.max(0,Math.min(1,t/e.t));e.p.setAttribute('visibility',pct?'visible':'hidden');if(e.d)e.p.setAttribute('stroke-dashoffset',e.d*(1-pct));t-=e.t+105;}
  frame=all<span*loops?requestAnimationFrame(draw):0;if(!frame&&(data.closePair||(data.optional4a||data.stopOnToggle)))el('play').textContent='▶ Watch';
 }
 frame=requestAnimationFrame(draw);
}
function model(target){
 const holder=el('written'); holder.hidden=false; holder.replaceChildren();
 const w=16+[...target].reduce((s,c)=>s+(c===' '?34:([',','.','?','!'].includes(c)?36:63)),0);
 const d=make('svg',{viewBox:'0 -18 '+w+' 146',role:'img','aria-label':'Copy: '+target});holder.append(d);
 d.append(make('rect',{x:1,y:46,width:w-2,height:44,fill:'#f7e8ab'}),make('path',{d:'M1 46 H'+(w-1)+' M1 90 H'+(w-1),stroke:'#304439',fill:'none','stroke-width':1.7}));
 let x=4;for(const c of target){
  if(c===' '){x+=34;continue;}
  const out=make('g',{transform:'translate('+(x-18)+' 0)'});d.append(out);
  const m=models[c];if(m) {const g=make('g');out.append(g);ink(g,m);x+=63;}
  else if(c==='?'){out.append(make('path',{d:'M28 19 C31 2 57 4 61 21 C63 31 59 39 49 46 C43 50 44 61 44 64',fill:'none',stroke:'#142625','stroke-width':5.4,'stroke-linecap':'round'}),make('circle',{cx:44,cy:83,r:3.4,fill:'#142625'}));x+=36;}
  else {if(c==='!')out.append(make('path',{d:'M38 16 V68',stroke:'#142625','stroke-width':5.8,'stroke-linecap':'round'}));out.append(make('circle',{cx:38,cy:86,r:3.8,fill:'#142625'}));x+=36;}
 }
}
function glyphPicture(chars,title){
 const out=make('svg',{viewBox:'-7 -14 '+(chars.length*76+14)+' 145',role:'img','aria-label':title});
 out.append(make('rect',{x:1,y:46,width:chars.length*76-2,height:44,fill:'#f7e8ab'}),make('path',{d:'M1 46 H'+(chars.length*76-1)+' M1 90 H'+(chars.length*76-1),stroke:'#304439',fill:'none','stroke-width':1.7}));
 chars.forEach((letter,i)=>{const wrap=make('g',{transform:'translate('+(i*76-12)+' 0)'}),g=make('g');out.append(wrap);wrap.append(g);ink(g,models[letter]);});
 return out;
}
function drawCase(){
 const r=data.rows[row],cap=r.capital,small=r.choices[r.answer];
 el('case-prompt').replaceChildren(glyphPicture(r.showPair?[cap,small]:[cap],r.showPair?cap+' and '+small:'Capital '+cap));
 const list=el('case-choices');list.replaceChildren();el('case-status').textContent='';
 r.choices.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Small '+c);b.append(glyphPicture([c],'Small '+c));
 b.onclick=()=>{list.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&i===r.answer)));el('case-status').textContent=i===r.answer?'That’s the match.':'Look again. Try the other letter.';};
 list.append(b);
 });
 el('rows').hidden=data.rows.length<2;el('at').textContent=(row+1)+' / '+data.rows.length;el('previous').disabled=row===0;el('following').disabled=row===data.rows.length-1;updateReviewNav();
}
function drawRow(){
 const item=data.rows[row];el('picture').src=item.art;el('picture').alt='';
 if(data.type==='copy')model(item.text);
 el('rows').hidden=data.rows.length<2;el('at').textContent=(row+1)+' / '+data.rows.length;
 el('previous').disabled=row===0;el('following').disabled=row===data.rows.length-1;updateReviewNav();
}
function showCompanion(){
 stop();companionActive=true;const c=data.companion;el('model-view').hidden=true;el('picture-view').hidden=false;el('picture').src=c.art;el('picture').alt='';el('written').hidden=false;
 const img=document.createElement('img');img.src=c.model;img.alt=c.text;img.className='companion-model';el('written').replaceChildren(img);
 el('companion-watch').hidden=false;el('companion-back').hidden=false;el('instruction').textContent='Copy the word.';updateReviewNav();
 el('companion-watch').onclick=()=>{if(voice){stop();el('companion-watch').textContent='▶';img.classList.remove('focus-copy');return;}const player=new Audio('bilingual-new/'+c.pairedTrack),ticket=stamp;voice=player;el('companion-watch').textContent='■';player.ontimeupdate=()=>{if(ticket===stamp)img.classList.toggle('focus-copy',!!c.copyAt&&player.currentTime>=c.copyAt);};player.onended=()=>{if(ticket===stamp){stop();el('companion-watch').textContent='▶';img.classList.remove('focus-copy');}};player.onerror=()=>{if(ticket===stamp){stop();el('companion-watch').textContent='▶';}};player.play().catch(player.onerror);};
 el('companion-back').onclick=()=>{stop();companionActive=false;el('picture-view').hidden=true;el('companion-watch').hidden=true;el('companion-back').hidden=true;el('model-view').hidden=false;el('instruction').textContent=data.instruction;displayLetter(false);};
}
const q=new URLSearchParams({book,edition:group,page:String(folio),picker:'1'});
if(book)el('back').href='./index.html?'+q.toString();
if(!data){el('missing').hidden=false;}else{
 el('ref').textContent=book.toUpperCase()+' · '+folio;el('instruction').textContent=data.instruction;
 if(data.type==='shapes'){
  el('model-view').hidden=false;
  if(data.companion){el('companion').hidden=false;el('companion').onclick=showCompanion;}
  if(data.bilingual){el('silent').hidden=true;if(data.targets.length===1&&!data.keepInstruction)el('instruction').textContent='Watch the letter.';}
  if(data.count){const g=el('quantity');g.hidden=false;g.setAttribute('aria-label',data.count+' dots');for(let i=0;i<data.count;i++)g.append(make('circle',{cx:13+23*(i%5),cy:11+20*(Math.floor(i/5)),r:6.3,fill:'#143c38'}));}
  data.targets.forEach((c,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=data.closePair?c.replaceAll(' ',''):c;
   b.setAttribute('aria-label',(data.bilingual||data.numberVoice||data.closePair?'Choose ':'Watch ')+(data.closePair?c.replaceAll(' ',''):c));b.onclick=()=>{idx=i;displayLetter(!data.bilingual&&!data.numberVoice&&!data.closePair);};el('letters').append(b);
  });
  el('play').onclick=()=>hasVoice()?playVoice():hasPairVoice()?playPairVoice():numberVoice()?playNumberVoice():(data.closePair||(data.optional4a||data.stopOnToggle))?displayLetter(!frame):displayLetter(true);displayLetter(false);
 }else if(data.type==='paper'){el('silent').hidden=true;
 }else if(data.type==='sign'){
  const sign=el('sign-view'), label=el('sign-copy'), img=el('sign-img'), play=el('sign-watch');
  const draw=()=>{
   const r=data.rows[row];label.textContent=r.copy;label.classList.remove('focus-copy');
   const ink=el('sign-copy-ink');ink.hidden=!r.model;ink.classList.remove('focus-copy');
   label.hidden=!!r.model; if(r.model){ink.src=r.model;ink.alt=r.copy;}else ink.removeAttribute('src');
   sign.classList.toggle('code-model',!!r.code);img.src=r.art;img.alt=r.pictureAlt||(r.code?'Printed code: '+r.copy:'Printed practice sign for '+r.en);
   if(r.code){label.hidden=true;ink.hidden=true;}
   img.classList.remove('focus-copy');
   el('rows').hidden=data.rows.length<2;el('at').textContent=(row+1)+' / '+data.rows.length;
   el('previous').disabled=row===0;el('following').disabled=row===data.rows.length-1;updateReviewNav();
  };
  play.onclick=()=>{const focus=data.rows[row].code?img:label.hidden?el('sign-copy-ink'):label;focus.classList.remove('focus-copy');void focus.offsetWidth;focus.classList.add('focus-copy');};
  el('previous').onclick=()=>{row--;draw();};el('following').onclick=()=>{row++;draw();};
  sign.hidden=false;draw();
 }else if(data.type==='case'){
  el('case-view').hidden=false;drawCase();el('previous').onclick=()=>{row--;drawCase();};el('following').onclick=()=>{row++;drawCase();};
 }else if(data.type==='copy'||data.type==='choice'){
  el('picture-view').hidden=false;drawRow();
  el('previous').onclick=()=>{row--;drawRow();};el('following').onclick=()=>{row++;drawRow();};
  if(data.type==='choice'){
   el('prompt').hidden=false;el('prompt').textContent=data.question;el('choices').hidden=false;
   data.choices.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>{
    el('choices').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&i===data.answer)));el('status').textContent=i===data.answer?'Copy from the model.':'Look again. Try the other choice.';
    if(i===data.answer){b.setAttribute('aria-pressed','true');const r=data.rows[0];if(r.model){const h=el('written'),img=document.createElement('img');img.src=r.model;img.alt=r.modelAlt||r.text;img.style.cssText='display:block;max-height:86px;max-width:100%;margin:auto';h.replaceChildren(img);h.hidden=false;}else model(r.text);}else el('written').hidden=true;
   };el('choices').append(b);});
  }
 }
}
function updateReviewNav(){
 if(!data)return;
 const seq=reviewNav27[group]?.[book]||[], pos=seq.indexOf(folio);
 let prev=pos>0,next=pos>=0&&pos<seq.length-1;
 if(data.type==='shapes'){prev=prev||idx>0||companionActive;next=next||(!companionActive&&(idx<data.targets.length-1||!!data.companion));}
 else if(data.rows?.length>1){prev=prev||row>0;next=next||row<data.rows.length-1;}
 el('nav-prev').disabled=!prev;el('nav-next').disabled=!next;
}
function stepReview(d){
 if(!data)return;
 if(companionActive&&d<0){el('companion-back').click();return;}
 if(!companionActive&&data.type==='shapes'){
  const t=idx+d;
  if(t>=0&&t<data.targets.length){idx=t;displayLetter(false);return;}
  if(d>0&&data.companion){showCompanion();return;}
 }
 if(data.rows?.length>1&&data.type!=='shapes'){
  const t=row+d;if(t>=0&&t<data.rows.length){el(d>0?'following':'previous').click();return;}
 }
 const seq=reviewNav27[group]?.[book]||[],n=seq[seq.indexOf(folio)+d];
 if(n){const u=new URL('index.html',location.href);u.searchParams.set('edition',group);u.searchParams.set('book',book);u.searchParams.set('page',n);location.assign(u.href);}
}
el('nav-prev').onclick=()=>stepReview(-1);el('nav-next').onclick=()=>stepReview(1);updateReviewNav();
window.addEventListener('pagehide',stop);
