{
for(const q of [{"edition": "standard", "book": "5k", "page": 29, "idx": 3, "digit": "11", "audio": "sh-number-eleven-exact-ukcy.mp3", "cantoneseAt": 2.304}]){
 const a=paperReview[q.edition]?.[q.book]?.[q.page];
 if(a?.type!=='shapes'||a.targets[q.idx]!==q.digit||a.numberVoice?.[q.digit])throw Error('Unexpected number');
 (a.numberVoice||={})[q.digit]={audio:q.audio,cantoneseAt:q.cantoneseAt};
}}
