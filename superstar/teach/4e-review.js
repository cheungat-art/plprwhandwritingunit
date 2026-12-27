'use strict';
for(const n of [3,4,5,6]){
 const row=paperReview.long['4e'][n];
 const picture={u:'umbrella',i:'insect',e:'egg'};
 paperReview.long['4e'][n]={...row,shapeArt:row.targets.map(k=>'4e-print/'+picture[k]+'.webp'),stopOnToggle:true};
}
