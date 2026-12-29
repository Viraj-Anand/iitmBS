/* top of the page: move one value and watch mean and median */
(()=>{const box=$('#net2');if(!box)return;const base=[35,42,48,51,55,58,61,66,70];let v=90;const pic=el('div'),m=say();
  function draw(){const d=[...base,v],W=440,g=svg(W,150,L('Dot plot of marks','Marks ka dot plot'));g.style.cssText='display:block;width:100%';const X=x=>20+x/200*(W-40);
    g.append(S('path',{d:`M20 100H${W-20}`,style:'stroke:var(--rule);stroke-width:2'}));d.forEach((x,i)=>g.append(S('circle',{cx:X(x),cy:90,r:7,style:'fill:'+(i===9?'var(--o)':'var(--a)')+';opacity:.85'})));
    [[mean(d),'mean','var(--o)',40],[median(d),'median','var(--a)',130]].forEach(([x,n,c,y])=>g.append(S('path',{d:`M${X(x)} ${Math.min(y,90)+6}V${Math.max(y,90)-6}`,style:`stroke:${c};stroke-width:2;stroke-dasharray:4 3`}),S('text',{x:X(x),y,'text-anchor':'middle',style:`font:600 13px sans-serif;fill:${c}`},`${n} ${nf(x,1)}`)));
    pic.replaceChildren(g);m.textContent=L(`Mean ${nf(mean(d),1)}, median ${nf(median(d),1)}. One far value drags the mean, the median hardly moves.`,`Mean ${nf(mean(d),1)}, median ${nf(median(d),1)}. Ek door ki value mean ko kheenchti hai, median lagbhag wahi rehta hai.`)}
  box.append(pic,el('div',{class:'dctl'},slider(L('Tenth student','Daswan student'),0,200,5,v,x=>String(x),x=>{v=x;draw()})),m);onLang(draw)})();
