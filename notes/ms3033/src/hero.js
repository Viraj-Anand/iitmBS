/* top of the page: who pays a tax */
(()=>{const box=$('#hero');if(!box)return;const v={b:1,d:1,t:20},out=el('div'),m=say(),ctl=el('div');
  const draw=()=>{const q0=80/(v.b+v.d),p0=20+v.d*q0,q=Math.max(0,(80-v.t)/(v.b+v.d)),pb=100-v.b*q,ps=20+v.d*q;
    const c=plot(420,300,L('Demand, supply and the tax wedge','Demand, supply aur tax ka gap'),0,80,0,110);c.curve(x=>100-v.b*x,'--b');c.curve(x=>20+v.d*x,'--o');c.line([[q,ps],[q,pb]],'--a');c.dot(q,pb);c.dot(q,ps,'--o');out.replaceChildren(c.p);
    const share=v.t?Math.round(100*(pb-p0)/v.t):0;m.textContent=L(`Buyers pay ${f2(pb)}, sellers keep ${f2(ps)}. Buyers carry ${share}% of the tax.`,`Buyer ${f2(pb)} deta hai, seller ko ${f2(ps)} milta hai. Buyer par tax ka ${share}%.`)};
  onLang(()=>{ctl.replaceChildren(slider(L('Demand steepness','Demand ki dhalaan'),.2,3,.2,v.b,x=>x.toFixed(1),x=>{v.b=x;draw()}),slider(L('Supply steepness','Supply ki dhalaan'),.2,3,.2,v.d,x=>x.toFixed(1),x=>{v.d=x;draw()}),slider('Tax',0,40,5,v.t,String,x=>{v.t=x;draw()}));draw()});box.append(out,ctl,m)})();
