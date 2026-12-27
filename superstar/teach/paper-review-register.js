'use strict';
for(const [variant,books] of Object.entries(paperReview)){
 for(const [code,folios] of Object.entries(books)){
  const current=teaching[variant][code]?.lessons;
  if(!current)continue;
  for(const [folio,model] of Object.entries(folios))if(!current[folio]||model.type==='case'&&current[folio].type==='match'){
   current[folio]={type:'review', mode:model.type, glyph:model.type==='shapes'?model.targets[0]:model.type==='case'?'Aa':'✎'};
  }
 }
}
for(const b of ['1i','1j'])if(teaching.long[b])Object.assign(teaching.long[b].lessons,exactNumberLessons[b]);
