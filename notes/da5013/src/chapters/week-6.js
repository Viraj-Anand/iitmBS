(()=>{
  const E=[.02,.03,.4,.5,.45,.04,.02,.3,.35,.03];
  calc('d-vad',[['threshold',.01,.6,.01,.1,2]],([t])=>({head:['frame','energy','speech?'],rows:E.map((e,i)=>[i+1,e,e>t?'yes':'no']),note:L(`${E.filter(e=>e>t).length} of ${E.length} frames kept. Too high a threshold drops quiet speech.`,`${E.length} mein ${E.filter(e=>e>t).length} frames rakhe. Zyada threshold dheemi aawaaz chhod deta hai.`)}));
  const A=[5,15,12,100,110,200];
  calc('d-clust',[['threshold in degrees',1,120,1,30]],([t])=>{let k=1;const lab=[1];for(let i=1;i<A.length;i++){const s=[...A].sort((a,b)=>a-b);}const s=A.map((a,i)=>[a,i]).sort((a,b)=>a[0]-b[0]);const out=[];s.forEach(([a],j)=>{if(j&&a-s[j-1][0]>t)k++;out.push([s[j][1]+1,a,'speaker '+k])});out.sort((a,b)=>a[0]-b[0]);return{head:['segment','angle','label'],rows:out,note:L(`${k} speakers found (single linkage).`,`${k} speakers mile (single linkage).`)}});
})();
