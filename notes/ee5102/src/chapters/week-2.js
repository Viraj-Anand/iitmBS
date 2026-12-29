calc('d-rc',[['r','R (kohm)','R (kohm)',1,20,1,5],['c','C (fF)','C (fF)',10,200,10,50]],v=>{const tp=0.69*v.r*v.c;
  return{rows:[[['Propagation delay (ps)','Propagation delay (ps)'],f2(tp,1)]],say:['t_p is about 0.69 R C.','t_p lagbhag 0.69 R C hai.']}});
calc('d-elmore',[['n','Segments','Segments',1,6,1,3],['r','R per segment (kohm)','R per segment (kohm)',1,10,1,2],['c','C per segment (fF)','C per segment (fF)',10,100,10,30]],v=>{const rows=[];
  for(let k=1;k<=v.n;k++)rows.push([k,f2(v.r*v.c*k*(k+1)/2,1)]);
  return{head:[['Node','Node'],['Elmore delay to this node (ps)','Elmore delay to this node (ps)']],rows,say:['Each later node also pays for every segment ahead of it.','Baad ka har node apne aage ke har segment ki keemat bhi deta.']}});
