'use strict';
for(const [code, pages] of Object.entries(phase2Print.standard)) {
 if(code==='3a')continue;
 const old=paperReview.standard[code]||{};
 paperReview.standard[code]=Object.fromEntries(Object.entries(pages).filter(([,r])=>Number.isInteger(r.old)&&old[r.old]).map(([p,r])=>[p,old[r.old]]));
}
