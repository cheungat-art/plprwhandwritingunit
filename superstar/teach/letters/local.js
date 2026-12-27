'use strict';
const back=new URL('../index.html',location.href);const arg=new URLSearchParams(location.search);
for(const key of ['book','edition','page'])if(arg.has(key))back.searchParams.set(key,arg.get(key));
const mode=arg.get('edition')==='long'?'long':'standard',book=teaching[mode][arg.get('book')],pagen=Number(arg.get('page'));
const siblings=Object.keys(book?.lessons||{}).map(Number).sort((a,b)=>a-b),place=siblings.indexOf(pagen);
document.getElementById('letter-ref').textContent=book&&pagen?book.name+' · '+pagen:'';
for(const [id,target] of [['prev-page',place>0?siblings[place-1]:0],['next-page',place>=0?siblings[place+1]:0]]){
 const b=document.getElementById(id);b.disabled=!target;b.onclick=()=>{
  if(!target)return;
  const u=new URL(back);u.searchParams.delete('picker');u.searchParams.set('page',target);
  const a=book.lessons[target];
  if(a.type==='letter'){u.pathname=new URL('index.html',location.href).pathname;u.searchParams.set('letter',a.glyph);}
  location.assign(u);
 };
}
back.searchParams.set('picker','1');
document.getElementById('back').onclick=()=>location.assign(back);
const classic=document.getElementById('classic-audio');if(!classic.hidden){classic.href='https://cheungat-art.github.io/plprwhandwritingunit/superstar/2e-standard.html?letter='+encodeURIComponent(k);}
const b=document.getElementById('bilingual');
const update=()=>{const label=b.textContent==='Stop'?'Stop':'▶ Watch and listen';if(b.textContent!==label)b.textContent=label;};
const observer=new MutationObserver(update);observer.observe(b,{childList:true});update();
