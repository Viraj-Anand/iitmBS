/* top of the page: a packet's delay adds up as it crosses one link */
(()=>{const box=$('#mem');if(!box)return;let size=4,rate=2,dist=1000,m=say(),grid=el('div',{class:'cells'});
  const trans=()=>+(size/rate).toFixed(2),prop=()=>+(dist/200000*1000).toFixed(2);
  const draw=()=>{grid.replaceChildren(...[['transmission (ms)',trans()],['propagation (ms)',prop()],['total (ms)',+(trans()+prop()).toFixed(2)]].map(([n,v])=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:String(v)}))));
    m.textContent=L(`A ${size} Kb packet at ${rate} Mbps over ${dist} km: transmission and propagation add up to the total delay.`,`${size} Kb packet, ${rate} Mbps par, ${dist} km door: transmission aur propagation jud kar total delay bante hain.`)};
  const act=row(btn('+1 Mbps',()=>{rate++;draw()}),btn('-1 Mbps',()=>{rate=Math.max(1,rate-1);draw()},'btn quiet'),btn('+200 km',()=>{dist+=200;draw()}));
  box.append(grid,act,m);draw();onLang(draw)})();
