'use strict';
const by=id=>document.getElementById(id), query=new URLSearchParams(location.search), key=query.get('book'),
 matches=key&&Object.hasOwn(bookletGuide,key)?bookletGuide[key]:null;
const title=matches?matches[0]+' • '+matches[2]+' — '+matches[1]:'';
by('booklet').textContent=title;
if(matches)by('back').href='./?book='+encodeURIComponent(key);
const cards=Object.entries(matches&&Object.hasOwn(pictureData,matches[0])?pictureData[matches[0]]:{}).sort((a,b)=>Number(a[0])-Number(b[0]));
let i=0;
const initial=Number(query.get('page'));if(initial>0){const ix=cards.findIndex(r=>Number(r[0])===initial);if(ix>=0)i=ix;}
function draw(){
 if(!cards.length){by('empty').hidden=false;return;}
 by('cards').hidden=false;
 const [page,[asset,caption]]=cards[i];
 by('art').src='pictures/'+asset+'.jpg';by('art').alt=caption;
 by('caption').textContent=caption;by('credit').hidden=asset!=='hk-island';
 by('prev').disabled=i===0;by('next').disabled=i===cards.length-1;
 by('status').textContent='Picture '+(i+1)+' of '+cards.length+' • Standard page '+page;
}
by('prev').onclick=()=>{if(i>0){i--;draw();}};
by('next').onclick=()=>{if(i+1<cards.length){i++;draw();}};
draw();
