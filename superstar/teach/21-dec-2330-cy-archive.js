{
for(const cue of [{"edition": "long", "book": "4j", "page": 3, "row": 1, "text": "8 January", "clip": "sh-cy-2330-exact-08486abd0562.mp3", "cantoneseAt": 2.829, "copyAt": 4.27475, "old": null}, {"edition": "standard", "book": "4j", "page": 10, "row": 3, "text": "me too", "clip": "sh-cy-2330-exact-62a8a7b87198.mp3", "cantoneseAt": 2.004, "copyAt": 3.279875, "old": null}, {"edition": "standard", "book": "4j", "page": 12, "row": 1, "text": "The bag is in the box.", "clip": "sh-cy-2330-exact-07438d33bec9.mp3", "cantoneseAt": 2.829, "copyAt": 4.648375, "old": null}]){
 const rows=teaching[cue.edition]?.[cue.book]?.lessons[cue.page]?.rows;
 const i=rows?.findIndex((r,i)=>(r.row||i+1)===cue.row);
 const r=rows?.[i];
 if(!r||!r.model||r.text!==cue.text||(r.pairedTrack||null)!==cue.old)throw Error('Expected silent target '+cue.text);
 const {track,silent,silentWatch,...keep}=r;
 const bind=cue.model?{model:cue.model,activityArt:cue.activityArt,pencil:cue.pencil}:{};
 rows[i]={...keep,...bind,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}}
