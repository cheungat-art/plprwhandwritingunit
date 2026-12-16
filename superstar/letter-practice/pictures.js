'use strict';
const by=id=>document.getElementById(id), query=new URLSearchParams(location.search), key=query.get('book'),
 matches=key&&Object.hasOwn(bookletGuide,key)?bookletGuide[key]:null;
const title=matches?matches[0]+' • '+matches[2]+' — '+matches[1]:'';
by('booklet').textContent=title;
if(matches)by('back').href='./?book='+encodeURIComponent(key);
const cards=Object.entries(matches&&Object.hasOwn(pictureData,matches[0])?pictureData[matches[0]]:{}).sort((a,b)=>Number(a[0])-Number(b[0]));
let i=0, activeAudio=null, cue=null, model=null, modelVisible=false;
function stopAudio(text=''){
 by('picture-copy').classList.remove('copy-active');
 if(activeAudio){activeAudio.pause();activeAudio=null;}
 by('hear').textContent='Hear it'; by('voice-status').textContent=text;
 by('reveal-copy').disabled=false;
}
by('hear').onclick=async()=>{
 if(activeAudio){stopAudio('Stopped.');return;}
 if(!cue)return;
 const local=cue, copy=modelVisible?model:null;const a=new Audio('vocab/'+(copy?.track||local.file));activeAudio=a;
 by('hear').textContent='Stop';by('voice-status').textContent='English';
 by('reveal-copy').disabled=true;
 a.ontimeupdate=()=>{
 if(activeAudio!==a)return;
 const replay=copy?.mode==='after' && a.currentTime>=copy.copyAt;
 const first=copy?.mode==='first' && a.currentTime<local.cantoneseAt;
 by('picture-copy').classList.toggle('copy-active',!!(modelVisible&&(replay||first)));
 by('voice-status').textContent=replay?'Copy these words':a.currentTime>=local.cantoneseAt?'Cantonese':'English';
};
 a.onended=()=>{if(activeAudio===a){stopAudio('Your turn. Write in your workbook.');if(modelVisible&&copy?.mode==='first')by('picture-copy').classList.add('copy-active');}};

 a.onerror=()=>{if(activeAudio===a)stopAudio('Recording could not play.');};
 try{await a.play();}catch{if(activeAudio===a)stopAudio('Recording could not play.');}
};
window.addEventListener('pagehide',()=>stopAudio());
const initial=Number(query.get('page'));if(initial>0){const ix=cards.findIndex(r=>Number(r[0])===initial);if(ix>=0)i=ix;}
function draw(){
 if(!cards.length){by('empty').hidden=false;return;}
 by('cards').hidden=false;
 const [page,[asset,caption]]=cards[i];
 stopAudio();
 cue=galleryAudio[galleryVocab[matches[0]+':'+page]]||null;
 by('hear').hidden=!cue;
 model=galleryCopy[matches[0]+':'+page]||null;modelVisible=!!(model&&!model.reveal);
 by('picture-copy').hidden=!modelVisible;by('reveal-copy').hidden=!model?.reveal;
 const img=by('picture-copy-model');
 if(model){img.src=model.image;img.alt='Handwriting model: '+model.text;}else{img.removeAttribute('src');img.alt='';}
 by('reveal-copy').onclick=()=>{modelVisible=true;by('picture-copy').hidden=false;by('reveal-copy').hidden=true;};
 by('art').src='pictures/'+asset+'.jpg';by('art').alt=caption;
 by('caption').textContent=caption;by('credit').hidden=asset!=='hk-island';
 by('prev').disabled=i===0;by('next').disabled=i===cards.length-1;
 by('status').textContent='Picture '+(i+1)+' of '+cards.length+' • Standard page '+page;
}
by('prev').onclick=()=>{if(i>0){i--;draw();}};
by('next').onclick=()=>{if(i+1<cards.length){i++;draw();}};
draw();
