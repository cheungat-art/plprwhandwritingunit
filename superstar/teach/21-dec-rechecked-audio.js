{
for(const cue of [{"edition": "long", "book": "2e", "page": 10, "row": 1, "text": "apple", "clip": "sh-ukcy-recheck-c452f8f9c788.mp3", "cantoneseAt": 1.329, "copyAt": 2.3947083333333334}, {"edition": "long", "book": "4i", "page": 7, "row": 1, "text": "bus", "clip": "sh-ukcy-recheck-b0266ae9be6e.mp3", "cantoneseAt": 1.529, "copyAt": 2.6157916666666665}]){
 const lesson=teaching[cue.edition][cue.book].lessons[cue.page];
 const i=lesson?.rows?.findIndex(r=>Number(r.row||1)===cue.row);
 const r=lesson?.rows?.[i];
 if(!r||r.text!==cue.text||r.pairedTrack)throw Error('Unexpected audio target '+JSON.stringify(cue));
 const {track,silent,silentWatch,...keep}=r;
 lesson.rows[i]={...keep,pairedTrack:cue.clip,cantoneseAt:cue.cantoneseAt,copyAt:cue.copyAt,highlightAtCopy:true};
}
}
