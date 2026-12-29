/* top of the page: follow one request through an API */
(()=>{const box=$('#mem');if(!box)return;const C=[['token ok',[1,1,1],200],['no token',[1,0,0],401],['unknown path',[1,0,0],404]];let c=0;const grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{const[,on,st]=C[c];grid.replaceChildren(...['middleware','handler','database'].map((n,i)=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:on[i]?'✓':'–'}))));m.textContent='GET /todos → '+L('status ','status ')+st};
  box.append(row(...C.map((x,i)=>btn(x[0],()=>{c=i;draw()},i?'btn quiet':'btn'))),grid,m);onLang(draw)})();
