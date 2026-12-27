{
 const lesson=teaching.standard['2e'].lessons[12], rows=lesson?.rows;
 if(!rows||rows.length!==1||rows[0].row!==2||rows[0].text!=='dog'||rows[0].pairedTrack!=='SH008.mp3') throw Error('2E Standard page 12 did not match the expected existing dog row');
 const word=(text,row)=>({text,row,model:'2e-standard-models/standard-'+text+'-model.webp',activityArt:'2e-art/'+text+'.webp',pencil:true});
 lesson.rows=[
 {...word('apple',1),silentWatch:true},
 {...rows[0],...word('dog',2)},
 {...word('goat',3),silentWatch:true}
 ];
}
