(()=>{
  const P=[['The library opens at 9 am',[.9,.1,.1]],['Exam fees can be paid online',[.1,.9,.2]],['The hostel has a gym',[.1,.2,.9]]];
  pickshow('d-rag',[['When can I borrow books?',[.8,.2,.1]],['How do I pay?',[.1,.8,.1]],['Where can I exercise?',[.0,.1,.9]]],q=>{const s=P.map(([t,v])=>[t,v.reduce((a,x,i)=>a+x*q[i],0)]),best=s.reduce((a,b)=>b[1]>a[1]?b:a);return{head:['passage','dot product'],rows:s.map(([t,v])=>[t,fx(v,2)]),note:L(`Retrieved: ${best[0]}`,`Retrieve hua: ${best[0]}`)}});
  calc('d-chunk',[['document tokens',500,20000,500,3000],['chunk size',100,1000,50,500],['overlap',0,200,25,50]],([N,c,o])=>{const n=N<=c?1:Math.ceil((N-o)/(c-o));return{head:['quantity','value'],rows:[['chunks',n],['step between chunk starts',c-o]],note:L('Overlap keeps a sentence from being cut in half at a border.','Overlap se vaakya seema par aadha nahi katta.')}});
})();
