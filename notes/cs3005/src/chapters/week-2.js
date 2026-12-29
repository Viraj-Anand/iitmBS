(()=>{const b=[1,1,1,0,1,1,0,0],box=el('div',{class:'vars'}),m=say();
  const keys=el('div',{class:'seg',role:'group','aria-label':'bits'},...b.map((v,i)=>{const k=btn(String(v),()=>{b[i]^=1;k.textContent=b[i];k.setAttribute('aria-pressed',!!b[i]);draw()},'');k.setAttribute('aria-pressed',!!v);return k}));
  function draw(){const u=parseInt(b.join(''),2),s=b[0]?u-256:u,sm=(b[0]?-1:1)*(u&127);
    box.replaceChildren(...[['unsigned',u],['hex','0x'+u.toString(16).toUpperCase().padStart(2,'0')],['two\u2019s complement',neg(s,0)],['signed magnitude',neg(sm,0)],['ASCII',u>32&&u<127?String.fromCharCode(u):'-']].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:String(v)}))));
    m.textContent=b[0]?L('The first bit is 1, so the two\u2019s complement value is unsigned minus 256.','Pehla bit 1 hai, isliye two\u2019s complement = unsigned minus 256.'):L('The first bit is 0, so all three number readings agree.','Pehla bit 0 hai, isliye teeno number reading barabar hain.')}
  body('d-bits').append(keys,box,m);onLang(draw)})();
(()=>{let k=30;const m=say();const draw=()=>{let n=0;while(2**n<k)n++;m.textContent=L(`${k} different things need ${n} bits. ${n} bits give ${2**n} patterns, so ${2**n-k} stay unused.`,`${k} alag cheezon ko ${n} bits chahiye. ${n} bits se ${2**n} patterns, ${2**n-k} bekaar rehte hain.`)};
  body('d-need').append(slider('K',2,300,1,k,v=>String(v),v=>{k=v;draw()}),m);onLang(draw)})();
