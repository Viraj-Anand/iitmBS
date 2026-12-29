/* top of the page: the same two numbers, honest or cut axis */
(()=>{const box=$('#mem');if(!box)return;let f=0;const grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{grid.replaceChildren(...[['before',50],['after',55]].map(([n,v])=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:String(v)}),el('i',{text:'█'.repeat(Math.round((v-f)/(55-f)*10))}))));
    m.textContent=f?L('Axis cut at 45: the second bar looks twice as long.','Axis 45 se kata: doosri bar do guni dikhti hai.'):L('Axis from zero: the second bar is one tenth longer.','Axis zero se: doosri bar dasvan hissa lambi.')};
  box.append(row(btn('axis from 0',()=>{f=0;draw()}),btn('axis from 45',()=>{f=45;draw()},'btn quiet')),grid,m);onLang(draw)})();
