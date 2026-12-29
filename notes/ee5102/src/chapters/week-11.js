calc('d-adder',[['n','Bits','Bits',4,64,4,16],['tfa','Delay per full adder (a.u.)','Delay per full adder (a.u.)',1,5,0.5,1]],v=>{const ripple=v.n*v.tfa,skipblock=Math.max(1,Math.round(Math.sqrt(v.n))),skip=(skipblock+v.n/skipblock)*v.tfa;
  return{rows:[[['Ripple carry (a.u.)','Ripple carry (a.u.)'],f2(ripple,1)],[['Carry skip, square root sized blocks (a.u.)','Carry skip, square root sized blocks (a.u.)'],f2(skip,1)]],say:['A ripple adder grows linearly with the bits; skip and select grow much more slowly.','Ripple adder bits ke saath seedha badhta; skip aur select bahut dheere badhte.']}});
(()=>{const box=body('d-ripple'),out=el('div'),m=say(),ctl=el('div');const A=0b1011,B=0b0111;let i=0,c=0,s=[];
const rows=()=>Array.from({length:4},(_,k)=>k<i?[k,(A>>k)&1,(B>>k)&1,s[k][1],s[k][0]]:[k,(A>>k)&1,(B>>k)&1,'-','-']);
const draw=()=>{out.replaceChildren(table(['bit',L('A','A'),L('B','B'),L('carry in','carry in'),L('sum','sum')],rows()));
  m.textContent=i<4?L(`Next: bit ${i}`,`Agla: bit ${i}`):L('All four bits done; the carry had to ripple through each one.','Chaaron bit ho gaye; carry ko har ek se ripple karna pada.')};
onLang(()=>{ctl.replaceChildren(row(btn(L('Step','Step'),()=>{if(i<4){const x=(A>>i)&1,y=(B>>i)&1,cin=c;const sum=x^y^cin;c=x&y|c&(x^y);s[i]=[sum,cin];i++}draw()}),btn(L('Reset','Reset'),()=>{i=0;c=0;s=[];draw()},'btn quiet')));draw()});
box.append(ctl,out,m)})();
