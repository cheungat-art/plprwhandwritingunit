'use strict';
for (const [code, pages] of Object.entries(readinessPhysicalNames)) {
 const book=teaching.standard[code], previous=book.lessons, aligned={};
 for (const [p, target] of Object.entries(readinessPhysicalFormations[code]||{})) {
  const entry=previous[Number(p)-2];
  if (/^[A-Z]$/.test(target) ? entry?.type==='letter'&&entry.glyph===target : entry?.type==='mark'&&String(entry.number)===target) aligned[p]=entry;
 }
 for (const [p, model] of Object.entries(readinessPhysicalMarks[code]||{})) aligned[p]=model;
 for (const [p, model] of Object.entries(paperReview.standard[code]||{})) {
  aligned[p]={type:'review', mode:model.type, glyph:model.type==='shapes'?model.targets[0]:model.type==='case'?'Aa':'✎'};
 }
 for (const [p, style] of Object.entries(pages)) aligned[p]={type:'review',mode:'name',glyph:'✎',style};
 book.lessons=aligned;
}
