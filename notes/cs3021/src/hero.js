/* top of the page: a two state machine that tells whether the number of 1s typed so far is even */
(()=>{const box=$('#mem');if(!box)return;let s='';const grid=el('div',{class:'cells'}),m=say();
  const even=()=>s.split('1').length%2===1;
  const draw=()=>{grid.replaceChildren(...[['even',even()],['odd',!even()]].map(([n,on])=>{const d=el('div',{class:'cell'},el('small',{text:'state'}),el('b',{text:n}),el('i',{text:on?'here':''}));d.setAttribute('aria-pressed',on);return d}));
    m.textContent=L(`Input: ${s||'ε'}. ${even()?'Accepted':'Rejected'}: the number of 1s is ${even()?'even':'odd'}.`,`Input: ${s||'ε'}. ${even()?'Accept':'Reject'}: 1 ki ginti ${even()?'even':'odd'} hai.`)};
  const act=row(btn('read 0',()=>{if(s.length<24)s+='0';draw()}),btn('read 1',()=>{if(s.length<24)s+='1';draw()}),btn('clear',()=>{s='';draw()},'btn quiet'));
  box.append(grid,act,m);onLang(draw)})();
