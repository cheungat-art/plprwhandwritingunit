{
const book=teaching.long['5c'];
if(!book||book.lessons[15]?.rows?.[0]?.text!=='Splash in the rain.')throw Error('5C print routes changed');
for(const [key,rows] of Object.entries({"16": [{"text": "My shoes are wet.", "row": 1, "model": "5c-expansion/p16-model.webp", "activityArt": "5c-expansion/p16.webp", "silentWatch": true, "pencil": true}], "17": [{"text": "It is windy outside.", "row": 1, "model": "5c-expansion/p17-model.webp", "activityArt": "5c-expansion/p17.webp", "silentWatch": true, "pencil": true}], "18": [{"text": "The path is dry now.", "row": 1, "model": "5c-expansion/p18-model.webp", "activityArt": "5c-expansion/p18.webp", "silentWatch": true, "pencil": true}], "19": [{"text": "Use the covered path.", "row": 1, "model": "5c-expansion/p19-model.webp", "activityArt": "5c-expansion/p19.webp", "silentWatch": true, "pencil": true}]})){
 if(book.lessons[key]&&book.lessons[key].type!=='paper')throw Error('5C active folio already in use: '+key);
 book.lessons[key]={type:'listen',rows};
}
}
