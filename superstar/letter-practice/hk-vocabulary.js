'use strict';
const $=id=>document.getElementById(id), q=new URLSearchParams(location.search);
const book=q.get('book');if(book)$('back-letter').href='./?book='+encodeURIComponent(book);
let at=Math.max(0,hkVocab.findIndex(c=>c.id===q.get('word'))), audio=null;
function end(label){$('model').classList.remove('copy-highlight');if(audio){audio.pause();audio=null;}$('play').textContent='Hear it';if(label)$('phase').textContent=label;}
function draw(){
 const c=hkVocab[at];end(c.track?'Ready':'Recording not available yet.');
 const u=new URL(location.href);u.searchParams.set('word',c.id);history.replaceState(null,'',u);
 $('photo').src='vocab/'+c.id+'.jpg';$('photo').alt=c.caption+(c.credit?' Photograph.':' Teaching illustration.');
 $('name').textContent=(at+1)+' of '+hkVocab.length+' • '+c.caption;
 $('model').src='vocab/'+c.model;$('model').alt='English handwriting: '+(c.copyText||c.caption);
 $('prev').disabled=!at;$('next').disabled=at===hkVocab.length-1;$('play').disabled=!c.track;
 const cr=$('credit');cr.replaceChildren();
 if(c.credit){
  const [nm,li,src,ln]=c.credit;
  for(const [tx,url] of [[nm+' (cropped)',src],[li,ln]]){
   if(cr.hasChildNodes())cr.append(' · ');
   if(url){let a=document.createElement('a');a.textContent=tx;a.href=url;a.target='_blank';a.rel='noopener';cr.append(a);}else cr.append(tx);
  }
 }else cr.textContent='Photo-style teaching illustration.';
}
$('prev').onclick=()=>{if(at){--at;draw();}};$('next').onclick=()=>{if(at+1<hkVocab.length){++at;draw();}};
$('play').onclick=async()=>{
 if(audio){end('Stopped.');return;}
 const c=hkVocab[at];if(!c.track)return;
 const a=new Audio('vocab/'+c.track);
 audio=a;$('play').textContent='Stop';$('phase').textContent='English';
 if(c.emphasis==='first')$('model').classList.add('copy-highlight');
 a.ontimeupdate=()=>{
  if(audio!==a)return;
  const copying=Number.isFinite(c.copyAt)&&a.currentTime>=c.copyAt;
  const matchesEnglish=c.emphasis==='first'&&a.currentTime<c.clock;
  $('model').classList.toggle('copy-highlight', copying||matchesEnglish);
  $('phase').textContent=copying?'Copy these words':a.currentTime>=c.clock?'Cantonese':'English';
 };
 a.onended=()=>{if(audio===a){end('Your turn. Copy the English.');if(c.emphasis==='first')$('model').classList.add('copy-highlight');}};
 a.onerror=()=>{if(audio===a)end('Recording could not play.');};
 try{await a.play();}catch{if(audio===a)end('Recording could not play.');}
};
window.addEventListener('pagehide',()=>end());draw();
