/* top of the page: the accounting equation stays balanced */
(()=>{const box=$('#hero');if(!box)return;const T=[['Owner brings cash','Owner cash lagata hai',{cash:500},{eq:500}],['Take a bank loan','Bank loan lo',{cash:300},{li:300}],['Buy a machine for cash','Cash se machine khareedo',{cash:-200,other:200},{}],['Sell service for cash','Service cash mein becho',{cash:150},{eq:150}],['Pay salary','Salary do',{cash:-80},{eq:-80}]];
  let done=[];const out=el('div'),m=say(),ctl=el('div');
  const draw=()=>{const s={cash:0,other:0,li:0,eq:0};done.forEach(i=>[T[i][2],T[i][3]].forEach(o=>Object.keys(o).forEach(k=>s[k]+=o[k])));out.replaceChildren(table([L('Account','Khaata'),L('Amount','Rakam')],[['Cash',s.cash],[L('Other assets','Baaki assets'),s.other],[L('Liabilities','Liabilities'),s.li],['Equity',s.eq]]));
    m.textContent=L(`Assets ${s.cash+s.other} = Liabilities ${s.li} + Equity ${s.eq}`,`Assets ${s.cash+s.other} = Liabilities ${s.li} + Equity ${s.eq}`)};
  onLang(()=>{ctl.replaceChildren(row(...T.map((t,i)=>btn(L(t[0],t[1]),()=>{done.push(i);draw()})),btn(L('Clear','Saaf'),()=>{done=[];draw()})));draw()});box.append(ctl,out,m)})();
