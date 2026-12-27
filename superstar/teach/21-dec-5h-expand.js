{
const book=teaching.long['5h'];
if(!book||book.lessons[15]?.rows?.[0]?.text!=='Don’t touch the kettle.')throw Error('5H print routes changed');
for(const [key,rows] of Object.entries({"16": [{"text": "ferry ticket", "row": 1, "model": "5h-expansion/p16-model.webp", "activityArt": "5h-expansion/p16.webp", "silentWatch": true, "pencil": true}], "17": [{"text": "ticket office", "row": 1, "model": "5h-expansion/p17-model.webp", "activityArt": "5h-expansion/p17.webp", "silentWatch": true, "pencil": true}], "18": [{"text": "Hold the rail as you board.", "row": 1, "model": "5h-expansion/p18-model.webp", "activityArt": "5h-expansion/p18.webp", "silentWatch": true, "pencil": true}], "19": [{"text": "Keep the gate clear.", "row": 1, "model": "5h-expansion/p19-model.webp", "activityArt": "5h-expansion/p19.webp", "silentWatch": true, "pencil": true}]})){
 if(book.lessons[key]&&book.lessons[key].type!=='paper')throw Error('5H active folio already in use: '+key);
 book.lessons[key]={type:'listen',rows};
}
}
