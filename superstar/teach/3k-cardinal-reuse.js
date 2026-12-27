{
const rows=teaching.long['3k'].lessons[27]?.rows;
const r=rows?.[0];
if(!r||r.row!==1||r.text!=='9'||r.pairedTrack||!r.silentWatch) throw Error('Expected unvoiced 3K Optional p27 r1 cardinal nine');
const {track,silent,silentWatch,...keep}=r;
rows[0]={...keep,pairedTrack:"sh-3k-p27-cardinal-nine.mp3",cantoneseAt:1.904,copyAt:2.90,highlightAtCopy:true};
}
