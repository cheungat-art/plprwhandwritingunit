{
const rows=teaching.standard['5j-extended'].lessons[20]?.rows;
const r=rows?.[0];
if(!r||r.row!==1||r.text!=='Queue here.'||r.pairedTrack||!r.silentWatch||!r.model||!r.activityArt) throw Error('Expected silent 5J Extended Standard p20 Queue here.');
const {track,silent,silentWatch,...keep}=r;
rows[0]={...keep,pairedTrack:'sh-5je-std-p20-queue.mp3',cantoneseAt:1.7241,copyAt:3.08,highlightAtCopy:true};
}
