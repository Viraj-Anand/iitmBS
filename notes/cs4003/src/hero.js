/* top of the page: who can see one post, by audience setting (made up numbers) */
(()=>{const box=$('#mem');if(!box)return;let a=0;const A=[['friends',200,0],['friends of friends',40000,39800],['public',null,null]],grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{const[,n,s]=A[a];grid.replaceChildren(...[['can see',n===null?'anyone':n],['strangers',s===null?'anyone':s]].map(([k,v])=>el('div',{class:'cell'},el('small',{text:k}),el('b',{text:String(v)}))));
    m.textContent=a===0?L('Only people you accepted (example numbers).','Sirf jinhe aapne accept kiya (kalpit ginti).'):a===1?L('200 friends with 200 friends each: most viewers are strangers.','200 dost, har ek ke 200 dost: zyaadatar dekhne wale ajnabi.'):L('No limit, and copies may stay after you delete.','Koi seema nahi, delete ke baad bhi copy reh sakti hai.')};
  box.append(row(...A.map((x,i)=>btn(x[0],()=>{a=i;draw()},i?'btn quiet':'btn'))),grid,m);onLang(draw)})();
