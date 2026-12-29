(()=>{let a='next',b='next';const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{let log='logger',r;if(a==='send'){r=L('logger answered','logger ne jawab diya')}else if(a==='none'){r=L('request hangs','request latak gayi')}else{log+=' → auth';if(b==='send'){r='auth: 401'}else if(b==='none'){r=L('request hangs','request latak gayi')}else{log+=' → handler';r='handler: 200'}}o.textContent=log;m.textContent=L('Result: ','Natija: ')+r};
  const opts=[['next()','next'],['send','send'],['nothing','none']];
  body('d-chain').append(row('logger',choice('logger',opts,a,v=>{a=v;draw()})),row('auth',choice('auth',opts,b,v=>{b=v;draw()})),o,m);onLang(draw)})();
