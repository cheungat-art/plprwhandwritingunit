'use strict';
for(const n of [3,4,5,6,7,8,9]){
 const row=paperReview.long['4g'][n];
 const picture={p:'pen',r:'rainbow',n:'nest',m:'mug',h:'hat',b:'bag'};
 paperReview.long['4g'][n]={...row,shapeArt:row.targets.map(k=>'4g-print/'+picture[k]+'.webp'),stopOnToggle:true};
}
