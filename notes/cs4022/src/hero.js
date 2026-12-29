/* top of the page: walk a virtual address through a tiny two-level page table */
(()=>{const box=$('#mem');if(!box)return;let va=0x2043;const grid=el('div',{class:'cells'}),m=say();
  const bits=v=>v.toString(2).padStart(16,'0'),vpn=v=>(v>>6)&0x3ff,off=v=>v&0x3f,pa=v=>((vpn(v)+0x100)<<6)|off(v);
  const draw=()=>{grid.replaceChildren(...[['VPN',vpn(va).toString(16)],['offset',off(va).toString(16)],['physical',pa(va).toString(16)]].map(([n,val])=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:'0x'+val}))));
    m.textContent=L(`Virtual address 0x${va.toString(16)}: the page table turns the VPN into a frame number, the offset stays the same.`,`Virtual address 0x${va.toString(16)}: page table VPN ko frame number mein badalta hai, offset wahi rehta hai.`)};
  const act=row(btn('-0x40',()=>{va=Math.max(0,va-0x40);draw()},'btn quiet'),btn('+0x40',()=>{va+=0x40;draw()}),btn('+1',()=>{va++;draw()},'btn quiet'));
  box.append(grid,act,m);onLang(draw)})();
