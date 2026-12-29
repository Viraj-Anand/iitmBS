(()=>{
  calc('d-tfidf',[['count in this document',0,50,1,5],['documents N',10,10000,10,1000],['documents with the term',1,1000,1,10]],([tf,N,df])=>df>N?{note:L('df cannot exceed N.','df, N se zyada nahi ho sakta.')}:{head:['quantity','value'],rows:[['idf (log base 10)',fx(Math.log10(N/df),3)],['tf x idf',fx(tf*Math.log10(N/df),3)]],note:df===N?L('In every document: weight 0.','Har document mein: weight 0.'):L('Rarer terms weigh more.','Durlabh term zyada bhaari.')});
  const V={king:[.9,.8],queen:[.85,.9],apple:[-.6,.3],mango:[-.7,.2]};
  pickshow('d-cos',[['king, queen',['king','queen']],['apple, mango',['apple','mango']],['king, apple',['king','apple']]],([a,b])=>{const x=V[a],y=V[b];return{head:['word','vector'],rows:[[a,x.join(', ')],[b,y.join(', ')]],note:L(`cosine = ${fx((x[0]*y[0]+x[1]*y[1])/Math.hypot(...x)/Math.hypot(...y),3)} (toy vectors).`,`cosine = ${fx((x[0]*y[0]+x[1]*y[1])/Math.hypot(...x)/Math.hypot(...y),3)} (toy vectors).`)}});
})();
