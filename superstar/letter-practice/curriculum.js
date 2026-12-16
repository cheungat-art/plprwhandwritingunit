'use strict';
const q=new URLSearchParams(location.search), parts=curriculumData.cards, key=q.get('part'), start=Math.max(1,Number(q.get('group'))||1)-1;
const menu=document.querySelector('#choose'), by=id=>document.getElementById(id);
const names={'match':'Find the matching letter','early-zero':'Write zero','number-practice':'Make the number','metric':'Copy metric distances','hk-money':'Hong Kong price tags','world-money':'Money signs around the world'};
const labels={0:'zero',1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',11:'eleven',12:'twelve',13:'thirteen',14:'fourteen',15:'fifteen',16:'sixteen',17:'seventeen',18:'eighteen',19:'nineteen'};
const tens={2:'twenty',3:'thirty',4:'forty',5:'fifty',6:'sixty',7:'seventy',8:'eighty',9:'ninety'};
function words(n){if(n<20)return labels[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+labels[n%10]:'');return labels[Math.floor(n/100)]+' hundred'+(n%100?' and '+words(n%100):'');}
const material=parts[key];let list=[];
if(!material){
 menu.hidden=false;for(const [k,n] of Object.entries(names)){const x=document.createElement('a');x.href='?part='+k;x.textContent=n;menu.append(x,document.createElement('br'));}
 by('lesson').hidden=true;by('previous').parentElement.hidden=true;
}else{
 by('title').textContent=names[key];
 list=key==='match'?material:key==='number-practice'&&q.has('group')?material[Math.min(material.length-1,start)]:material.flat();
}
let at=0, audio=null;
const prices={'HK$10':'hk10','HK$15':'hk15','HK$20':'hk20','JP¥100':'jpy100','CN¥10':'cny10','€5':'eur5','£5':'gbp5'};
function stopPrice(){if(audio){audio.pause();audio=null;}by('say').textContent='Hear the price in English';}
by('say').onclick=async()=>{
 if(audio){stopPrice();return;}
 const v=prices[list[at]];if(!v)return;
 audio=new Audio('curriculum-audio/'+v+'.mp3');by('say').textContent='Stop';
 audio.onended=stopPrice;audio.onerror=()=>{stopPrice();by('message').textContent='Audio did not play. You can still copy the price.';};
 try{await audio.play();}catch{stopPrice();}
};
window.addEventListener('pagehide',stopPrice);

const wrap=(w,h,stuff,aria)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+aria+'" xmlns="http://www.w3.org/2000/svg">'+stuff+'</svg>';
const guide=(x,y,w,h)=>`<rect x="${x}" y="${y-.6*h}" width="${w}" height="${.6*h}" fill="#ffe7a5"/><path d="M${x} ${y-.6*h}h${w}" stroke="#746746" stroke-width="1.6"/><path d="M${x} ${y}h${w}" stroke="#162824" stroke-width="2.4"/>`;
function ink(text,x,y,h){
 let s='';
 for(const c of text){
  if(c===' '){x+=h*.32;continue;}
  const v=curriculumData.digits[c]||models[c];if(!v)continue;
  const base=v.base??v.lines[3],scale=h/87.0698,w=v.stroke??v.w;
  let body='';
  if(v.paths)for(const d of v.paths)body+='<path d="'+d+'"/>';
  else for(const r of v.strokes)for(const a of r.parts??[r.path]){
   if(typeof a==='string'){body+='<path d="'+a+'"/>';continue;}
   const [l,t,q,h]=a.dot;body+=`<ellipse cx="${l+q/2}" cy="${t+h/2}" rx="${q/2}" ry="${h/2}" fill="#142e27" stroke="none"/>`;
  }
  s+=`<g transform="translate(${x} ${y-base*scale}) scale(${scale})" fill="none" stroke="#142e27" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  x+=(curriculumData.digits[c]?74:65)*scale;
 }
 return s;
}
function counts(n){
 let s='';const h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;
 for(let i=0;i<h;i++){const x=9+i%5*35,y=12+Math.floor(i/5)*35;s+=`<rect x="${x}" y="${y}" width="31" height="31" rx="3" fill="#f1d995" stroke="#6e4d26" stroke-width="1.3"/>`;for(let j=1;j<10;j++){s+=`<path d="M${x+3.1*j} ${y}v31M${x} ${y+3.1*j}h31" stroke="#9e824c" stroke-width=".43"/>`;}}
 for(let i=0;i<t;i++){const x=8+19*i,y=h?88:26;s+=`<rect x="${x}" y="${y}" width="15" height="73" rx="2" fill="#86bda3" stroke="#235446" stroke-width="1.2"/>`;for(let j=1;j<10;j++)s+=`<path d="M${x} ${y+j*7.3}h15" stroke="#38665b" stroke-width=".9"/>`;}
 for(let i=0;i<o;i++)s+=`<circle cx="${12+i*19}" cy="${h&&t?176:t?122:106}" r="7.5" fill="#efb244" stroke="#785711" stroke-width="1.8"/>`;
 if(n===0)return photo('curriculum-audio/empty-plate.webp','Empty plate: zero');
 return wrap(190,190,s,n===0?'Empty plate: zero':h+' hundreds, '+t+' tens, '+o+' ones');
}
function photo(src,alt){return '<img class="curriculum-photo" src="'+src+'" alt="'+alt+'">';}
function plain(n){return n.replace(/[&<>]/g,d=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[d]));}
function draw(){
 if(!list.length)return;
 const value=list[at];stopPrice();by('say').hidden=!(typeof value==='string'&&Object.hasOwn(prices,value));by('previous').disabled=at===0;by('next').disabled=at>=list.length-1;by('progress').textContent=(at+1)+' of '+list.length;
 if(key==='match'){
  const [big,...choices]=value;
  by('picture').innerHTML='<p class="descriptor">Look at both letters</p>'+wrap(190,140,guide(10,102,170,60)+ink(big+' '+big.toLowerCase(),16,102,62),'Capital '+big+' and small '+big.toLowerCase());
  by('model').innerHTML='<p class="descriptor">Find the small letter</p><div id="choices"></div>';
  for(const c of choices){const b=document.createElement('button');b.type='button';b.innerHTML=wrap(110,117,guide(4,90,102,60)+ink(c,27,90,62),'Small '+c);b.onclick=()=>{by('message').textContent=c===big.toLowerCase()?'That’s the matching letter.':'Look at the pair, and try again.';by('choices').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b&&c===big.toLowerCase()));};by('choices').append(b);}
  by('message').textContent='Point to or tap the matching letter.';return;
 }
 if(typeof value==='number'){
  by('picture').innerHTML=counts(value)+'<p class="descriptor">'+words(value)+'</p>';
  by('model').innerHTML=wrap(520,200,guide(23,105,473,70)+ink(String(value),40,105,72)+guide(23,176,473,55),value+' on handwriting lines and an empty line');
  by('message').textContent='Look at the model, then copy on paper.';return;
 }
 const i=at, label=key==='world-money'?['Japan: yen','China: yuan','Euro area: euros','United Kingdom: pounds'][i]:key==='hk-money'?['Egg waffle','Lemon tea','Snack set'][i]:['Short walk','Longer walk','Park walk','Practice route'][i];
 by('picture').innerHTML='<p class="practice-tag"><strong>'+label+'</strong><br>'+plain(value)+'</p>';
 if(key==='hk-money')by('picture').innerHTML+=photo(i===1?'vocab/lemon-tea.jpg':'curriculum-audio/one-waffle.webp',i===1?'Lemon tea':'Egg waffle')+(i===2?photo('vocab/lemon-tea.jpg','Lemon tea'):'');
 by('model').innerHTML=key==='metric'?wrap(520,175,guide(23,88,473,69)+ink(value,40,88,71)+guide(23,155,473,53),value+' on handwriting lines'):'<p class="price">'+plain(value)+'</p>';
 by('message').textContent='Practice example. Copy the whole '+(key==='metric'?'distance.':'price.');
}
by('previous').onclick=()=>{if(at>0){--at;draw();}};by('next').onclick=()=>{if(at+1<list.length){++at;draw();}};draw();
