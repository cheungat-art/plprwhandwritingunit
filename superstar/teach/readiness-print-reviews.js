'use strict';
// Two printed name-practice sheets were inserted before the earlier review folios.
for (const code of ['1h','1i','1j']) {
 const old=paperReview.standard[code];
 paperReview.standard[code]=Object.fromEntries(Object.entries(old).map(([p,model])=>[Number(p)+2,model]));
}
