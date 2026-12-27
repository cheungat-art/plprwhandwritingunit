{
const entries=[{"edition":"long","book":"3k","page":19,"row":1,"text":"11","old":null,"clip":"sh-uk-cy-exact-eleven-copy.mp3","cantoneseAt":2.155,"copyAt":3.345}];
for(const c of entries){
 const rows=teaching[c.edition]?.[c.book]?.lessons[c.page]?.rows;
 const i=rows?.findIndex((r,i)=>(r.row||i+1)===c.row);
 const r=rows?.[i];
 if(!r||r.text!==c.text||(r.pairedTrack||null)!==c.old||!r.silentWatch||!r.model)throw Error('Exact British and CY patch mismatch for '+c.text);
 const {silent,silentWatch,track,...keep}=r;
 rows[i]={...keep,pairedTrack:c.clip,cantoneseAt:c.cantoneseAt,copyAt:c.copyAt,highlightAtCopy:true};
}}
