(()=>{let k=3;const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{o.textContent=L('leaves at most 2^k = ','leaves zyada se zyada 2^k = ')+2**k;m.textContent=L('Against C(100, k) subsets to try by brute force: ','Brute force C(100, k) subsets: ')+Math.round([...Array(k)].reduce((r,_,i)=>r*(100-i)/(i+1),1)).toLocaleString('en-IN')};
  body('d-branch').append(slider('k',1,12,1,k,v=>v,v=>{k=v;draw()}),o,m);onLang(draw)})();
