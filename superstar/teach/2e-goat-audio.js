{
 const donor=teaching.long['2e'].lessons[10]?.rows?.[2];
 const rows=teaching.standard['2e'].lessons[12]?.rows, r=rows?.[2];
 if(!donor||donor.row!==3||donor.text!=='goat'||donor.pairedTrack!=='REC004-cy-retake16.mp3'||donor.cantoneseAt!==1.7827||!r||r.row!==3||r.text!=='goat'||r.pairedTrack||!r.silentWatch||!r.model||!r.activityArt)throw Error('2E Standard exact goat audio guard');
 const {silent,silentWatch,track,...kept}=r;
 rows[2]={...kept,pairedTrack:'sh-2e-std-p12-goat-copy.mp3',cantoneseAt:donor.cantoneseAt,copyAt:3.08,highlightAtCopy:true};
}
