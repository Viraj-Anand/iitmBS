(()=>{
  calc('d-size',[['input side',1,32,1,4],['kernel',2,6,1,4],['stride',1,3,1,2],['padding',0,2,1,1],['blocks',1,5,1,4]],([n,k,s,p,b])=>{const R=[];let v=n;for(let i=1;i<=b;i++){v=Math.max(0,(v-1)*s-2*p+k);R.push([i,v+' x '+v])}return{head:['after block','size'],rows:R,note:L(`Final size ${v} x ${v}.`,`Aakhri size ${v} x ${v}.`)}});
  pickshow('d-cond',[['y = blond',0],['y = not blond',1]],v=>({pre:`z fixed -> G(z, y)\n\nface identity : person A\npose          : turned left\nbackground    : garden\nhair colour   : ${v?'dark':'blond'}`,note:L('Only the conditioned attribute changes in this ideal case; the rest is carried by z.','Ideal case mein sirf conditioned khoobi badalti hai; baaki z sambhalta hai.')}));
})();
