(()=>{
  const E=[.3,.18,.12,.1,.09];
  calc('d-srm',[['training points n',50,5000,50,200]],([n])=>{const R=E.map((e,i)=>{const p=Math.sqrt(Math.log(2*2**(4*(i+1))/.05)/(2*n));return[i+1,e,p,e+p]}),best=R.reduce((a,b)=>b[3]<a[3]?b:a);return{head:['class k','training error','penalty','sum'],rows:R.map(r=>[r[0],fx(r[1]),fx(r[2],3),fx(r[3],3)]),note:L(`SRM picks class ${best[0]}.`,`SRM class ${best[0]} chunta hai.`)}});
  pickshow('d-comp2',[['sample 1',[[1,0],[3,1],[4,1],[6,1],[8,0]]],['sample 2',[[0,0],[2,0],[5,1],[9,0]]]],P=>{const pos=P.filter(p=>p[1]).map(p=>p[0]),a=Math.min(...pos),b=Math.max(...pos);return{pre:`data (x, label): ${P.map(p=>'('+p[0]+','+p[1]+')').join(' ')}\nkeep only     : ${a} and ${b}\nrebuilt rule  : 1 if ${a} <= x <= ${b}`,note:L('Two kept points rebuild a classifier that fits them all.','Do rakhe points se sab par sahi classifier ban jaata hai.')}});
})();
