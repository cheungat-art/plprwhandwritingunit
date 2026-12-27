'use strict';
for(const n of [3,4,5,6,7,8,9]){
 const row=paperReview.long['4f'][n];
 const picture={l:'lamp',k:'key',y:'yarn',j:'jelly'};
 paperReview.long['4f'][n]={...row,shapeArt:row.targets.map(k=>'4f-print/'+picture[k]+'.webp'),stopOnToggle:true};
}
