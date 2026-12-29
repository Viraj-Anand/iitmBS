(()=>{
  calc('d-lora',[['rows m',100,4096,100,1000],['columns n',100,4096,100,1000],['rank r',1,64,1,8]],([m,n,r])=>({head:['quantity','value'],rows:[['full matrix',m*n],['LoRA trainable',r*(m+n)],['share',fx(100*r*(m+n)/(m*n),2)+' %']],note:L('Trainable numbers grow linearly with the rank.','Trainable numbers rank ke saath seedhe badhte hain.')}));
  calc('d-mem',[['parameters in millions',1,7000,1,1000]],([p])=>({head:['precision','megabytes'],rows:[32,16,8,4].map(b=>[b+' bit',fx(p*b/8,1)]),note:L('1 million parameters in 8 bits is about 1 MB.','10 lakh parameters 8 bit mein lagbhag 1 MB.')}));
})();
