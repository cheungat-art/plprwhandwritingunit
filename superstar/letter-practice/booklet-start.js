'use strict';
(()=>{
 const el=id=>document.getElementById(id);
 const query=new URLSearchParams(location.search),key=query.get('book'),book=key&&Object.hasOwn(bookletGuide,key)?bookletGuide[key]:null;
 if(!book||book[3].length||query.has('letter'))return;
 const [code,title,edition]=book, shown=el('booklet-start'), examples=bookletDemos[code];
 el('letter-tools').hidden=true;shown.hidden=false;
 document.querySelector('h1').textContent=title;
 el('booklet-match').textContent='Booklet '+code+' • '+edition;
 el('booklet-pictures').hidden=true;
 const anyPictures=Object.hasOwn(pictureData,code);
 const copyPrompt={
  '1H':'Find the capital letter in your booklet. Choose that same letter here if you want to watch it.',
  '3A':'Look at the letters in your name. Find the same letters if you want to watch them.',
  '3B':'Find the capital in your booklet. Check where the first stroke starts.',
  '3C':'Find the capital in your booklet. Watch where it starts and how it turns.',
  '3D':'Find “stop” and “this” in your booklet. Look at the example, then copy the words below it.',
  '3E':'Find “again” and “go” in your booklet. Look at the example, then copy the words below it.',
  '3F':'Find “I” and “you” in your booklet. Look at the example, then copy the words below it.',
  '3G':'Find “put” and “more” in your booklet. Look at the example, then copy the words below it.',
  '3H':'Find “finished” and “fox” in your booklet. Look at the example, then copy the words below it.',
  '3I':'Point to a picture in your booklet. Find its label, then copy the label.',
  '3J':'Find the school sign in your booklet. Look at the example, then copy the English.',
  '5A':'Find a capital letter on a Hong Kong sign. Look for it in your booklet.',
  '5F':'Find a place name in your booklet. Look for its capital letters before you copy.'
 };
 el('booklet-task').textContent=examples?(code.startsWith('1I')||code.startsWith('1J')?'Choose the number on your workbook page. Watch it, then try it on paper.':'Choose the path on your workbook page. Watch it, then try it on paper.'):copyPrompt[code]||(anyPictures?'Look at a workbook picture, then find the matching task in your booklet.':'Open your booklet and look at the example above the writing row.');
 if(anyPictures){const a=el('matching-pictures');a.href='pictures.html?book='+encodeURIComponent(key);a.hidden=false;}
 const learningLinks={
  '1H':[['match','Find matching letters']],
  '3K':[['early-zero','Practise zero']],
  '5K':[['number-practice','Build the numbers'],['metric','Metric distances'],['hk-money','Hong Kong prices'],['world-money','World money signs']]
 };
 for(const [part,label] of learningLinks[code]||[]){
  const a=document.createElement('a');a.textContent=label;a.href='curriculum.html?part='+part;el('booklet-actions').append(a);
 }
 if(['5A','5F','3J'].includes(code)){const a=el('matching-signs');a.href='vocabulary.html?book='+encodeURIComponent(key);a.hidden=false;}
 el('show-letters').onclick=()=>{
  // Keep the workbook identity, but only show letter formation after an explicit choice.
  const u=new URL(location.href);u.searchParams.set('letter',(['3D','3E','3F','3G','3H','3I','3J'].includes(code)?'a':'A'));location.assign(u);
 };
 if(!examples)return;
 el('show-letters').hidden=true;
 el('practice-choices').hidden=false;
 const board=el('booklet-demo'),watch=el('demo-watch'),pick=el('demo-picks');let idx=0,frame=0,parts=[],point,d;
 const n=(tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
 function coords(x,y){point.setAttribute('cx',x);point.setAttribute('cy',y);}
 function paint(progress){
  let x=d.start[0],y=d.start[1];
  for(const p of parts){
   const travelled=Math.max(0,Math.min(p.len,progress));p.el.setAttribute('stroke-dashoffset',p.len-travelled);progress-=p.len+14;
   if(travelled>0){const pt=p.el.getPointAtLength(travelled);x=pt.x;y=pt.y;}
  }
  coords(x,y);
 }
 function draw(){
  cancelAnimationFrame(frame);frame=0;watch.textContent='Watch';d=examples[idx];
  board.replaceChildren();board.setAttribute('viewBox',d.view.join(' '));board.setAttribute('aria-label',d.label+' demonstration');
  if(d.baseline)board.append(n('path',{d:'M8 '+d.baseline+' H92',stroke:'#526159','stroke-width':1}));
  parts=d.paths.map(path=>{const el=n('path',{d:path,fill:'none',stroke:'#172526','stroke-width':d.width,'stroke-linecap':'round','stroke-linejoin':'round'});board.append(el);const len=el.getTotalLength();el.setAttribute('stroke-dasharray',len+' '+len);return{el,len};});
  point=n('circle',{r:Math.max(2.4,d.width*.45),fill:'#ae5616'});board.append(point);paint(0);
  [...pick.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===idx));
 }
 for(const [i,demo] of examples.entries()){const b=document.createElement('button');b.type='button';b.textContent=demo.label;b.onclick=()=>{idx=i;draw();};pick.append(b);}
 watch.onclick=()=>{
  if(frame){draw();return;}
  watch.textContent='Stop';paint(0);
  const end=parts.reduce((a,p)=>a+p.len+14,0),duration=Math.max(850,end*9),start=performance.now();
  function tick(t){const progress=Math.min(1,(t-start)/duration);paint(end*progress);if(progress<1)frame=requestAnimationFrame(tick);else{frame=0;watch.textContent='Watch again';}}
  frame=requestAnimationFrame(tick);
 };
 draw();
})();
