'use strict';
for(const [f,assets] of Object.entries({"3": ["cup", "orange", "socks"], "4": ["cup", "orange", "socks"], "5": ["cup", "orange", "socks"], "6": ["van", "window", "tap"], "7": ["van", "window", "tap"], "8": ["van", "window", "tap"], "9": ["cup", "socks", "orange", "van", "window", "tap"]})) {
 const data=paperReview.long['4c'][f];
 paperReview.long['4c'][f]={...data,shapeArt:assets.map(x=>'4c-print/'+x+'.webp'),stopOnToggle:true};
}
