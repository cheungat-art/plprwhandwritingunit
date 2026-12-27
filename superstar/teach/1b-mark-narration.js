{
for(const cue of [{"page": 5, "title": "Down and across", "clip": "sh-ready-1b-p5.mp3", "cyAt": 7.515, "en": [[0.25, 0, 1.35, 0.5], [2.325, 0.5, 3.695, 0.5], [4.765, 0.5, 6.325, 1]], "cy": [[0.18, 0, 1.7356, 0.5], [2.3496, 0.5, 3.0207, 0.5], [3.3479, 0.5, 4.8405, 1]], "enScript": "Draw down. Lift your pencil. Draw from left to right.", "cyScript": "先由上向下畫。提起筆，再由左向右畫。", "cyCorr": 0.9934859871864319, "line": 30}, {"page": 6, "title": "Round the bend", "clip": "sh-ready-1b-p6.mp3", "cyAt": 6.29, "en": [[0.22, 0, 1.05, 0.25925931269139973], [1.95, 0.25925931269139973, 3.12, 0.7366897605477971], [4.125, 0.7366897605477971, 5.175, 1.0]], "cy": [[0.6069, 0, 1.4658, 0.25925931269139973], [1.7748, 0.25925931269139973, 2.468, 0.7366897605477971], [2.7657, 0.7366897605477971, 3.6907, 1.0]], "enScript": "Go up. Round the bend. Then down.", "cyScript": "向上畫，轉過彎，再向下畫。", "cyCorr": 0.9938880205154419, "line": 31}]){
 const model=teaching.standard['1b'].lessons[cue.page];
 if(model?.type!=='mark'||model.title!==cue.title)throw Error('1B mark route changed');
 model.markNarration=cue;
}
}
