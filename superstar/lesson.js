'use strict';
const letters=new URL(location.href).searchParams.getAll('letter'),letter=letters.length===1&&Object.hasOwn(audioModels,letters[0])?letters[0]:'a',model=audioModels[letter],$=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
document.querySelectorAll('[data-letter]').forEach(a=>{if(a.dataset.letter===letter)a.setAttribute('aria-current','page');});
const node=(name,attrs)=>{const n=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
const announce=(message,lang='en-GB')=>{const status=$('lesson-status');if(!status||!message||(status.lang===lang&&status.textContent===message))return;status.lang=lang;status.textContent=message;};
$('guides').ownerSVGElement.setAttribute('aria-label','Watch lowercase '+letter+' being written');
$('print-guides').ownerSVGElement.setAttribute('aria-label','Finished lowercase '+letter+' handwriting model');
const g=model.geometry;
const b=g.guide;
for(const guide of [$('guides'),$('print-guides')]){
 guide.append(node('rect',{x:b.x,y:b.bodyTop,width:b.right-b.x,height:b.baseline-b.bodyTop,fill:'#f7e8ab'}));
 for(const y of [b.bodyTop,b.baseline])guide.append(node('path',{d:'M'+b.x+' '+y+' H'+b.right,stroke:y===b.baseline?'#192526':'#746746','stroke-width':y===b.baseline?1.5:1.15}));
}
const paths=g.paths.map(d=>node('path',{d}));$('ink').append(...paths);
$('printed').append(...g.paths.filter((_,i)=>i!==g.holdOnlySegment).map(d=>node('path',{d})));
const length=paths.map(p=>p.getTotalLength());
const audio=new Audio(model.recording);
let raf=0,playing=false,gen=0;
function draw(ms){
 const pass=ms>=model.clockMs.SilentCopy?'silent':ms>=model.clockMs.Cantonese?'yue-HK':'en-GB';
 const beats=model.beats.filter(b=>b.passName===pass);
 let xy={x:g.dot[0],y:g.dot[1]},pair=beats[0]?.captions??['Copy silently.','靜靜噉跟住寫。'];
 for(const v of beats){
  if(ms>=v.startMs)pair=v.captions;
  if(v.segment===null)continue;
  const j=v.segment,h=Math.max(0,Math.min(1,(ms-v.startMs)/(v.endMs-v.startMs))),p=paths[j],l=length[j];
  p.style.visibility=h>0&&j!==g.holdOnlySegment?'visible':'hidden';
  if(h>0&&j!==g.holdOnlySegment){p.style.strokeDasharray=l+' '+l;p.style.strokeDashoffset=l*(1-h);xy=p.getPointAtLength(l*h);}
 }
 $('dot').setAttribute('cx',xy.x);$('dot').setAttribute('cy',xy.y);
 if($('en').textContent!==pair[0])$('en').textContent=pair[0];
 if($('hk').textContent!==pair[1])$('hk').textContent=pair[1];
 if(playing)announce(pass==='yue-HK'?pair[1]:pair[0],pass==='yue-HK'?'yue-Hant-HK':'en-GB');
}
function stop(msg){gen++;playing=false;audio.pause();cancelAnimationFrame(raf);$('play').textContent='Watch and listen';if(msg){$('en').textContent=msg;announce(msg);}}
$('play').onclick=async()=>{
 if(playing){stop('Stopped.');return;}
 const token=++gen;playing=true;audio.currentTime=0;draw(0);$('play').textContent='Stop';
 try{await audio.play();if(token!==gen)return;function tick(){if(token!==gen)return;draw(audio.currentTime*1000);raf=requestAnimationFrame(tick);}tick();}catch(e){if(token===gen)stop('Audio could not play. Try again.');}
};
audio.onended=()=>{draw(model.clockMs.End);stop('Now try it in your booklet.');};
audio.onerror=()=>stop('Audio could not play. Try again.');
window.addEventListener('pagehide',()=>stop());
draw(0);$('en').textContent='English, then Cantonese, then silent copy.';$('hk').textContent='先聽英文，再聽廣東話，最後靜靜噉跟住寫。';
