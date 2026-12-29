/* top of the page: trace a tiny function step by step */
(()=>{const box=$('#net2');if(!box)return;let n=5;const pic=el('div'),m=say();
  function run(nn){const steps=[];let total=0;for(let i=1;i<=nn;i++){total+=i;steps.push([i,total])}return steps}
  function draw(){const steps=run(n);
    pic.replaceChildren(el('pre',{class:'scroll',style:'line-height:1.7',text:`def total_upto(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    return total`}),
      tab([L('i','i'),L('total','total')],steps));
    m.textContent=L(`total_upto(${n}) returns ${steps.length?steps.at(-1)[1]:0}. Each pass through the loop adds one more number to total.`,`total_upto(${n}) ka jawab ${steps.length?steps.at(-1)[1]:0} hai. Loop ka har chakkar total mein ek aur number jodta hai.`)}
  box.append(pic,el('div',{class:'dctl'},slider(L('n','n'),1,10,1,n,v=>String(v),v=>{n=v;draw()})),m);onLang(draw)})();
