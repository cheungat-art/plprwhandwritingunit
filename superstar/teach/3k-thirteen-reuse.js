{
const rows=teaching.long['3k'].lessons[22]?.rows;
const r=rows?.[0];
if(!r||r.row!==1||r.text!=='13'||r.pairedTrack||!r.silentWatch) throw Error('Expected unvoiced 3K Optional p22 r1 cardinal thirteen');
const {track,silent,silentWatch,...keep}=r;
rows[0]={...keep,pairedTrack:"sh-3k-p22-cardinal-thirteen.mp3",cantoneseAt:2.129,copyAt:3.18,highlightAtCopy:true};
}
