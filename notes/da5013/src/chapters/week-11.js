(()=>{
  calc('d-depth',[['focal length in pixels',200,2000,50,800],['baseline in metres',.05,1,.05,.5,2],['disparity in pixels',1,200,1,80]],([f,B,d])=>({head:['quantity','value'],rows:[['depth in metres',fx(f*B/d,2)],['depth if disparity rises by 1',fx(f*B/(d+1),2)]],note:L('At small disparity one pixel of error changes depth a lot.','Chhoti disparity par ek pixel galti depth ko bahut badalti hai.')}));
  calc('d-up',[['input side',1,64,1,12],['kernel',2,4,1,2],['stride',1,4,1,2],['padding',0,2,1,0]],([n,k,s,p])=>({head:['operation','side'],rows:[['transposed convolution',(n-1)*s-2*p+k],['upsample x2',2*n],['pool by 2',Math.floor(n/2)]],note:L('Kernel 2 with stride 2 doubles exactly.','Kernel 2, stride 2 theek dugna.')}));
})();
