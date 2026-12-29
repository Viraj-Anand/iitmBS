(()=>{const BOX=body('d-delay');let dist=1500,rate=5,size=1000,m=say(),out=el('div');
  const draw=()=>{const prop=(dist*1000/(2e8))*1000,trans=(size/(rate*1e6))*1000;
    out.replaceChildren(el('div',{class:'cell'},el('small',{text:L('propagation delay','propagation delay')}),el('b',{text:prop.toFixed(2)+' ms'})),
     el('div',{class:'cell'},el('small',{text:L('transmission delay','transmission delay')}),el('b',{text:trans.toFixed(3)+' ms'})),
     el('div',{class:'cell'},el('small',{text:L('total (no queueing)','total (bina queueing)')}),el('b',{text:(prop+trans).toFixed(2)+' ms'})));
    m.textContent=L(`Distance ${dist} km at 2\u00d710^8 m/s gives propagation delay; a ${size}-bit packet at ${rate} Mbps gives transmission delay.`,`${dist} km, 2\u00d710^8 m/s par, propagation delay deta hai; ${size}-bit packet, ${rate} Mbps par, transmission delay deta hai.`)};
  BOX.append(slider(L('Distance (km)','Distance (km)'),100,3000,100,dist,v=>String(v),v=>{dist=v;draw()}),
   slider(L('Link rate (Mbps)','Link rate (Mbps)'),1,20,1,rate,v=>String(v),v=>{rate=v;draw()}),
   slider(L('Packet size (bits)','Packet size (bits)'),200,4000,200,size,v=>String(v),v=>{size=v;draw()}),
   out,m);draw();onLang(draw);
})();
