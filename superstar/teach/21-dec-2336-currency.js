{
for(const cue of [{"edition": "standard", "book": "5k", "page": 41, "row": 3, "text": "€5", "clip": "sh-cy-2336-exact-64a4988f0cce.mp3", "cantoneseAt": 2.779, "copyAt": 4.037166666666667, "old": null}, {"edition": "long", "book": "5h", "page": 17, "row": 1, "text": "ticket office", "clip": "sh-cy-2336-exact-b27f95179ae0.mp3", "cantoneseAt": 2.729, "copyAt": 4.302875, "old": null}, {"edition": "long", "book": "5j", "page": 19, "row": 1, "text": "Keep one hand on the rail.", "clip": "sh-cy-2336-exact-84ad629c6088.mp3", "cantoneseAt": 2.729, "copyAt": 5.060291666666667, "old": null}]){
 const rows=teaching[cue.edition]?.[cue.book]?.lessons[cue.page]?.rows;
 const i=rows?.findIndex((r,i)=>(r.row||i+1)===cue.row);
 const r=rows?.[i];
 if(!r||!r.model||r.text!==cue.text||(r.pairedTrack||null)!==cue.old)throw Error('Expected silent target '+cue.text);
 const {track,silent,silentWatch,...keep}=r;
 const bind=cue.model?{model:cue.model,activityArt:cue.activityArt,pencil:cue.pencil}:{};
 rows[i]={...keep,...bind,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}}
