{
const book=teaching.long['5i'];
if(!book||book.lessons[15]?.rows?.[0]?.text!=='Play the piano with me.')throw Error('5I print routes changed');
for(const [key,rows] of Object.entries({"16": [{"text": "May I use the music stand?", "row": 1, "model": "5i-expansion/p16-model.webp", "activityArt": "5i-expansion/p16.webp", "silentWatch": true, "pencil": true}], "17": [{"text": "Where do these sheets go?", "row": 1, "model": "5i-expansion/p17-model.webp", "activityArt": "5i-expansion/p17.webp", "silentWatch": true, "pencil": true}], "18": [{"text": "Thanks for sharing.", "row": 1, "model": "5i-expansion/p18-model.webp", "activityArt": "5i-expansion/p18.webp", "silentWatch": true, "pencil": true}], "19": [{"text": "Could we practise together?", "row": 1, "model": "5i-expansion/p19-model.webp", "activityArt": "5i-expansion/p19.webp", "silentWatch": true, "pencil": true}]})){
 if(book.lessons[key]&&book.lessons[key].type!=='paper')throw Error('5I active folio already in use: '+key);
 book.lessons[key]={type:'listen',rows};
}
}
