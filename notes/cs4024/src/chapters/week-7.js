(()=>{const BOX=body('d-saw');let size=1000,rtt=20,rate=1,out=el('div'),m=say();
  const draw=()=>{const trans=size/(rate*1e6)*1000,u=trans/(trans+rtt);
    out.replaceChildren(el('div',{class:'cell'},el('small',{text:L('transmission time','transmission time')}),el('b',{text:trans.toFixed(3)+' ms'})),
      el('div',{class:'cell'},el('small',{text:'RTT'}),el('b',{text:rtt+' ms'})),
      el('div',{class:'cell'},el('small',{text:L('utilisation','utilisation')}),el('b',{text:(u*100).toFixed(1)+'%'})));
    m.textContent=L(`Only ${(u*100).toFixed(1)}% of the time is spent actually sending; the rest is spent waiting for the ACK to come back.`,`Sirf ${(u*100).toFixed(1)}% waqt bhejne mein lagta hai; baaki ACK ka intezaar karne mein jaata hai.`)};
  BOX.append(slider(L('Frame size (bits)','Frame size (bits)'),200,4000,200,size,v=>String(v),v=>{size=v;draw()}),
   slider(L('Link rate (Mbps)','Link rate (Mbps)'),1,10,1,rate,v=>String(v),v=>{rate=v;draw()}),
   slider(L('RTT (ms)','RTT (ms)'),5,100,5,rtt,v=>String(v),v=>{rtt=v;draw()}),out,m);draw();onLang(draw);
})();
(()=>{const N=7,BOX=body('d-srep');let lost=3,m=say(),out=el('div');
  const draw=()=>{const win=[...Array(N)].map((_,i)=>i+1);
    out.replaceChildren(el('div',{class:'scroll'},el('div',{class:'gline',style:'position:static;display:flex;gap:4px'},...win.map(i=>el('span',{class:'gbar',style:`position:static;width:32px;${i===lost?'opacity:.4':''}`},el('i',{text:String(i)}))))));
    m.textContent=L(`Packet ${lost} is lost. Selective Repeat only resends packet ${lost}; packets ${win.filter(i=>i!==lost).join(', ')} already arrived and are kept, not resent.`,`Packet ${lost} kho gaya. Selective Repeat sirf packet ${lost} dobara bhejta hai; packets ${win.filter(i=>i!==lost).join(', ')} pehle hi pahunch chuke hain aur rakhe jaate hain, dobara nahi bhejte.`)};
  BOX.append(slider(L('Which packet is lost','Kaunsa packet kho gaya'),1,N,1,lost,v=>String(v),v=>{lost=v;draw()}),out,m);draw();onLang(draw);
})();
