{
for(const q of [{"edition": "standard", "book": "5k", "page": 34, "digit": "80", "idx": 1, "audio": "sh-number-80-context-ukcy.mp3", "cantoneseAt": 2.454, "cy": "CY071.mp3", "enEvidence": {"file": "/tmp/sh-next-1936/en/d0f9e6acdb0e49.wav", "expected": "Number eighty.", "variant": "Number eighty.", "phonemes": ["nˈʌmbə ˈAti."], "seconds": 2.15, "readings": ["number 80", "number 80"], "accepted": true}, "correlation": [0.9985789060592651, 0.9943616390228271]}]){
 const a=paperReview[q.edition]?.[q.book]?.[q.page];
 if(a?.type!=='shapes'||a.targets[q.idx]!==q.digit||a.numberVoice?.[q.digit])throw Error('Unexpected number name target '+JSON.stringify(q));
 (a.numberVoice||={})[q.digit]={audio:q.audio,cantoneseAt:q.cantoneseAt};
}
}
