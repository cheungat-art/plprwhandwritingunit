{
for(const cue of [{"edition": "long", "book": "5h", "page": 13, "row": 1, "text": "A boat is in the harbour.", "clip": "sh-ukcy-useful-c14166210c1.mp3", "cantoneseAt": 2.979, "copyAt": 5.110083333333334}]){
 const lesson=teaching[cue.edition][cue.book].lessons[cue.page];
 const index=lesson.rows.findIndex((r,i)=>(r.row||i+1)===cue.row);
 const r=lesson.rows[index]; if(!r||r.text!==cue.text||(!r.silent&&r.pairedTrack))throw Error('Audio target changed: '+cue.text);
 const {silent,silentWatch,track,...keep}=r;
 lesson.rows[index]={...keep,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}}
