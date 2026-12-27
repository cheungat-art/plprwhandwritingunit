'use strict';
const same4c=teaching.long['4c'].lessons;
same4c[10]={type:'listen',rows:[
 {...same4c[10].rows[0],row:1,model:'4c-pair/cot-model.webp',pencil:true,highlightAtCopy:true},
 {...same4c[11].rows[0],row:2,model:'4c-pair/cow-model.webp',pencil:true,highlightAtCopy:true}
]};
learnerArt['long:4c:10:1']='4c-pair/cot-art.webp';
learnerArt['long:4c:10:2']='4c-pair/cow-art.webp';

const legacy4cCow={...same4c[11],rows:same4c[11].rows.map(r=>({...r,activityArt:learnerArt['long:4c:11:1']}))};
same4c[11]={type:'listen',rows:[{"text": "cap", "row": 1, "model": "4c-print/p11-r1-model.webp", "silentWatch": true, "pencil": true}, {"text": "tap", "row": 2, "model": "4c-print/p11-r2-model.webp", "silentWatch": true, "pencil": true}]};
learnerArt['long:4c:11:1']='4c-print/cap.webp';
learnerArt['long:4c:11:2']='4c-print/tap.webp';
same4c[12]={...same4c[12],rows:same4c[12].rows.map(r=>({...r,model:'4c-print/p12-r1-model.webp',pencil:true,highlightAtCopy:true}))};
learnerArt['long:4c:12:1']='4c-print/p12-art.webp';
same4c[13]={...same4c[13],rows:same4c[13].rows.map(r=>({...r,model:'4c-print/p13-r1-model.webp',pencil:true,highlightAtCopy:false}))};
learnerArt['long:4c:13:1']='4c-print/p13-art.webp';
same4c[14]={...same4c[14],rows:same4c[14].rows.map(r=>({...r,model:'4c-print/p14-r1-model.webp',pencil:true,highlightAtCopy:false}))};
learnerArt['long:4c:14:1']='4c-print/p14-art.webp';
same4c[15]={...same4c[15],rows:same4c[15].rows.map(r=>({...r,model:'4c-print/p15-r1-model.webp',pencil:true,highlightAtCopy:false}))};
learnerArt['long:4c:15:1']='4c-print/p15-art.webp';
