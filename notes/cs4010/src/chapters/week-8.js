(()=>{let r='user';const sig=s=>[...s+'secret'].reduce((a,c)=>(a*31+c.charCodeAt(0))%100000,7),good=sig('{"role":"user"}'),o=el('pre',{class:'c'}),m=say();
  const draw=()=>{const p='{"role":"'+r+'"}';o.textContent='payload: '+p+'\nsignature sent: '+good+'\nserver computes: '+sig(p);m.textContent=sig(p)===good?L('Signature matches: accepted.','Signature mila: manzoor.'):L('Signature does not match: rejected.','Signature nahi mila: reject.')};
  body('d-jwt').append(row(choice('role',[['user','user'],['admin','admin']],r,v=>{r=v;draw()})),o,m);onLang(draw)})();
