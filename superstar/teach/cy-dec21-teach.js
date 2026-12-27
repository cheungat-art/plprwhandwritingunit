'use strict';
for(const x of [{"book": "4j", "edition": "long", "page": 7, "row": 1, "english": "The first bus is here.", "clip": "CYdec21-113-paired.mp3", "cantoneseAt": 2.0, "line": 113, "english_source": "original-vocab-034-75321889.mp3", "english_range": [5.115, 6.8]}, {"book": "5f", "edition": "standard", "page": 3, "row": 1, "english": "school gate", "clip": "CYdec21-172-paired.mp3", "cantoneseAt": 1.665, "line": 172, "english_source": "REC128-cy-first-take.mp3", "english_range": [0, 1.35]}, {"book": "5f", "edition": "standard", "page": 4, "row": 1, "english": "bus stop", "clip": "CYdec21-173-paired.mp3", "cantoneseAt": 1.415, "line": 173, "english_source": "REC077-cy-retake16.mp3", "english_range": [0, 1.1]}]){
 const a=teaching[x.edition][x.book].lessons[x.page];
 const cue=a.rows.findIndex((v,n)=>(v.row||n+1)===x.row&&v.text===x.english);
 if(cue<0)throw new Error('CY lesson/prompt changed');
 const v=a.rows[cue];
 a.rows[cue]={...v,silentWatch:false,pairedTrack:x.clip,cantoneseAt:x.cantoneseAt};
}
