/* top of the page: how many steps four methods need as the input grows */
(()=>{const box=$('#hero');if(!box)return;let k=4;const out=el('div');
  function draw(){const n=2**k,R=[['Binary search','log n',k],['One pass','n',n],['Merge sort','n log n',n*k],['Insertion sort, worst','n²/2',n*(n-1)/2]],max=Math.log2(R[3][2]+1);
    out.replaceChildren(el('p',{class:'lab',text:`n = ${n.toLocaleString('en-IN')}`}),...R.map(([name,f,v])=>el('div',{style:'margin:0 0 10px'},el('div',{text:`${name} (${f}): ${Math.round(v).toLocaleString('en-IN')}`}),el('div',{style:`height:10px;border-radius:5px;background:var(--a);width:${Math.max(2,100*Math.log2(v+1)/max)}%`}))),el('p',{class:'say',text:L('Bars use a log scale, or the last one would hide the rest.','Bars log scale par hain, warna aakhri bar baaki sab chhupa deta.')}))}
  box.append(slider(L('Input size','Input size'),2,20,1,k,v=>'2^'+v,v=>{k=v;draw()}),out);onLang(draw)})();
