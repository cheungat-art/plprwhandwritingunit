{
 const standard=teaching.standard['4j']?.lessons[7]?.rows;
 const optional=teaching.long['4j']?.lessons[7]?.rows;
 if(standard?.length!==1 || standard[0].text!=='The first bus is here.' || standard[0].pairedTrack!=='original-vocab-034-75321889.mp3' || optional?.[0].pairedTrack!=='CYdec21-113-paired.mp3')throw Error('4J route changed');
 const {track,silent,silentWatch,...keep}=standard[0];
 standard[0]={...keep,...{"text": "The first bus is at the front.", "pairedTrack": "sh-4j-standard-p7-at-the-front-ukcy.mp3", "cantoneseAt": 2.824, "copyAt": 5.473958333333333, "highlightAtCopy": true, "model": "4j-standard-bus/model.webp", "activityArt": "4j-standard-bus/art.webp", "pencil": true, "row": 1}};
}
