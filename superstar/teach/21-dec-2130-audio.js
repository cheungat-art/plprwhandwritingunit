{
for(const cue of [{"edition": "long", "book": "5g", "page": 19, "row": 1, "text": "We packed the art box.", "clip": "sh-rechecked-ukcy-f99ff615f79a6.mp3", "cantoneseAt": 2.704, "copyAt": 5.335083333333333}, {"edition": "long", "book": "5j-extended", "page": 3, "row": 1, "text": "Thu 12 Mar", "clip": "sh-rechecked-ukcy-854d302133418.mp3", "cantoneseAt": 3.654, "copyAt": 6.28475}]){
 const rows=teaching[cue.edition]?.[cue.book]?.lessons[cue.page]?.rows;
 const i=rows?.findIndex((r,i)=>(r.row||i+1)===cue.row);
 const r=rows?.[i];
 if(!r||r.text!==cue.text||r.pairedTrack)throw Error('Expected silent target '+cue.text);
 const {track,silent,silentWatch,...keep}=r;
 rows[i]={...keep,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}}
