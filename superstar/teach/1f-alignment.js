const oneFAligned={"8":["A","M"],"9":["A","N"],"15":["N"],"16":["M"],"18":["M","A"],"19":["N","M"],"11":["A"],"12":["M","N"],"13":["M","N"],"14":["A"]};

if(typeof paperReview!=='undefined'){
 paperReview.long['1f']||={};
 for(const [page,targets] of Object.entries(oneFAligned)){
  paperReview.long['1f'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
}
if(typeof teaching!=='undefined')for(const [page,targets] of Object.entries(oneFAligned)){
 teaching.long['1f'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
}
if(typeof teaching!=='undefined')for(const n of [7,10,17])delete teaching.long['1f'].lessons[n];
const oneDAligned={"9":["C","S"],"10":["O","Q"],"11":["C","G"],"12":["Q","J"],"13":["O"],"14":["C","O"],"15":["J","S"],"20":["G","Q"],"21":["S","C"],"16":["C","O"],"17":["Q","G"],"18":["S","J"],"19":["O","Q","C"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1d']||={};
  for(const [page,targets] of Object.entries(oneDAligned))paperReview.long['1d'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneDAligned))teaching.long['1d'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const n of [22,23])delete teaching.long['1d'].lessons[n];
 }
 
const oneGAligned={"8":["V"],"9":["W"],"10":["X"],"11":["Y"],"12":["Z"],"13":["V","X"],"14":["Y","Z"],"19":["W","Z"],"20":["X","Y"],"15":["V","W"],"16":["X","Y"],"17":["Z"],"18":["Y","V","Z","W","X"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1g']||={};
  for(const [page,targets] of Object.entries(oneGAligned))paperReview.long['1g'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneGAligned))teaching.long['1g'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const n of [21,22])delete teaching.long['1g'].lessons[n];
 }
 
const oneEAligned={"8":["D"],"9":["P","R"],"10":["B"],"11":["B","K"],"12":["D","P"],"13":["R","K"],"14":["P","B"],"19":["D","R"],"20":["K","P"],"15":["D","B"],"16":["P","R"],"17":["K"],"18":["B","K","R"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1e']||={};
  for(const [page,targets] of Object.entries(oneEAligned))paperReview.long['1e'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneEAligned))teaching.long['1e'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const n of [21,22])delete teaching.long['1e'].lessons[n];
 }
 
const oneIAligned={"3":["1"],"4":["2"],"5":["3"],"6":["4"],"7":["5"],"8":["1"],"9":["2"],"10":["3"],"11":["1","4"],"12":["2","5"],"13":["4","5"],"14":["4","5"],"19":["2","5"],"20":["1","3","4"],"15":["1","2","3"],"16":["1","2","4","5"],"17":["3","5"],"18":["2","4","1","5","3"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1i']||={};
  for(const [page,targets] of Object.entries(oneIAligned))paperReview.long['1i'][page]={type:'shapes',numberVoice:targets.includes('2')?{'2':{audio:'REC121-cy-first-take.mp3',cantoneseAt:1.4688}}:{},targets,instruction:'Choose a number.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneIAligned))teaching.long['1i'].lessons[page]={type:'review',mode:'shapes',glyph:targets.join('   ')};
  for(const n of [21,22])delete teaching.long['1i'].lessons[n];
 }
 
const oneJAligned={"3":["6"],"4":["7"],"5":["8"],"6":["9"],"7":["10"],"8":["6","9"],"9":["6","8"],"10":["7"],"11":["8"],"12":["9"],"13":["10"],"14":["6","10"],"15":["7","8"],"20":["8","10"],"21":["6","9","10"],"16":["9","10"],"17":["6","8","9"],"18":["7"],"19":["8","6","10","7","9"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1j']||={};
  for(const [page,targets] of Object.entries(oneJAligned))paperReview.long['1j'][page]={type:'shapes',numberVoice:{},once:true,targets,instruction:'Choose a number.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneJAligned))teaching.long['1j'].lessons[page]={type:'review',mode:'shapes',glyph:targets.join('   ')};
  for(const n of [22,23])delete teaching.long['1j'].lessons[n];
 }
 
const oneCAligned={"10":["T","L"],"11":["L","F","E"],"12":["H","E"],"13":["L"],"14":["H"],"15":["I","T"],"16":["E","F"],"17":["U","L"],"18":["F","L"],"19":["I","U"],"20":["T","H","E"],"32":["U","T"],"33":["H","I"],"34":["F","H","U"],"21":["L","F","E"],"22":["T","I"],"23":["H","E","F"],"24":["L","U","T"],"25":["U"],"26":["H","I"],"27":["F","H","L"],"28":["E","T","U"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['1c']||={};
  for(const [page,targets] of Object.entries(oneCAligned))paperReview.long['1c'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(oneCAligned))teaching.long['1c'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const n of [29,30,31,35,36])delete teaching.long['1c'].lessons[n];
 }
 
const twoFAligned={"6":["u"],"7":["i"],"8":["e"],"9":["u","i","e"],"10":["U u","I i","E e","U","u","I","i","E","e"],"12":["u","i"],"13":["e"],"14":["U u","I i","E e","U","u","I","i","E","e"],"15":["i","e","u"],"17":["e","u"],"19":["I i","I","i"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['2f']||={};
  for(const [page,targets] of Object.entries(twoFAligned))paperReview.long['2f'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a letter.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(twoFAligned))teaching.long['2f'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
 }
 
const twoAAligned={"12":["1"],"13":["2"],"14":["3"],"15":["F"],"17":["D"],"18":["P"],"19":["P","B"],"20":["P","R"],"21":["N"],"22":["M"],"23":["N 1","N","1"],"25":["2"],"26":["3"],"27":["E","F"],"28":["N","M"],"37":["D","R"],"38":["E 3","F 2","E","3","F","2"],"39":["B D P","B","D","P"],"40":["2","3","1"],"41":["D","E"],"42":["M 2","N 3","M","2","N","3"],"43":["F","N"],"44":["M"],"45":["R","P","N"],"46":["R","E"],"29":["F","E","D","P"],"30":["B","P","R"],"31":["N","M"],"32":["3","1","2"],"33":["P","D","B"],"35":["F","R"],"36":["P","R","M"],"34":["F 1","B 2","P 3","F","1","B","2","P","3"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['2a']||={};
  for(const [page,targets] of Object.entries(twoAAligned))paperReview.long['2a'][page]={type:'shapes',bilingual:true,numberVoice:targets.includes('2')?{'2':{audio:'REC121-cy-first-take.mp3',cantoneseAt:1.4688}}:{},targets,countDots:Number(page)>=12&&Number(page)<=14?Number(page)-11:0,instruction:'Choose a model.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(twoAAligned))teaching.long['2a'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const page of [16,24])delete teaching.long['2a'].lessons[page];
  teaching.long['2a'].lessons[47]={type:'review',mode:'name',glyph:'✎',style:'lines'};
 }
 
const twoBAligned={"12":["4"],"13":["5"],"14":["6"],"15":["H"],"17":["L"],"18":["U","L"],"19":["U"],"20":["V","W"],"21":["X"],"22":["Y","X"],"23":["Z"],"25":["4"],"26":["5"],"27":["H","K","L"],"28":["6"],"29":["H","K","L","U"],"31":["W","Z","V"],"34":["H","K"],"37":["H","U"],"38":["L 4","K 6","L","4","K","6"],"39":["V Y Z","V","Y","Z"],"40":["6","4","5"],"41":["Y","X"],"42":["W 5","X 4","W","5","X","4"],"43":["K","V"],"44":["6"],"45":["Z","W","L"],"46":["L","U"],"30":["V","W","X","Y"],"32":["4","5","6"],"33":["W","V"],"36":["X","Y","Z"],"35":["U 4","Y 5","Z 6","U","4","Y","5","Z","6"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['2b']||={};
  for(const [page,targets] of Object.entries(twoBAligned))paperReview.long['2b'][page]={type:'shapes',bilingual:true,targets,countDots:Number(page)>=12&&Number(page)<=14?Number(page)-8:0,instruction:'Choose a model.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(twoBAligned))teaching.long['2b'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const page of [16,24])delete teaching.long['2b'].lessons[page];
  teaching.long['2b'].lessons[47]={type:'review',mode:'name',glyph:'✎',style:'lines'};
 }
 
const twoCAligned={"12":["7"],"13":["8"],"14":["9"],"15":["10"],"16":["C","O"],"18":["C","G"],"19":["S"],"20":["T","I"],"21":["A"],"22":["I"],"23":["T","J"],"25":["7"],"26":["8"],"27":["9"],"28":["10"],"29":["7","9"],"30":["8","9"],"31":["O","G","S"],"32":["Q","A","J"],"39":["7","10","8"],"41":["C 8","J 7","C","8","J","7"],"43":["S","I","G"],"44":["Q","O"],"45":["9","7","10"],"46":["A 8","T 9","A","8","T","9"],"33":["C","O","Q","G","S"],"34":["A","I","T"],"35":["J"],"36":["7","8","9","10"],"37":["O","C"],"38":["T","J","A"],"40":["G 7","O 8","A 9","G","7","O","8","A","9"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['2c']||={};
  for(const [page,targets] of Object.entries(twoCAligned))paperReview.long['2c'][page]={type:'shapes',bilingual:true,targets,countDots:Number(page)>=12&&Number(page)<=15?Number(page)-5:0,instruction:'Choose a model.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(twoCAligned))teaching.long['2c'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  for(const page of [17,24,42])delete teaching.long['2c'].lessons[page];
  teaching.long['2c'].lessons[47]={type:'review',mode:'name',glyph:'✎',style:'lines'};
 }
 
const twoEAligned={"6":["a","d","g"],"7":["d","g"],"8":["a","g"],"9":["A a","D d","G g","A","a","D","d","G","g"],"11":["g"],"12":["a","d","g"],"13":["d","g"],"14":["A a","D d","G g","A","a","D","d","G","g"],"15":["a","d","g"]};

 if(typeof paperReview!=='undefined'){
  paperReview.long['2e']||={};
  for(const [page,targets] of Object.entries(twoEAligned))paperReview.long['2e'][page]={type:'shapes',bilingual:true,targets,instruction:'Choose a model.'};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,targets] of Object.entries(twoEAligned))teaching.long['2e'].lessons[page]={type:'review',mode:'letters',glyph:targets.join('   ')};
  teaching.long['2e'].lessons[10]={type:'listen',rows:[
   {row:1,text:'apple',silent:true,model:'2e-models/apple.webp'},
   {row:2,text:'dog',pairedTrack:'SH008.mp3',cantoneseAt:1.7872,model:'2e-models/dog.webp'},
   {row:3,text:'goat',pairedTrack:'REC004-cy-retake16.mp3',cantoneseAt:1.7827,model:'2e-models/goat.webp'}
  ]};
 }
 if(typeof learnerArt!=='undefined')for(const [i,key] of ['apple','dog','goat'].entries())learnerArt['long:2e:10:'+(i+1)]='2e-art/'+key+'.webp';
 
const threeAAligned={"4":{"targets":["F"],"instruction":"Copy F. Keep its middle bar shorter than its top bar."},"5":{"targets":["E"],"instruction":"Copy E. Check the top, middle and bottom bars."},"6":{"targets":["D"],"instruction":"Copy D. Make its big curve meet the stem at both ends."},"7":{"targets":["P"],"instruction":"Copy P. Bring the curve back to the middle of the stem."},"8":{"targets":["B"],"instruction":"Copy B. Keep the upper curve smaller than the lower curve."},"9":{"targets":["R"],"instruction":"Copy R. Start the sloping leg from the middle."},"10":{"targets":["N"],"instruction":"Copy N. Look where the sloping line meets the stems."},"11":{"targets":["M"],"instruction":"Copy M. Look where its two sloping lines meet."},"12":{"targets":["N","M"],"instruction":"Copy each letter. Notice how many sloping lines it has."},"13":{"targets":["F","E","D","P","B","R"],"instruction":"Copy the letter onto the label below it."},"14":{"targets":["N","M"],"instruction":"Copy one letter onto each tab underneath."},"23":{"targets":["P","B"],"instruction":"Copy each letter. Look for the two curves on B."},"15":{"targets":["F","E","D"],"instruction":"Copy each letter on the lines."},"16":{"targets":["D","P","B"],"instruction":"Copy each letter on the lines."},"17":{"targets":["N","M","R"],"instruction":"Copy each letter on the lines."},"18":{"targets":["E","R","N"],"instruction":"Copy each letter on the lines."}};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeAAligned))paperReview.long['3a'][page]={type:'shapes',bilingual:true,keepInstruction:true,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeAAligned))teaching.long['3a'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
 }
 
const threeBAligned={"3":{"targets":["H"],"instruction":"Copy H. Join the two stems with the middle bar."},"4":{"targets":["K"],"instruction":"Copy K. Check where the sloping strokes meet."},"5":{"targets":["L"],"instruction":"Copy L. Turn right along the bottom line."},"6":{"targets":["U"],"instruction":"Copy U. Round the bottom without making a point."},"7":{"targets":["V"],"instruction":"Copy V. Make the two slants meet at the bottom."},"8":{"targets":["W"],"instruction":"Copy W. Keep both low points on the bottom line."},"9":{"targets":["X"],"instruction":"Copy X. Cross the two slants in the middle."},"10":{"targets":["Y"],"instruction":"Copy Y. Start the last stroke where the slants meet."},"11":{"targets":["Z"],"instruction":"Copy Z. Join the right end of the top to the left end of the bottom."},"12":{"targets":["H","K","L","U","V","W"],"instruction":"Copy the letter onto the label directly below it."},"13":{"targets":["X","Y","Z"],"instruction":"Copy each letter to the space underneath."},"22":{"targets":["H","K"],"instruction":"Copy H and K. Compare the middle bar and the slants."},"23":{"targets":["L","U"],"instruction":"Copy L and U. Check which letter has a corner."},"14":{"targets":["U","V"],"instruction":"Copy each letter on the lines."},"15":{"targets":["W","X","Y"],"instruction":"Copy each letter on the lines."},"16":{"targets":["L","K","Z"],"instruction":"Copy each letter on the lines."},"17":{"targets":["H","U","W"],"instruction":"Copy each letter on the lines."}};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeBAligned))paperReview.long['3b'][page]={type:'shapes',bilingual:true,keepInstruction:true,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeBAligned))teaching.long['3b'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
 }
 
const threeDLetters={"3":{"targets":["c"],"instruction":"Copy c. Leave a clear opening on the right."},"4":{"targets":["o"],"instruction":"Copy o. Bring the curve back to its starting point."},"5":{"targets":["s"],"instruction":"Copy s. Keep the letter inside the band."},"6":{"targets":["v"],"instruction":"Copy v. Meet the bottom line at one point."},"7":{"targets":["w"],"instruction":"Copy w. Touch the bottom line at both low points."},"8":{"targets":["t"],"instruction":"Copy t. Start above the band and cross near its top line."},"9":{"targets":["c","s","o","v","w","t"],"instruction":"Copy each letter. Look for curves and sloping lines."}};
const threeDVocab={"10":[{"row":1,"text":"fox","model":"3d-models/p10-r1.webp","pairedTrack":"SH018-cy-first-take.mp3","cantoneseAt":1.7613},{"row":2,"text":"box","model":"3d-models/p10-r2.webp","pairedTrack":"SH016.mp3","cantoneseAt":1.7995}],"11":[{"row":1,"text":"tape","model":"3d-models/p11-r1.webp","pairedTrack":"SH045.mp3","cantoneseAt":1.8801},{"row":2,"text":"bottle","model":"3d-models/p11-r2.webp","pairedTrack":"SH065.mp3","cantoneseAt":1.5748}],"12":[{"row":1,"text":"Look! A kite!","model":"3d-models/p12-r1.webp","pairedTrack":"SH024.mp3","cantoneseAt":2.0437}],"21":[{"row":1,"text":"two cups","model":"3d-models/p21-r1.webp","pairedTrack":"original-vocab-008-ab1ea6d1.mp3","cantoneseAt":1.693}],"22":[{"row":1,"text":"school gate","model":"3d-models/p22-r1.webp","pairedTrack":"REC128-cy-first-take.mp3","cantoneseAt":1.8006}],"23":[{"row":1,"text":"Stand back, please.","model":"3d-models/p23-r1.webp","pairedTrack":"SH031.mp3","cantoneseAt":2.2838}],"13":[{"text":"top","row":1,"pairedTrack":"SH001.mp3","cantoneseAt":1.8392,"model":"3d-models/p13-r1.webp"},{"text":"cow","row":2,"pairedTrack":"SH002.mp3","cantoneseAt":1.8919,"model":"3d-models/p13-r2.webp"}],"14":[{"text":"sit","row":1,"pairedTrack":"SH003.mp3","cantoneseAt":1.6972,"model":"3d-models/p14-r1.webp"},{"text":"stop","row":2,"pairedTrack":"SH004.mp3","cantoneseAt":1.8159,"model":"3d-models/p14-r2.webp"}],"15":[{"row":1,"text":"this cup","model":"3d-models/p15-r1.webp","silent":true},{"text":"this toy","row":2,"pairedTrack":"SH006.mp3","cantoneseAt":2.1637,"model":"3d-models/p15-r2.webp"}],"16":[{"text":"I want this.","row":1,"pairedTrack":"SH007.mp3","cantoneseAt":1.8602,"model":"3d-models/p16-r1.webp"}]};
const threeDArt={"long:3d:10:1":"verified-art/2f7e1b904619af894562.webp","long:3d:10:2":"art/3h-14-1-colour.webp","long:3d:11:1":"art/4d-13-2-colour.webp","long:3d:11:2":"art/4i-16-2-colour.webp","long:3d:12:1":"art/3i-14-1-colour.webp","long:3d:21:1":"standard-art/scene-two-cups.webp","long:3d:22:1":"review-art/5j-extended-16-print-context.webp","long:3d:23:1":"art/3j-19-1-colour.webp","long:3d:15:1":"3d-models/this-cup-crayon.webp"};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeDLetters))paperReview.long['3d'][page]={type:'shapes',bilingual:true,keepInstruction:true,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeDLetters))teaching.long['3d'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
  for(const [page,rows] of Object.entries(threeDVocab))teaching.long['3d'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeDArt);
 
const threeELetters={"3":{"targets":["a"],"instruction":"Copy a. Close the curve before the short downstroke.","bilingual":true},"4":{"targets":["d"],"instruction":"Copy d. Its tall stroke reaches above the band.","bilingual":true},"5":{"targets":["g"],"instruction":"Copy g. Its tail curves below the bottom line.","bilingual":true},"6":{"targets":["a","d","g"],"instruction":"Copy each letter. Keep the round part inside the band.","bilingual":true},"10":{"targets":["a d","a g","d a"],"instruction":"Copy each pair. Leave a small space between the letters.","bilingual":false}};
const threeEVocab={"7":[{"row":1,"text":"dad","model":"3e-models/p7-r1.webp","pairedTrack":"REC069-cy-retake16.mp3","cantoneseAt":1.7827},{"row":2,"text":"map","model":"3e-models/p7-r2.webp","pairedTrack":"SH064.mp3","cantoneseAt":1.8549}],"8":[{"row":1,"text":"goat","model":"3e-models/p8-r1.webp","pairedTrack":"REC004-cy-retake16.mp3","cantoneseAt":1.7827},{"row":2,"text":"mug","model":"3e-models/p8-r2.webp","pairedTrack":"SH039.mp3","cantoneseAt":1.7445}],"9":[{"row":1,"text":"Wait at the gate.","model":"3e-models/p9-r1.webp","pairedTrack":"SH094.mp3","cantoneseAt":2.0701}],"18":[{"row":1,"text":"Hang up the bag.","model":"3e-models/p18-r1.webp","pairedTrack":"SH052.mp3","cantoneseAt":2.0284}],"19":[{"row":1,"text":"The tag is on the bag.","model":"3e-models/p19-r1.webp","pairedTrack":"SH049.mp3","cantoneseAt":2.4703}],"13":[{"row":1,"text":"Do it again.","model":"3e-models/p13-r1.webp","pairedTrack":"SH011.mp3","cantoneseAt":1.86}],"11":[{"text":"dog","row":1,"pairedTrack":"SH008.mp3","cantoneseAt":1.7872,"model":"3e-models/p11-r1.webp"},{"text":"bag","row":2,"pairedTrack":"SH009.mp3","cantoneseAt":1.7904,"model":"3e-models/p11-r2.webp"}],"12":[{"text":"Go to the seat.","row":1,"pairedTrack":"SH010.mp3","cantoneseAt":2.0687,"model":"3e-models/p12-r1.webp"}]};
const threeEArt={"long:3e:7:1":"verified-art/6a33a6056fac59b174e7.webp","long:3e:7:2":"art/4i-16-1-colour.webp","long:3e:8:1":"verified-art/8ec75474406af48206f3.webp","long:3e:8:2":"art/4c-16-1-colour.webp","long:3e:9:1":"verified-art/5g-aligned-12-art.webp","long:3e:18:1":"art/4e-15-1-colour.webp","long:3e:19:1":"art/4d-16-1-colour.webp","long:3e:13:1":"3e-models/do-it-again-crayon.webp"};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeELetters))paperReview.long['3e'][page]={type:'shapes',bilingual:v.bilingual,keepInstruction:true,once:!v.bilingual,closePair:!v.bilingual,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeELetters))teaching.long['3e'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
  for(const [page,rows] of Object.entries(threeEVocab))teaching.long['3e'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeEArt);
 
const threeGLetters={"3":{"targets":["p"],"instruction":"Copy p. Start at the top of the band. The stem goes below it."},"4":{"targets":["r"],"instruction":"Copy r. Make one small turn at the top."},"5":{"targets":["n"],"instruction":"Copy n. Keep the whole letter inside the band."},"6":{"targets":["m"],"instruction":"Copy m. Both humps touch the top of the band."},"7":{"targets":["h"],"instruction":"Copy h. Start the stem above the band."},"8":{"targets":["b"],"instruction":"Copy b. Keep the bump inside the band."},"9":{"targets":["p","r","n","m","h","b"],"instruction":"Copy each letter. Notice which stems go above or below the band."},"13":{"targets":["p","r","n"],"instruction":"Copy each letter twice. Give the tail of p room below the band."}};
const threeGVocab={"10":[{"row":1,"text":"lamp","model":"3g-models/p10-r1.webp","pairedTrack":"SH041.mp3","cantoneseAt":1.4942},{"row":2,"text":"bell","model":"3g-models/p10-r2.webp","pairedTrack":"REC115-cy-upload19.mp3","cantoneseAt":1.7613}],"11":[{"row":1,"text":"one ruler","model":"3g-models/p11-r1.webp","pairedTrack":"SH060.mp3","cantoneseAt":1.836},{"row":2,"text":"water bottle","model":"3g-models/p11-r2.webp","pairedTrack":"REC105-cy-retake16.mp3","cantoneseAt":1.9504}],"12":[{"row":1,"text":"Can I borrow a ruler?","model":"3g-models/p12-r1.webp","pairedTrack":"SH062.mp3","cantoneseAt":2.4596}],"21":[{"row":1,"text":"Zip up your pencil case.","model":"3g-models/p21-r1.webp","pairedTrack":"REC127-cy-retake16.mp3","cantoneseAt":2.5379}],"22":[{"row":1,"text":"Put the map in your bag.","model":"3g-models/p22-r1.webp","pairedTrack":"SH066.mp3","cantoneseAt":2.4062}],"23":[{"row":1,"text":"I can lift the bag.","model":"3g-models/p23-r1.webp","pairedTrack":"REC122-cy-first-take.mp3","cantoneseAt":2.2254}],"14":[{"row":1,"text":"pen","model":"3g-models/p14-r1.webp","silent":true},{"row":2,"text":"mat","model":"3g-models/p14-r2.webp","silent":true}],"15":[{"text":"Put it in the box.","row":1,"pairedTrack":"SH014.mp3","cantoneseAt":2.1153,"model":"3g-models/p15-r1.webp"}],"16":[{"text":"Can you help me?","row":1,"pairedTrack":"SH015.mp3","cantoneseAt":2.0081,"model":"3g-models/p16-r1.webp"}]};
const threeGArt={"long:3g:10:1":"art/4c-17-2-colour.webp","long:3g:10:2":"verified-art/wave4-bell.webp","long:3g:11:1":"art/4g-16-1-colour.webp","long:3g:11:2":"verified-art/c64aea544c1e08652d47.webp","long:3g:12:1":"art/4g-17-1-colour.webp","long:3g:21:1":"review-art/5j-extended-15-print-context.webp","long:3g:22:1":"art/4i-17-1-colour.webp","long:3g:23:1":"verified-art/crayon-lift-the-bag.webp","long:3g:14:1":"3g-models/art-p14-r1.webp","long:3g:14:2":"3g-models/art-p14-r2.webp"};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeGLetters))paperReview.long['3g'][page]={type:'shapes',bilingual:true,keepInstruction:true,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeGLetters))teaching.long['3g'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
  for(const [page,rows] of Object.entries(threeGVocab))teaching.long['3g'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeGArt);
 
const threeHLetters={"3":{"targets":["f"],"instruction":"Copy f. Start above the band. Make the short crossbar last."},"4":{"targets":["q"],"instruction":"Copy q. Keep the round part in the band and the tail below it."},"5":{"targets":["x"],"instruction":"Copy x. Keep both strokes inside the band."},"6":{"targets":["z"],"instruction":"Copy z. Touch the top and bottom of the band."},"7":{"targets":["f","q"],"instruction":"Copy each letter twice. Notice where it goes outside the band."},"8":{"targets":["x","z"],"instruction":"Copy each letter twice. Keep both letters inside the band."},"9":{"targets":["f","q","x","z"],"instruction":"Copy each letter. Check where it touches the band."},"13":{"targets":["f","q","x","z"],"instruction":"Copy each letter. Notice the shape and stroke direction."}};
const threeHVocab={"10":[{"row":1,"text":"foot","model":"3h-models/p10-r1.webp","pairedTrack":"REC079-cy-retake16.mp3","cantoneseAt":1.3954},{"row":2,"text":"football","model":"3h-models/p10-r2.webp","pairedTrack":"REC080-cy-retake16.mp3","cantoneseAt":1.668}],"11":[{"row":1,"text":"footpath","model":"3h-models/p11-r1.webp","pairedTrack":"REC107-cy-retake16.mp3","cantoneseAt":2.0173},{"row":2,"text":"Exit B","model":"3h-models/p11-r2.webp","pairedTrack":"SH033.mp3","cantoneseAt":1.9036}],"12":[{"row":1,"text":"Queue here.","model":"3h-models/p12-r1.webp","pairedTrack":"REC132-cy-first-take.mp3","cantoneseAt":1.7241}],"21":[{"row":1,"text":"Keep left.","model":"3h-models/p21-r1.webp","pairedTrack":"REC131-cy-first-take.mp3","cantoneseAt":1.7801}],"22":[{"row":1,"text":"Turn off the tap.","model":"3h-models/p22-r1.webp","pairedTrack":"REC138-cy-upload19.mp3","cantoneseAt":2.1075}],"23":[{"row":1,"text":"First, meet by the gate.","model":"3h-models/p23-r1.webp","pairedTrack":"SH067.mp3","cantoneseAt":2.5866}],"14":[{"text":"box","row":1,"pairedTrack":"SH016.mp3","cantoneseAt":1.7995,"model":"3h-models/p14-r1.webp"},{"text":"zip","row":2,"pairedTrack":"SH017.mp3","cantoneseAt":1.7211,"model":"3h-models/p14-r2.webp"}],"15":[{"row":1,"text":"fox","model":"3h-models/p15-r1.webp","pairedTrack":"SH018-cy-first-take.mp3","cantoneseAt":1.7613},{"text":"fix","row":2,"pairedTrack":"SH019.mp3","cantoneseAt":1.8169,"model":"3h-models/p15-r2.webp"}],"16":[{"text":"I am finished.","row":1,"pairedTrack":"SH020.mp3","cantoneseAt":1.9567,"model":"3h-models/p16-r1.webp"}]};
const threeHArt={"long:3h:10:1":"verified-art/ea77b3d83aa2c64e59eb.webp","long:3h:10:2":"verified-art/6b2c60022f67c8f75785.webp","long:3h:11:1":"verified-art/da62c8185f75c63bfa0c.webp","long:3h:11:2":"art/4a-26-2-colour.webp","long:3h:12:1":"review-art/5j-extended-20-print-context.webp","long:3h:21:1":"review-art/5j-extended-19-print-context.webp","long:3h:22:1":"review-art/5j-extended-26-print-context.webp","long:3h:23:1":"art/4i-18-1-colour.webp","long:3h:14:1":"3h-models/art-p14-r1.webp","long:3h:14:2":"3h-models/art-p14-r2.webp","long:3h:15:1":"3h-models/art-p15-r1.webp","long:3h:15:2":"3h-models/art-p15-r2.webp"};

 if(typeof paperReview!=='undefined'){
  for(const [page,v] of Object.entries(threeHLetters))paperReview.long['3h'][page]={type:'shapes',bilingual:true,keepInstruction:true,targets:v.targets,instruction:v.instruction};
 }
 if(typeof teaching!=='undefined'){
  for(const [page,v] of Object.entries(threeHLetters))teaching.long['3h'].lessons[page]={type:'review',mode:'letters',glyph:v.targets.join('   ')};
  for(const [page,rows] of Object.entries(threeHVocab))teaching.long['3h'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeHArt);
 
const threeIVocab={"3":[{"row":1,"text":"a sports cap","model":"3i-models/p3-r1.webp","pairedTrack":"SH083.mp3","cantoneseAt":1.978,"pencil":true},{"row":2,"text":"water bottle","model":"3i-models/p3-r2.webp","pairedTrack":"REC105-cy-retake16.mp3","cantoneseAt":1.9504,"pencil":true}],"4":[{"row":1,"text":"piano","model":"3i-models/p4-r1.webp","pairedTrack":"REC116-cy-first-take.mp3","cantoneseAt":1.6649,"pencil":true},{"row":2,"text":"bell","model":"3i-models/p4-r2.webp","pairedTrack":"REC115-cy-upload19.mp3","cantoneseAt":1.7613,"pencil":true}],"5":[{"row":1,"text":"Where is the bus?","model":"3i-models/p5-r1.webp","pairedTrack":"original-vocab-057-576666a9.mp3","cantoneseAt":2.004,"pencil":true}],"6":[{"row":1,"text":"Hello, Lee!","model":"3i-models/p6-r1.webp","pairedTrack":"SH027.mp3","cantoneseAt":1.9026,"pencil":true}],"7":[{"row":1,"text":"The cup is on the tray.","model":"3i-models/p7-r1.webp","pairedTrack":"original-vocab-033-3e598a3d.mp3","cantoneseAt":2.374,"pencil":true}],"8":[{"row":1,"text":"Is this your key?","model":"3i-models/p8-r1.webp","pairedTrack":"SH056.mp3","cantoneseAt":2.1003,"pencil":true}],"9":[{"row":1,"text":"Yes, it is my key.","model":"3i-models/p9-r1.webp","pairedTrack":"SH057.mp3","cantoneseAt":2.3903,"pencil":true}],"10":[{"row":1,"text":"It is under the chair.","model":"3i-models/p10-r1.webp","pairedTrack":"SH055.mp3","cantoneseAt":2.3093,"pencil":true}],"19":[{"row":1,"text":"Look at the key.","model":"3i-models/p19-r1.webp","pairedTrack":"original-vocab-018-28499d73.mp3","cantoneseAt":1.852,"pencil":true}],"11":[{"text":"strap","row":1,"pairedTrack":"SH021.mp3","cantoneseAt":1.893,"model":"3i-models/p11-r1.webp","pencil":true},{"text":"zip","row":2,"pairedTrack":"SH017.mp3","cantoneseAt":1.7211,"model":"3i-models/p11-r2.webp","pencil":true}],"12":[{"text":"Where is the hat?","row":1,"pairedTrack":"SH022.mp3","cantoneseAt":2.0667,"model":"3i-models/p12-r1.webp","pencil":true}],"13":[{"text":"It is on the chair.","row":1,"pairedTrack":"SH023.mp3","cantoneseAt":2.1933,"model":"3i-models/p13-r1.webp","pencil":true}],"14":[{"text":"Look! A kite!","row":1,"pairedTrack":"SH024.mp3","cantoneseAt":2.0437,"model":"3i-models/p14-r1.webp","pencil":true}]};
const threeIStandard={"5":[{"text":"Where is the library?","row":1,"model":"3i-models/standard-p5-r1.webp","silent":true,"silentWatch":true,"pencil":true}],"6":[{"text":"Look! A turtle.","row":1,"model":"3i-models/standard-p6-r1.webp","silent":true,"silentWatch":true,"pencil":true}],"7":[{"text":"I can see the bus.","row":1,"model":"3i-models/standard-p7-r1.webp","silent":true,"silentWatch":true,"pencil":true}],"8":[{"text":"Where is the ball?","row":1,"model":"3i-models/standard-p8-r1.webp","silent":true,"silentWatch":true,"pencil":true},{"text":"It is in the box.","row":2,"model":"3i-models/standard-p8-r2.webp","silent":true,"silentWatch":true,"pencil":true}],"9":[{"text":"I can hear the bell.","row":1,"model":"3i-models/standard-p9-r1.webp","silent":true,"silentWatch":true,"pencil":true}]};
const threeIArt={"long:3i:3:1":"art/5e-14-1-colour.webp","long:3i:3:2":"verified-art/c64aea544c1e08652d47.webp","long:3i:4:1":"verified-art/wave4-REC116.webp","long:3i:4:2":"verified-art/wave4-bell.webp","long:3i:5:1":"standard-art/library-look-for-bus.webp","long:3i:6:1":"art/3j-17-1-colour.webp","long:3i:7:1":"standard-art/library-cup-on-tray.webp","long:3i:8:1":"art/4f-18-1-colour.webp","long:3i:9:1":"art/4f-19-1-colour.webp","long:3i:10:1":"art/4f-17-1-colour.webp","long:3i:19:1":"standard-art/local-point-to-key.webp","standard:3i:5:1":"3i-models/standard-art-library.webp","standard:3i:6:1":"3i-models/standard-art-turtle.webp","standard:3i:7:1":"3i-models/standard-art-bus.webp","standard:3i:8:1":"3i-models/standard-art-box.webp","standard:3i:8:2":"3i-models/standard-art-box.webp","standard:3i:9:1":"3i-models/standard-art-bell.webp"};

 if(typeof teaching!=='undefined'){
  for(const [page,rows] of Object.entries(threeIVocab))teaching.long['3i'].lessons[page]={type:'listen',rows};
  for(const [page,rows] of Object.entries(threeIStandard))teaching.standard['3i'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeIArt);
 if(typeof paperReview!=='undefined'){
  const choice=paperReview.standard['3i'][10];
  choice.rows[0]={...choice.rows[0],art:'3i-models/standard-art-box.webp',model:'3i-models/standard-p10-answer.webp',modelAlt:'It is in the box.'};
 }
 
const threeJVocab={"3":[{"row":1,"text":"book return","model":"3j-models/p3-r1.webp","pairedTrack":"REC130-cy-retake16.mp3","cantoneseAt":1.9028,"pencil":true}],"4":[{"row":1,"text":"Hold the handrail.","model":"3j-models/p4-r1.webp","pairedTrack":"SH118.mp3","cantoneseAt":2.1327,"pencil":true}],"5":[{"row":1,"text":"Wait for the green man.","model":"3j-models/p5-r1.webp","pairedTrack":"SH120.mp3","cantoneseAt":2.3463,"pencil":true}],"6":[{"row":1,"text":"Wet umbrellas here","model":"3j-models/p6-r1.webp","pairedTrack":"SH113-cy-first-take.mp3","cantoneseAt":2.2687,"pencil":true}],"7":[{"row":1,"text":"school gate","model":"3j-models/p7-r1.webp","pairedTrack":"REC128-cy-first-take.mp3","cantoneseAt":1.8006,"pencil":true},{"row":2,"text":"Queue here.","model":"3j-models/p7-r2.webp","pairedTrack":"REC132-cy-first-take.mp3","cantoneseAt":1.7241,"pencil":true}],"8":[{"row":1,"text":"Open your pencil case.","model":"3j-models/p8-r1.webp","pairedTrack":"SH114.mp3","cantoneseAt":2.5231,"pencil":true}],"9":[{"row":1,"text":"One bun, please.","model":"3j-models/p9-r1.webp","pairedTrack":"SH112.mp3","cantoneseAt":2.1831,"pencil":true}],"10":[{"row":1,"text":"Return books in the slot.","model":"3j-models/p10-r1.webp","pairedTrack":"SH116.mp3","cantoneseAt":2.6259,"pencil":true}],"11":[{"row":1,"text":"Use the stairs.","model":"3j-models/p11-r1.webp","pairedTrack":"REC133-cy-first-take.mp3","cantoneseAt":2.0628,"pencil":true}],"12":[{"row":1,"text":"Turn off the tap.","model":"3j-models/p12-r1.webp","pairedTrack":"REC138-cy-upload19.mp3","cantoneseAt":2.1075,"pencil":true}],"13":[{"row":1,"text":"We wait at the crossing.","model":"3j-models/p13-r1.webp","pairedTrack":"REC137-cy-retake16.mp3","cantoneseAt":2.2378,"pencil":true},{"row":2,"text":"The tram stops here.","model":"3j-models/p13-r2.webp","pairedTrack":"original-vocab-063-24682908.mp3","cantoneseAt":2.196,"pencil":true}],"14":[{"row":1,"text":"Put the cup on the tray.","model":"3j-models/p14-r1.webp","pairedTrack":"REC134-cy-first-take.mp3","cantoneseAt":2.386,"pencil":true}],"15":[{"row":1,"text":"Keep your seat belt on.","model":"3j-models/p15-r1.webp","pairedTrack":"SH115.mp3","cantoneseAt":2.4503,"pencil":true}],"16":[{"text":"OPEN","row":1,"pairedTrack":"SH025.mp3","cantoneseAt":1.6214,"model":"3j-models/p16-r1.webp","pencil":true},{"text":"CLOSED","row":2,"pairedTrack":"SH026.mp3","cantoneseAt":1.6361,"model":"3j-models/p16-r2.webp","pencil":true}],"17":[{"text":"Hello, Lee!","row":1,"pairedTrack":"SH027.mp3","cantoneseAt":1.9026,"model":"3j-models/p17-r1.webp","pencil":true},{"text":"See you later.","row":2,"pairedTrack":"SH028.mp3","cantoneseAt":2.0032,"model":"3j-models/p17-r2.webp","pencil":true}],"18":[{"text":"We went to the park.","row":1,"pairedTrack":"SH029.mp3","cantoneseAt":2.2324,"model":"3j-models/p18-r1.webp","pencil":true},{"text":"We saw a duck.","row":2,"pairedTrack":"SH030.mp3","cantoneseAt":2.0694,"model":"3j-models/p18-r2.webp","pencil":true}],"19":[{"text":"Stand back, please.","row":1,"pairedTrack":"SH031.mp3","cantoneseAt":2.2838,"model":"3j-models/p19-r1.webp","pencil":true}]};
const threeJArt={"long:3j:3:1":"review-art/5j-extended-18-print-context.webp","long:3j:4:1":"3j-models/new-art-handrail.webp","long:3j:5:1":"standard-art/local-wait-at-the-kerb.webp","long:3j:6:1":"verified-art/wave4-SH113.webp","long:3j:7:1":"review-art/5j-extended-16-print-context.webp","long:3j:7:2":"review-art/5j-extended-20-print-context.webp","long:3j:8:1":"3j-models/new-art-pencil-case.webp","long:3j:9:1":"3j-models/new-art-bun.webp","long:3j:10:1":"3j-models/new-art-return-slot.webp","long:3j:11:1":"review-art/5j-extended-21-print-context.webp","long:3j:12:1":"review-art/5j-extended-26-print-context.webp","long:3j:13:1":"review-art/5j-extended-25-print-context.webp","long:3j:13:2":"standard-art/5j-5-1.webp","long:3j:14:1":"review-art/5j-extended-22-print-context.webp","long:3j:15:1":"art/5j-extended-30-1-colour.webp","long:3j:16:2":"art/3j-16-2-colour.webp","long:3j:16:1":"art/3j-16-1-colour.webp","long:3j:17:1":"art/3j-17-1-colour.webp","long:3j:17:2":"art/3j-17-2-colour.webp","long:3j:18:1":"art/3j-18-1.png","long:3j:18:2":"art/3j-18-2-colour.webp","long:3j:19:1":"art/3j-19-1-colour.webp"};

 if(typeof teaching!=='undefined'){
  for(const [page,rows] of Object.entries(threeJVocab))teaching.long['3j'].lessons[page]={type:'listen',rows};
 }
 if(typeof learnerArt!=='undefined')Object.assign(learnerArt,threeJArt);
 