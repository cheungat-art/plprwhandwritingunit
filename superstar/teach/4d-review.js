'use strict';
for(const n of [3,4,5,6]){
 const row=paperReview.long['4d'][n];
 const picture={a:'apple',d:'dog',g:'goat'};
 paperReview.long['4d'][n]={...row,shapeArt:row.targets.map(k=>'4d-print/'+picture[k]+'.webp'),stopOnToggle:true};
}
