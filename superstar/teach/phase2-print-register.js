'use strict';
for(const [edition, books] of Object.entries(phase2Print))for(const [code, pages] of Object.entries(books)){
 const book=teaching[edition][code];if(!book)continue;
 const legacy=book.lessons;
 const augmented=edition==='standard'&&code!=='3a';
 if(augmented){
  const moved={}, remapArt=[];
  for(const [p, item] of Object.entries(pages)){
   const lesson=legacy[item.old];if(!lesson)continue;
   if(item.glyph && (lesson.type!=='letter'||item.glyph!==lesson.glyph))continue;
   if(lesson.type==='listen'&&!item.illustrated)continue;
   moved[p]=lesson;
   if(lesson.type==='listen'&&typeof learnerArt!=='undefined')for(const [rowIndex,r] of lesson.rows.entries()){
    const row=r.row||rowIndex+1, art=learnerArt[edition+':'+code+':'+item.old+':'+row];
    if(art)remapArt.push([edition+':'+code+':'+p+':'+row,art]);
   }
  }
  if(typeof learnerArt!=='undefined'){
   const prefix=edition+':'+code+':';
   for(const key of Object.keys(learnerArt))if(key.startsWith(prefix))delete learnerArt[key];
   for(const [key,art] of remapArt)learnerArt[key]=art;
  }
  book.lessons=moved;
 }
 for(const [p, entry] of Object.entries(pages))if(entry.name)book.lessons[p]={type:'review',mode:'name',glyph:'✎',style:entry.name};
}
