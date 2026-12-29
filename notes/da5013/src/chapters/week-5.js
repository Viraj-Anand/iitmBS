(()=>{
  calc('d-audio',[['seconds',1,60,1,10],['sample rate in kHz',8,48,8,16],['hop length',80,640,80,160]],([t,k,h])=>({head:['quantity','value'],rows:[['samples',t*k*1000],['frames (about)',Math.floor(t*k*1000/h)+1],['highest frequency in kHz',k/2]],note:L('Half the sample rate is the highest frequency that survives.','Sample rate ka aadha hi sabse oonchi frequency.')}));
  calc('d-conv1d',[['input length',16,500,1,100],['kernel',1,11,1,3],['stride',1,5,1,1],['padding',0,5,1,1]],([n,k,s,p])=>{const o=Math.floor((n+2*p-k)/s)+1;return{head:['stage','length'],rows:[['after Conv1d',o],['after MaxPool1d(2)',Math.floor(o/2)]],note:L('Kernel 3 with padding 1 and stride 1 keeps the length.','Kernel 3, padding 1, stride 1 length wahi rakhta hai.')}});
})();
