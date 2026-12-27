{
for(const cue of [{"edition": "standard", "book": "4j", "page": 3, "row": 1, "text": "5 January", "clip": "sh-2230-exact-a5f19ae93d41.mp3", "cantoneseAt": 1.964, "copyAt": 3.2, "old": "original-vocab-031-f55b8df9.mp3", "model": "2238-date/date-model.webp", "activityArt": "2238-date/date-school-reception.webp", "pencil": true}, {"edition": "standard", "book": "5i", "page": 5, "row": 1, "text": "5 January", "clip": "sh-2230-exact-a5f19ae93d41.mp3", "cantoneseAt": 1.964, "copyAt": 3.2, "old": null}, {"edition": "long", "book": "5d", "page": 16, "row": 1, "text": "spare keys", "clip": "sh-2230-exact-bb8e99b8c553.mp3", "cantoneseAt": 1.408, "copyAt": 2.809833333333333, "old": null}]){
 const rows=teaching[cue.edition]?.[cue.book]?.lessons[cue.page]?.rows;
 const i=rows?.findIndex((r,i)=>(r.row||i+1)===cue.row);
 const r=rows?.[i];
 if(!r||r.text!==cue.text||(r.pairedTrack||null)!==cue.old)throw Error('Expected silent target '+cue.text);
 const {track,silent,silentWatch,...keep}=r;
 const bind=cue.model?{model:cue.model,activityArt:cue.activityArt,pencil:cue.pencil}:{};
 rows[i]={...keep,...bind,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}}
