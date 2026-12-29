(()=>{
  const S=[10,6,3,2,1],T=S.reduce((a,b)=>a+b*b,0);
  calc('d-svd',[['k kept',0,5,1,2],['rows m',10,1000,10,100],['columns n',10,1000,10,100]],([k,m,n])=>{const e=S.slice(k).reduce((a,b)=>a+b*b,0);return{head:['quantity','value'],rows:[['spectral error',k<5?S[k]:0],['Frobenius error',fx(Math.sqrt(e),3)],['energy kept',fx(100*(1-e/T),1)+' %'],['numbers stored',k*(m+n+1)],['full matrix',m*n]],note:L('A few large values carry most of the matrix.','Kuch bade values zyadatar matrix sambhaalte hain.')}});
  let x=[1,0],t=0;const box=el('div');
  const draw=()=>{const y=[3*x[0]+x[1],x[0]+2*x[1]];box.replaceChildren(table(['quantity','value'],[['steps',t],['x',`(${fx(x[0],4)}, ${fx(x[1],4)})`],['estimate of top eigenvalue',fx(x[0]*y[0]+x[1]*y[1],4)]]))};
  body('d-power').append(box,row(btn('Multiply',()=>{const y=[3*x[0]+x[1],x[0]+2*x[1]],n=Math.hypot(...y);x=y.map(v=>v/n);t++;draw()}),btn('Reset',()=>{x=[1,0];t=0;draw()},'btn quiet')));onLang(draw);
})();
