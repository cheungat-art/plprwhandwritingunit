'use strict';
const adapted4a=teaching.long['4a'].lessons, standard4a=teaching.standard['4a'].lessons;
adapted4a[3]={type:'paper'};
for(const [folio,glyph] of [[38,'F'],[39,'B']])adapted4a[folio]={type:'review',mode:'shapes',glyph};
adapted4a[24]={type:'listen',rows:standard4a[24].rows.map(r=>({...r,model:'4a-print-art/p24-model.webp',pencil:true}))};
adapted4a[25]={...adapted4a[25],rows:adapted4a[25].rows.map(r=>({...r,model:'4a-print-art/p25-model.webp',pencil:true}))};
learnerArt['long:4a:24:1']='station-art/lai-king.jpg';
