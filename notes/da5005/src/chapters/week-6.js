(()=>{
  calc('d-param',[['input size d',1,300,1,12],['hidden size h',1,100,1,10],['output size k',1,50,1,1]],([d,h,k])=>({head:['part','parameters'],rows:[['U (h x d)',h*d],['W (h x h)',h*h],['b',h],['V (k x h) and c',k*h+k],['RNN total',h*d+h*h+h+k*h+k],['LSTM cell alone',4*(h*d+h*h+h)]],note:L('No term involves the sentence length.','Kisi term mein vaakya ki lambai nahi.')}));
  calc('d-vanish',[['factor per step',.5,1.5,.05,.9,2],['steps',1,100,1,30]],([f,n])=>{const g=f**n;return{head:['quantity','value'],rows:[['gradient size after n steps',g<1e-4||g>1e4?g.toExponential(2):fx(g,4)]],note:g<.01?L('Vanishing: early words get almost no signal.','Gayab: shuru ke shabdon ko signal nahi.'):g>100?L('Exploding: clip it.','Phat raha: clip karo.'):L('Still usable.','Abhi theek.')}});
})();
