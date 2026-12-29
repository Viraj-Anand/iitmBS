(()=>{const ages=[21,22,26,28,31,34,39,23];let w=1;const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const g={};ages.forEach(a=>{const lo=Math.floor(a/w)*w;g[lo]=(g[lo]||0)+1});const keys=Object.keys(g).map(Number).sort((a,b)=>a-b);o.textContent=keys.map(k=>(w===1?k:k+'-'+(k+w-1))+': '+g[k]).join('   ');const kmin=Math.min(...Object.values(g));m.textContent='k = '+kmin+(kmin<2?L('  (someone is unique)','  (koi akela hai)'):'')};
  body('d-kanon').append(row(choice('width',[['1',1],['5',5],['10',10],['20',20]],w,v=>{w=v;draw()})),o,m);onLang(draw)})();
sorter('d-law',['GDPR','HIPAA','FERPA','COPPA'],[
 ['A college posts marks with names without permission','College ne bina ijazat naam ke saath marks lagaye',2,'Student records.','Student records.'],
 ['A US clinic leaks a patient file','US clinic ki patient file leak',1,'Health data.','Health data.'],
 ['A kids game site collects emails of 9 year olds with no parent consent','Bachchon ki site bina parents ke email le',3,'Children under 13.','13 se chhote.'],
 ['An EU user asks a site to erase their data','EU user data mitane ko kahe',0,'Right to erasure.','Mitane ka adhikaar.']]);
