(()=>{
  calc('d-psnr',[['mean squared error (pixels 0 to 255)',1,1000,1,100]],([m])=>({head:['quantity','value'],rows:[['PSNR in dB',fx(10*Math.log10(65025/m),2)],['PSNR at a tenth of this error',fx(10*Math.log10(65025/(m/10)),2)]],note:L('A tenth of the error is exactly 10 dB more.','Dasvaan hissa error yaani theek 10 dB zyada.')}));
  calc('d-shuffle',[['output channels C',1,64,1,64],['scale r',2,4,1,2],['height',8,128,8,24]],([C,r,H])=>({head:['stage','channels x height x width'],rows:[['before shuffle',`${C*r*r} x ${H} x ${H}`],['after shuffle',`${C} x ${H*r} x ${H*r}`]],note:L('The number of values is the same before and after.','Values ki sankhya pehle aur baad same.')}));
})();
