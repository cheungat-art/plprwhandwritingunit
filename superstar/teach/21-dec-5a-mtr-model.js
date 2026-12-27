{
const l=teaching.standard['5a'].lessons[36],r=l.rows[0];
if(r.text!=='Tsuen Wan'||r.pairedTrack!=='original-vocab-071-0538dd6e.mp3'||r.model)throw Error('5A MTR target changed');
const {track,pairedTrack,cantoneseAt,copyAt,...keep}=r;
l.rows[0]={...keep,...{"text": "MTR", "model": "5a-mtr-copy.png", "pairedTrack": "sh-ukcy-5a-mtr-exact.mp3", "cantoneseAt": 2.304, "copyAt": 3.255541666666667, "highlightAtCopy": true}};
}
