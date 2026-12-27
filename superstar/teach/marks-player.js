'use strict';
// Exact PDF Watch-panel centerlines, including the printed starting dots.
const readinessPlayer=(()=>{
 const canvas=document.getElementById('marks-canvas'), ctx=canvas.getContext('2d');
 const board=document.getElementById('marks-board'),title=document.getElementById('marks-title'),scene=document.getElementById('marks-scene');
 let lesson=null, strokes=[], elapsed=-1, frame=null, clock=0, update=()=>{};
 const ink='#102b2b', marker='#174d4d', pause=320, hold=850, fade=240, repeats=3;
 const speed=.102;
 const section=(s)=> {
  let length=0; const parts=s.points.slice(1).map((p,i)=>{const q=s.points[i], size=Math.hypot(p[0]-q[0],p[1]-q[1]); length+=size;return {p,q,size}});
  return {...s,parts,length,duration:length?Math.max(630,length/speed):440};
 };
 function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 function drawStroke(s,f){
  const [x,y]=s.points[0];
  if(s.radius){if(f>0)dot(x,y,s.radius*Math.min(1,Math.sqrt(f)),ink);return [x,y];}
  let dist=s.length*f, tip=[x,y];
  if(dist<=0)return tip;
  ctx.strokeStyle=ink;ctx.lineWidth=s.width;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(x,y);
  for(const item of s.parts){const t=Math.min(1,dist/item.size);
   tip=[item.q[0]+(item.p[0]-item.q[0])*t,item.q[1]+(item.p[1]-item.q[1])*t];ctx.lineTo(...tip);
   dist-=item.size;if(t<1||dist<=0)break;
  }
  ctx.stroke();return tip;
 }
 function strokeTime(){return strokes.reduce((a,s)=>a+s.duration+pause,0);}
 function paint(t){
  const limits=canvas.getBoundingClientRect();if(!limits.width||!limits.height)return;
  const pixel=Math.min(devicePixelRatio||1,2);
  const w=Math.round(limits.width*pixel), h=Math.round(limits.height*pixel);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  if(!lesson)return;
  const all=strokes.flatMap(s=>s.points), minX=Math.min(...all.map(p=>p[0])), maxX=Math.max(...all.map(p=>p[0]));
  const minY=Math.min(...all.map(p=>p[1])), maxY=Math.max(...all.map(p=>p[1]));
  const scale=Math.min(w/Math.max(82,maxX-minX+48),h/Math.max(61,maxY-minY+44));
  ctx.setTransform(scale,0,0,scale,w/2-scale*(minX+maxX)/2,h/2-scale*(minY+maxY)/2);
  if(lesson.band){
   const [l,y,r,base]=lesson.band;
   ctx.fillStyle='#fff0b5';ctx.fillRect(l,y,r-l,base-y);
   for(const [edge,color] of [[y,'#756949'],[base,ink]]){
    ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(l,edge);ctx.lineTo(r,edge);ctx.stroke();
   }
  }
  if(t<0){let s=strokes[0];dot(...s.points[0],s.radius?2.7:s.guide,marker);return;}
  let off=0,tip=null;
  const st=strokeTime();ctx.globalAlpha=t>st+hold?Math.max(0,1-(t-st-hold)/fade):1;
  for(const s of strokes){
   const here=t-off;
   if(here>=0){
    const f=Math.min(1,Math.max(0,(here-pause)/s.duration));
    if(s.guide&&!s.radius)dot(...s.points[0],s.guide,marker);
    if(here<pause){if(!s.guide||s.radius)dot(...s.points[0],2.7,marker);tip=s.points[0];}
    else if(here<pause+s.duration)tip=drawStroke(s,f);
    else drawStroke(s,1);
   }
   off+=pause+s.duration;
  }
  if(tip){
   // An outlined, angled pencil rests with its point at the exact sampled ink coordinate.
   ctx.save();ctx.translate(...tip);ctx.rotate(-Math.PI/4);
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(9,-3);ctx.lineTo(27,-3);ctx.lineTo(27,3);ctx.lineTo(9,3);ctx.closePath();
   ctx.fillStyle='#ffdf6c';ctx.strokeStyle='#503b12';ctx.lineWidth=1.1;ctx.fill();ctx.stroke();ctx.restore();
  }
  ctx.globalAlpha=1;
 }
 function set(a){
  stop();lesson=a;board.hidden=!a;canvas.hidden=!a;
  scene.hidden=!a?.markArt;if(a?.markArt)scene.src=a.markArt;else scene.removeAttribute('src');
  board.classList.toggle('with-scene',!!a?.markArt);
  if(!a)return;
  title.textContent=a.title;canvas.setAttribute('aria-label',a.title+': pencil demonstration');strokes=a.strokes.map(section);elapsed=-1;paint(elapsed);
  board.dataset.state='ready';board.dataset.cycle='0';delete board.dataset.phase;delete board.dataset.progress;
 }
 function stop(reset=false){
  if(frame!==null)cancelAnimationFrame(frame);
  frame=null;if(reset&&lesson){elapsed=-1;paint(elapsed);board.dataset.state='ready';board.dataset.cycle='0';}
 }
 function finish(){
  stop();
  if(!lesson)return;
  elapsed=strokeTime();paint(elapsed);
  board.dataset.state='complete';board.dataset.elapsed=String(Math.round(elapsed));
 }
 function play(done){
  if(!lesson)return;
  stop();elapsed=0;paint(elapsed);update=done;clock=performance.now();board.dataset.state='playing';
  const st=strokeTime(), cycle=st+hold+fade;
  function tick(now){
   const pos=now-clock;const lap=Math.floor(pos/cycle);
   if(lap>=repeats){frame=null;board.dataset.state='complete';elapsed=st;paint(elapsed);update();return;}
   elapsed=pos%cycle;if(lap===repeats-1)elapsed=Math.min(elapsed,st);
   board.dataset.cycle=String(lap+1);board.dataset.elapsed=String(Math.round(elapsed));paint(elapsed);frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 new ResizeObserver(()=>paint(elapsed)).observe(canvas);
 function seekNarration(progress,phase){
  if(!lesson)return;
  const dotOnly=strokes.every(s=>s.radius);
  const max=strokeTime();
  if(!progress){elapsed=-1;}
  else if(dotOnly){
   const q=progress*strokes.length,i=Math.min(strokes.length-1,Math.floor(q)),part=q-i;
   elapsed=i*(pause+strokes[i].duration)+pause+strokes[i].duration*part;
  }else if(strokes.length===1){elapsed=pause+(max-pause)*progress;}
  else{
   let dist=progress*strokes.reduce((n,s)=>n+s.length,0), offset=0;
   for(let i=0;i<strokes.length;i++){
    const s=strokes[i];
    if(dist<=s.length||i===strokes.length-1){
     const part=Math.min(1,dist/s.length);
     elapsed=offset+pause+s.duration*part-(i+1<strokes.length&&part===1 ? 0.000001 : 0);
     break;
    }
    offset+=pause+s.duration;dist-=s.length;
   }
  }
  paint(elapsed);board.dataset.state='playing';board.dataset.phase=phase;
  board.dataset.elapsed=String(Math.round(elapsed));board.dataset.progress=String(progress);
 }
 return {set,stop,finish,play,seekNarration,active:()=>frame!==null};
})();
