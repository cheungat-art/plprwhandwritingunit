'use strict';
const phase4LetterPages={"standard":{"4a":{"4":"FED","5":"FED","6":"FED","7":"PBR","8":"PBR","9":"PBR","19":"FEDPBR","20":"NM","22":"FEDP","23":"BRNM"},"4c":{"3":"cos","4":"cos","5":"cos","6":"vwt","7":"vwt","8":"vwt","9":"csovwt"},"4d":{"3":"adg","4":"adg","5":"adg","6":"agd"},"4e":{"3":"uie","4":"uie","5":"eui","6":"eui"},"4f":{"3":"lky","4":"lky","5":"lky","6":"j","7":"j","8":"j","9":"lkyj"},"4g":{"3":"prn","4":"prn","5":"prn","6":"mhb","7":"mhb","8":"mhb","9":"prnmhb"},"4h":{"3":"fqx","4":"fqx","5":"fqx","6":"z","7":"z","8":"z","9":"qfxz"},"4b":{"3":"HKL","4":"HKL","5":"HKL","6":"UVW","7":"UVW","8":"UVW","9":"XYZ","10":"XYZ","11":"XYZ","12":"COQ","13":"COQ","14":"COQ","15":"GSA","16":"GSA","17":"GSA","18":"ITJ","19":"ITJ","20":"ITJ","27":"HKVWUL","28":"XYZCOQ","29":"GSAITJ","31":"XYZ","32":"QGSCOA","33":"JIT"}},"long":{"4a":{"4":"FED","5":"FED","6":"FED","7":"PBR","8":"PBR","9":"PBR","19":"FEDPBR","20":"NM","22":"FEDP","23":"BRNM"},"4c":{"3":"cos","4":"cos","5":"cos","6":"vwt","7":"vwt","8":"vwt","9":"csovwt"},"4d":{"3":"adg","4":"adg","5":"adg","6":"agd"},"4e":{"3":"uie","4":"uie","5":"eui","6":"eui"},"4f":{"3":"lky","4":"lky","5":"lky","6":"j","7":"j","8":"j","9":"lkyj"},"4g":{"3":"prn","4":"prn","5":"prn","6":"mhb","7":"mhb","8":"mhb","9":"prnmhb"}}};
for(const [edition,books] of Object.entries(phase4LetterPages))for(const [code,folios] of Object.entries(books)){
 paperReview[edition][code]??={};
 for(const [p,t] of Object.entries(folios))paperReview[edition][code][p]={type:'shapes',targets:[...t],instruction:'Choose a letter.',bilingual:true};
}
const phase4NumericPages={"standard":{"4a":{"10":["N","M","1"],"11":["N","M","1"],"12":["N","M","1"],"13":["2","3","4"],"14":["2","3","4"],"15":["2","3","4"],"16":["5"],"17":["5"],"18":["5"],"21":["5","1","2","3","4"]},"4b":{"21":["6","7","8"],"22":["6","7","8"],"23":["6","7","8"],"24":["9","10"],"25":["9","10"],"26":["9","10"],"30":["8","7","9","10","6"]}},"long":{"4a":{"10":["N","M","1"],"11":["N","M","1"],"12":["N","M","1"],"13":["2","3","4"],"14":["2","3","4"],"15":["2","3","4"],"16":["5"],"17":["5"],"18":["5"],"21":["5","1","2","3","4"]}}};
for(const [edition,books] of Object.entries(phase4NumericPages))for(const [code,folios] of Object.entries(books))for(const [p,targets] of Object.entries(folios)){
 const mixed=targets.some(t=>/^[A-Z]$/.test(t));
 paperReview[edition][code][p]={type:'shapes',targets,instruction:mixed?'Choose a model.':targets.length>1?'Choose a number.':'Watch the number.',bilingual:mixed};
}
const phase4SupplementPages={
 standard:{'4b':{34:['6','7','8','9','10']},'4j':{8:['A','B','C','a','b','c','1','2','3']}},
 long:{'4j':{8:['A','B','C','a','b','c','1','2','3'],19:['K','k','Y','y','T','t'],20:['12','13','24'],21:['B','b','D','d','H','h'],22:['V','K','Q']}}
};
for(const [edition,books] of Object.entries(phase4SupplementPages))for(const [code,folios] of Object.entries(books))for(const [p,targets] of Object.entries(folios)){
 const bilingual=targets.some(t=>/^[A-Za-z]$/.test(t));
 paperReview[edition][code] ||= {};
 paperReview[edition][code][p]={type:'shapes',targets,instruction:bilingual?'Choose a model.':'Choose a number.',bilingual};
}
