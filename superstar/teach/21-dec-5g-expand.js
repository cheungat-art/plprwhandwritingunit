{
const book=teaching.long['5g'];
if(!book||book.lessons[19]?.rows?.[0]?.text!=='We packed the art box.')throw Error('5G print routes changed');
for(const [key,rows] of Object.entries({"15": [{"text": "A paper fan on the table.", "row": 1, "model": "5g-expansion/p15-model.webp", "activityArt": "5g-expansion/p15.webp", "silentWatch": true, "pencil": true}], "16": [{"text": "‘May I see it?’ asked Sam.", "row": 1, "model": "5g-expansion/p16-model.webp", "activityArt": "5g-expansion/p16.webp", "silentWatch": true, "pencil": true}], "17": [{"text": "We made a class poster.", "row": 1, "model": "5g-expansion/p17-model.webp", "activityArt": "5g-expansion/p17.webp", "silentWatch": true, "pencil": true}], "18": [{"text": "We washed the paint pots.", "row": 1, "model": "5g-expansion/p18-model.webp", "activityArt": "5g-expansion/p18.webp", "silentWatch": true, "pencil": true}]})){
 if(book.lessons[key]&&book.lessons[key].type!=='paper')throw Error('5G active folio already in use: '+key);
 book.lessons[key]={type:'listen',rows};
}
}
