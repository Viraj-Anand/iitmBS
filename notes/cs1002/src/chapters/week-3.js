(()=>{
  let n=5;const pic=el('div'),m=say();
  function draw(){const rows=[];let total=0;for(let i=0;i<n;i++){total+=i;rows.push([i,total])}
    pic.replaceChildren(el('pre',{style:'line-height:1.7',text:'total = 0\nfor i in range(n):\n    total = total + i'}),tab([L('i','i'),L('total','total')],rows));
    m.textContent=L(`With n = ${n}, the loop runs for i = 0 up to ${n-1}, and total ends at ${total}.`,`n = ${n} ke saath, loop i = 0 se ${n-1} tak chalta hai, aur total ${total} par khatam hota hai.`)}
  body('d-trace').append(slider('n',1,8,1,n,v=>String(v),v=>{n=v;draw()}),pic,m);onLang(draw)
})();
