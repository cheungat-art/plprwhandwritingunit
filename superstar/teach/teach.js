'use strict';
const get=id=>document.getElementById(id), params=new URLSearchParams(location.search);
let group=params.get('edition')==='long'||(!params.has('edition')&&!params.has('book'))?'long':'standard', versions=teaching[group];
const first=group==='long'?'3j':Object.keys(versions)[0];
const badEdition=params.has('edition')&&!['standard','long'].includes(params.get('edition'));
const duplicateKey=['book','edition','page','row'].some(k=>params.getAll(k).length>1);
let badBook=badEdition||duplicateKey||(!params.has('book')&&(params.has('page')||params.has('row')))||(params.has('book')&&!Object.hasOwn(versions,params.get('book')));let edition=Object.hasOwn(versions,params.get('book'))?params.get('book'):first;
let book=versions[edition], list=Object.keys(book.lessons).map(Number).sort((a,b)=>a-b);
const rawPage=params.get('page'), validPage=rawPage===null||(/^[1-9]\d*$/.test(rawPage)&&Number.isSafeInteger(Number(rawPage)));
let folio=badBook||!validPage?-1:(rawPage===null?list.find(n=>book.lessons[n]?.mode!=='name')||list[0]||0:Number(rawPage)), selected=Math.max(0,(Number(params.get('row'))||1)-1), audio=null, stamp=0, marks=[];
const pickerRequested=params.get('picker')==='1';
let badRow=false;
const lessonAt=(n)=>book.lessons[n];
const exactSignCueTracks=new Set(['original-hk-boys-copy-v1-abbc2816.mp3','original-hk-girls-copy-v1-0b849851.mp3','original-hk-emergency-copy-v1-29a6bf43.mp3','original-hk-capacity-copy-v1-d26f2aa9.mp3','original-wet-floor-copy-model2-7680fe5e.mp3','original-vocab-002-741ca6be.mp3']);
function recorded(r){return !!(r&&!r.silent&&(r.track||r.pairedTrack));}
if(params.has('row')){
 const rows=lessonAt(folio)?.rows||[],wanted=Number(params.get('row'));
 const i=params.has('page')&&/^[1-9]\d*$/.test(params.get('row'))&&Number.isSafeInteger(wanted)?rows.findIndex((r,n)=>(r.row||n+1)===wanted):-1;
 if(i<0)badRow=true;else selected=i;
}
function letterURL(glyph){const u=new URL('letters/index.html',location.href);u.searchParams.set('letter',glyph);u.searchParams.set('book',edition);u.searchParams.set('edition',group);u.searchParams.set('page',folio);return u;}
function reviewURL(a){const u=new URL(a.mode==='name'?'name.html':a.mode==='teacherCheck'?'5k-check.html':'review.html',location.href);u.searchParams.set('book',edition);u.searchParams.set('edition',group);u.searchParams.set('page',folio);if(a.mode==='name'&&a.style)u.searchParams.set('style',a.style);return u;}
const formationBase='https://cheungat-art.github.io/plprwhandwritingunit/superstar/letter-practice/';
function state(msg){get('playState').textContent=msg;}
let numberAudio=null,markFrame=null;
const legacyTwoName={audio:'REC121-cy-first-take.mp3',cantoneseAt:1.4688};
function markNumberName(a){
 if(a?.type!=='mark')return null;
 return a.numberName||(edition==='3k'&&folio===4&&a.number===2?legacyTwoName:null);
}
function stopNumberName(){
 if(numberAudio){numberAudio.pause();numberAudio=null;}
 get('hear-number-name').innerHTML='<span aria-hidden="true">🔊</span> Number name';
}
function stop(){if(markFrame!==null){cancelAnimationFrame(markFrame);markFrame=null;}stopNumberName();readinessPlayer.stop(true);stamp++;if(audio){audio.pause();audio=null;}get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch and listen';}
function art(i){const z=lessonAt(folio)?.rows?.[i];const path=z?(z.activityArt||learnerArt[group+':'+edition+':'+folio+':'+(z.row||i+1)]):null;const target=get('example-art');get('speech').dataset.wide=String(!!z&&(z.text.length>=20||z.text.includes('\n')));get('speech').dataset.multiline=String(!!z&&z.text.includes('\n'));
 target.hidden=!path;if(path)target.src=path;else target.removeAttribute('src');
 const panels=get('example-panels'), collection=path&&artPanels27[path], lineCount=z?.text.split('\n').length||0;
 panels.replaceChildren();const active=!!collection&&collection.cuts.length===lineCount+1;
 get('speech').dataset.panels=String(active);
 if(active){panels.style.setProperty('--panel-count',lineCount);for(let n=0;n<lineCount;n++){
  const start=collection.cuts[n],end=collection.cuts[n+1],fraction=end-start;
  const cell=document.createElement('div'),crop=document.createElement('div');
  cell.className='art-panel-cell';crop.className='art-panel-crop';
  crop.style.setProperty('--panel-aspect',(fraction*collection.width/collection.height).toFixed(4));
  crop.style.backgroundImage='url("'+path+'")';
  crop.style.backgroundSize=(100/fraction).toFixed(4)+'% 100%';
  crop.style.backgroundPosition=(start/(1-fraction)*100).toFixed(4)+'% 50%';
  cell.append(crop);panels.append(cell);
 }} }
function mark(i){art(i<0?selected:i);get('practice').dataset.row=i;marks.forEach((p,n)=>p.dataset.active=String(i===n));}
function render(){
 stop();state('');marks=[];const a=badRow?null:lessonAt(folio)||null;const at=badBook?-1:list.indexOf(folio);
 get('hear').hidden=false;
 get('hear-number-name').hidden=!markNumberName(a);
 const count=a?.rows?.length||0;selected=Math.max(0,Math.min(selected,count-1));
 get('ref').textContent=(folio<0?'':book.name)+(folio>0?' · '+folio:'')+(count>1?' · '+(selected+1)+'/'+count:'');
 get('letter').hidden=!['letter','match','review'].includes(a?.type);get('speech').hidden=!['listen','mark'].includes(a?.type);readinessPlayer.set(a?.type==='mark'?a:null);get('targets').hidden=a?.type!=='listen';if(a?.type!=='listen'){get('example-art').hidden=true;get('example-art').removeAttribute('src');}get('missing').hidden=!!a&&a.type!=='paper';
 get('choices').hidden=false;get('choose').hidden=false;
 const paperOnly=!badBook&&((group==='long'&&edition==='3k'&&folio===41)||(group==='standard'&&edition==='5k'&&folio>=42&&folio<=47)||(group==='long'&&edition==='1f'&&[7,10,17].includes(folio))||(group==='long'&&edition==='1c'&&[29,30,31,35,36].includes(folio))||(group==='long'&&edition==='2f'&&[16,18].includes(folio))||(group==='long'&&edition==='2a'&&[16,24].includes(folio))||(group==='long'&&edition==='2b'&&[16,24].includes(folio))||(group==='long'&&edition==='2c'&&[17,24,42].includes(folio))||(group==='long'&&edition==='1j'&&[22,23].includes(folio))||(group==='long'&&edition==='1i'&&[21,22].includes(folio))||(group==='long'&&edition==='1e'&&[21,22].includes(folio))||(group==='long'&&edition==='1g'&&[21,22].includes(folio))||(group==='long'&&edition==='1d'&&[22,23].includes(folio)));
 get('missingText').textContent=folio<0?'This booklet link doesn’t match a teaching activity.':a?.type==='paper'?'Copy your name in your printed booklet.':paperOnly?'Do this check in your printed booklet.':badRow?'The recording for this line isn’t ready yet.':folio?'No teaching activity for this page yet.':'Teaching activities for this booklet aren’t ready yet.';
 get('prev').disabled=badBook||folio<0||selected<1&&at<=0;get('next').disabled=badBook||folio<0||selected>=count-1&&(at<0||at>=list.length-1);
 if(a?.type==='letter'||a?.type==='match'){get('glyph').textContent=a.glyph;get('watch').href=a.type==='match'?'match.html':letterURL(a.glyph).href;get('watch').textContent=a.type==='match'?'Match letters':'▶ Watch';get('watch').setAttribute('aria-label',a.type==='match'?'Match letters':'Watch letter formation');}else if(a?.type==='review'){get('glyph').textContent=a.glyph;get('watch').href=reviewURL(a);get('watch').textContent=a.mode==='name'?'Practise a name':a.mode==='teacherCheck'?'Open handwriting check':'Open copy activity';get('watch').setAttribute('aria-label',get('watch').textContent);}
 if(a?.type==='mark'&&!a.markNarration){get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch';state('Silent demonstration');}
 if(a?.type==='listen'){
  const root=get('targets');root.replaceChildren();
  a.rows.forEach((r,i)=>{const t=document.createElement('p');t.className='target';if(r.pencil)t.classList.add('copy-with-pencil');if(r.model){const im=document.createElement('img');im.src=r.model;im.alt=r.text;im.className='visible-copy-model';t.append(im);}else t.textContent=r.text;t.hidden=i!==selected;root.append(t);marks.push(t);});
  if(!recorded(a.rows[selected])){if(a.rows[selected].silentWatch)get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch';else get('hear').hidden=true;state(a.rows[selected].silentWatch?'Audio not yet available.':'Copy this in your booklet. Audio not yet available.');}
  mark(-1);
 }
}
function navigate(n,open=true,row=0){folio=n;selected=row;badRow=false;const a=lessonAt(folio);if(open&&a?.type==='letter'){location.assign(letterURL(a.glyph));return;}if(open&&a?.type==='match'){location.assign('match.html');return;}if(open&&a?.type==='review'){location.assign(reviewURL(a));return;}const u=new URL(location.href);u.searchParams.delete('picker');const physical=a?.rows?.[row]?.row||row+1;if(physical>1)u.searchParams.set('row',physical);else u.searchParams.delete('row');u.searchParams.set('edition',group);u.searchParams.set('book',edition);u.searchParams.set('page',folio);if(group==='long'&&edition==='4c'&&folio===11)u.searchParams.set('rev','4c-paired');else u.searchParams.delete('rev');if(location.protocol!=='file:')history.replaceState(null,'',u);render();}
function choose(){
 get('edition-choice').value=group;
 const names=get('name-demo');
 names.hidden=group!=='standard'||!(/^(?:1[a-j]|2[a-i])$/).test(edition);
 names.href='name.html?book='+edition;
 const select=get('book-choice');select.replaceChildren();
 for(const [k,d] of Object.entries(versions)){const o=document.createElement('option');o.value=k;o.textContent=d.name;select.append(o);}select.value=edition;
 const q=get('options');q.replaceChildren();for(const n of list){const x=document.createElement('button');x.textContent='Page '+n;x.onclick=()=>{badBook=false;get('menu').close();navigate(n);get('practice').focus();};q.append(x);}
 if(!get('menu').open)get('menu').showModal();
}
function playMark(cue){
 const btn=get('hear'), board=get('marks-board');
 const finish=(message)=>{
  if(markFrame!==null){cancelAnimationFrame(markFrame);markFrame=null;}
  stamp++;if(audio){audio.pause();audio=null;}
  readinessPlayer.finish();board.dataset.phase='complete';board.dataset.progress='1';
  btn.innerHTML='<span aria-hidden="true">▶</span> Watch and listen';state(message);
 };
 if(audio){finish('Now try it.');return;}
 const p=new Audio(new URL('bilingual-new/'+cue.clip,location.href));
 audio=p;const current=++stamp;
 btn.innerHTML='<span aria-hidden="true">■</span> Stop';
 function renderMark(){
  if(current!==stamp||audio!==p)return;
  const isCY=p.currentTime>=cue.cyAt,time=p.currentTime-(isCY?cue.cyAt:0),slots=isCY?cue.cy:cue.en;
  let progress=0;
  for(const [start,from,end,to] of slots){
   if(time<start)break;
   if(time<end){progress=from+(to-from)*(time-start)/(end-start);break;}
   progress=to;
  }
  const lang=isCY?'Cantonese':'English';
  if(board.dataset.phase!==lang){get('speech').dataset.lang=isCY?'yue-HK':'en-GB';state(lang);}
  readinessPlayer.seekNarration(progress,lang);
  markFrame=requestAnimationFrame(renderMark);
 }
 const done=()=>{if(current===stamp&&audio===p)finish('Now try it.');};
 const fail=()=>{if(current===stamp&&audio===p)finish('Audio didn’t load. Tap to try again.');};
 p.onended=done;p.onerror=fail;renderMark();p.play().catch(fail);
}
async function play(){
 const a=badRow?null:lessonAt(folio),r=a?.rows?.[selected];
 if(a?.type==='mark'){
  stopNumberName();
  if(a.markNarration){playMark(a.markNarration);return;}
  if(readinessPlayer.active()){readinessPlayer.finish();get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch';state('Now try it.');return;}
  get('hear').innerHTML='<span aria-hidden="true">■</span> Stop';
  state('Silent demonstration');
  readinessPlayer.play(()=>{get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch';});return;
 }
 if(r?.silentWatch&&!recorded(r)){mark(selected);state('Copy this in your booklet. Audio not yet available.');return;}
 if(!recorded(r))return;
 if(audio){stop();state('');mark(-1);return;}
 const w=r.pairedTrack?new URL('bilingual-new/'+r.pairedTrack,location.href):new URL('vocab/'+r.track,formationBase);
 const p=new Audio(w);audio=p;const current=++stamp;
 const exactSignCue=Boolean(r.copyAt&&(r.highlightAtCopy||exactSignCueTracks.has(r.pairedTrack)));let cueLit=false;
 get('hear').innerHTML='<span aria-hidden="true">■</span> Stop';document.getElementById('speech').dataset.lang='en-GB';state('English');mark(exactSignCue?-1:selected);
 const update=()=>{if(current!==stamp)return;const at=p.currentTime;
 if(exactSignCue&&cueLit!==(at>=r.copyAt)){cueLit=!cueLit;mark(cueLit?selected:-1);}
 if(r.copyAt&&at>=r.copyAt){state('Copy this');get('speech').dataset.lang='en-GB';}
 else if(at>=r.cantoneseAt){state('Cantonese');get('speech').dataset.lang='yue-HK';}
 else {state('English');get('speech').dataset.lang='en-GB';}
 };
 p.ontimeupdate=update;
 p.onended=()=>{if(current!==stamp)return;stop();state('Copy this');mark(exactSignCue?-1:selected);};
 const fail=()=>{if(current!==stamp)return;stop();state('Audio didn’t load. Tap Watch and listen to try again.');mark(-1);};
 p.onerror=fail;try{await p.play();}catch{fail();}
}
function selectBook(k){badBook=false;edition=k;book=versions[k];list=Object.keys(book.lessons).map(Number).sort((a,b)=>a-b);navigate(list[0]||0,false);choose();}
get('edition-choice').onchange=()=>{group=get('edition-choice').value;versions=teaching[group];selectBook(Object.hasOwn(versions,edition)?edition:Object.keys(versions)[0]);};
get('book-choice').onchange=()=>selectBook(get('book-choice').value);
get('hear-number-name').onclick=async()=>{
 const cue=!badRow&&markNumberName(lessonAt(folio));
 if(!cue||get('hear-number-name').hidden)return;
 if(numberAudio){stopNumberName();state('Silent demonstration');return;}
 stop();get('hear').innerHTML='<span aria-hidden="true">▶</span> Watch';
 const p=new Audio(new URL('bilingual-new/'+cue.audio,location.href));
 numberAudio=p;
 get('hear-number-name').innerHTML='<span aria-hidden="true">■</span> Stop audio';
 state('English number name');
 const finish=()=>{if(p!==numberAudio)return;stopNumberName();state('Silent demonstration');};
 p.ontimeupdate=()=>{if(p===numberAudio)state(p.currentTime>=cue.cantoneseAt?'Cantonese number name':'English number name');};
 p.onended=finish;p.onerror=()=>{finish();state('Number name audio did not load.');};
 try{await p.play();}catch{finish();state('Number name audio did not load.');}
};
get('hear').onclick=play;get('choose').onclick=choose;get('choices').onclick=choose;
function step(d){
 const count=lessonAt(folio)?.rows?.length||0,t=selected+d;
 if(0<=t&&t<count){navigate(folio,false,t);return;}
 const n=list[list.indexOf(folio)+d];
 if(n&&!badBook)navigate(n,true,d<0?Math.max(0,(book.lessons[n]?.rows?.length||0)-1):0);
}
get('prev').onclick=()=>step(-1);get('next').onclick=()=>step(1);
window.addEventListener('pagehide',stop);
const lesson=badRow?null:lessonAt(folio);if(!pickerRequested&&lesson?.type==='letter'){location.replace(letterURL(lesson.glyph));}else if(!pickerRequested&&lesson?.type==='match'){location.replace('match.html');}else if(!pickerRequested&&lesson?.type==='review'){location.replace(reviewURL(lesson));}else{render();if(pickerRequested)choose();}
