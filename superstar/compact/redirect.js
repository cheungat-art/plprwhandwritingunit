'use strict';
const q=new URLSearchParams(location.search), dst=new URL('../teach/index.html',location.href);
for(const key of ['book','edition','page','row'])for(const val of q.getAll(key))dst.searchParams.append(key,val);
if(!q.has('edition'))dst.searchParams.set('edition','standard');
document.getElementById('open').href=dst.href;
location.replace(dst.href);
