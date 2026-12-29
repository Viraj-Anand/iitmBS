/* top of the page: step a CMOS inverter through five input voltages and watch it flip */
(()=>{const box=$('#hero');if(!box)return;const VIN=[0,0.6,0.9,1.2,1.8],VOUT=[1.8,1.7,0.9,0.1,0];let i=0;const out=el('div'),m=say(),ctl=el('div');
const draw=()=>{out.replaceChildren(table([L('Vin (V)','Vin (V)'),L('Vout (V)','Vout (V)')],VIN.map((v,k)=>[k===i?v+' \u25c0':v,VOUT[k]])));
  m.textContent=i===0?L('Input low: pMOS on, output pulled high.','Input low: pMOS on, output high.'):i===2?L('Near the switching threshold, both transistors conduct.','Switching threshold ke paas, dono transistor on.'):i===4?L('Input high: nMOS on, output pulled low.','Input high: nMOS on, output low.'):L('Next input is marked.','Agla input marked hai.')};
onLang(()=>{ctl.replaceChildren(row(btn(L('Step','Step'),()=>{if(i<4)i++;draw()}),btn(L('Reset','Reset'),()=>{i=0;draw()},'btn quiet')));draw()});box.append(ctl,out,m)})();
