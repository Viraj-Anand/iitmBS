(()=>{const box=body('d-msff'),out=el('div'),m=say(),ctl=el('div');let clk=0,d=1,master=0,slave=0;
const draw=()=>{out.replaceChildren(table([L('Clock','Clock'),L('D input','D input'),L('Master (captures when clock low)','Master (captures when clock low)'),L('Slave / Q (updates when clock high)','Slave / Q (updates when clock high)')],[[clk,d,master,slave]]));
  m.textContent=clk===0?L('Clock low: master is transparent and follows D.','Clock low: master transparent, D follow karta.'):L('Clock high: master is frozen, slave now copies it to Q.','Clock high: master freeze, slave ab Q mein copy karta.')};
onLang(()=>{ctl.replaceChildren(choice(L('D input','D input'),[[L('0','0'),0],[L('1','1'),1]],d,x=>{d=x;if(clk===0)master=d;draw()}),btn(L('Toggle clock','Clock toggle karo'),()=>{clk=1-clk;if(clk===0)master=d;else slave=master;draw()}));draw()});
box.append(ctl,out,m)})();
