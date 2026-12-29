(()=>{
  calc('d-tstat',[['estimate',-5,5,0.5,1.8],['std. error',0.2,3,0.1,0.6],['df',5,40,1,20]],([est,se,df])=>{const t=est/se;
    return{head:['quantity','value'],rows:[['t value',neg(t,2)],['roughly significant at 0.05?',Math.abs(t)>2?'likely yes':'likely no']],note:L('A rough rule: |t| above about 2 is often significant at the 5% level for moderate df.','Moti baat: |t| 2 se upar aksar 5% level par significant hota, moderate df ke liye.')}});
  calc('d-pvalue',[['p-value (as 0.xx, enter xx)',1,20,1,3]],([hundredths])=>{const p=hundredths/100;return{head:['quantity','value'],rows:[['p-value',p],['significant at 0.05?',p<0.05?'yes':'no'],['significant at 0.01?',p<0.01?'yes':'no']],note:L('A small p-value means the data would be unusual if the null hypothesis were true; it does not measure the size of the effect.','Chhota p-value batata ki agar null hypothesis sach hota to data ajeeb hota; asar ka size nahi batata.')}});
})();
