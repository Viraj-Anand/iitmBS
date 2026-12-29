(()=>{const D={'set A':[8,9,7,9,8,10,6,4],'set B':[2,3,4,6,9,11,12,13.6]};let k='set A';const o=el('div'),m=say();
  const draw=()=>{const v=D[k],mean=v.reduce((a,b)=>a+b,0)/v.length;o.replaceChildren(bars(v.map((_,i)=>'item '+(i+1)),v,0));m.textContent=L(`Mean = ${mean.toFixed(1)}. The summary alone does not show this shape.`,`Mean = ${mean.toFixed(1)}. Sirf summary ye shakal nahi dikhati.`)};
  body('d-ans').append(row(choice('data',Object.keys(D).map(x=>[x,x]),k,v=>{k=v;draw()})),o,m);onLang(draw)})();
