/* Grey dots that are not there */
(()=>{
  const W=108,g=imNew(W,W,(x,y)=>(x+4)%27<8||(y+4)%27<8?1:.06),V=imView(W,W,'White streets between black blocks',330),m=say();let s=6,k=0;
  function draw(){const c=imBlur(g,1.4),t=imBlur(g,s),R=imNew(W,W,(x,y)=>c.d[y*W+x]-t.d[y*W+x]),q=imMax(R),A=imPix(R,54,54),B=imPix(R,54,67);V.draw(k?imNew(W,W,(x,y)=>Math.max(0,.5+.5*R.d[y*W+x]/q)):g);
    m.textContent=`At a crossing the cell answers ${A.toFixed(2)}, in the middle of a street ${B.toFixed(2)}. `+(B-A>.05?'The crossing has white on four sides, so the surround holds it back more. It looks greyer.':B-A>.01?'The difference is small, and the dots nearly vanish.':'Both places look the same.')}
  body('d-herm').append(imTabs('Show',['The picture','The answer of the cells'],i=>{k=i;draw()}),V.n,slider('Size of the surround σ',2,10,.5,s,v=>v.toFixed(1),v=>{s=v;draw()}),m);draw();
})();
/* Let the water rise */
(()=>{
  const H=[5,3,2,4,3,1,2,5,9,8,4,3,5,2,1,3,2,4,8,7,5,6,3,5],n=H.length,col=['--b','--o','--g','--mut','--ink'],pic=svg(620,240,'A landscape of 24 pixels with water'),m=say();let L=0,mk=false;
  const run=()=>{const lab=Array(n).fill(0),at=Array(n).fill(99),seeds=mk?[5,14]:H.map((v,i)=>i).filter(i=>(i===0||H[i-1]>H[i])&&(i===n-1||H[i+1]>H[i]));seeds.forEach((i,k)=>{lab[i]=k+1;at[i]=H[i]});
    for(;;){let b=-1,bv=99;for(let i=0;i<n;i++)if(!lab[i])for(const j of [i-1,i+1])if(lab[j]>0){const v=Math.max(H[i],at[j]);if(v<bv){bv=v;b=i}}if(b<0)break;const s=[...new Set([lab[b-1],lab[b+1]].filter(v=>v>0))];lab[b]=s.length>1?-1:s[0];at[b]=bv}return{lab,at,k:seeds.length}};
  function draw(){const{lab,at,k}=run(),X=i=>14+i*24.6,Y=v=>214-v*20,N=[];for(let i=0;i<n;i++){const wet=at[i]<=L&&lab[i]>0,dam=lab[i]<0&&at[i]<=L;if(wet)N.push(S('rect',{x:X(i),y:Y(Math.max(L,H[i])),width:24.6,height:Math.max(0,(Math.max(L,H[i])-H[i])*20),fill:`var(${col[(lab[i]-1)%2]})`,opacity:.45}));N.push(S('rect',{x:X(i),y:Y(H[i]),width:23.6,height:H[i]*20,fill:'var(--mut)',opacity:.55}));if(dam)N.push(S('rect',{x:X(i)+9,y:Y(9.6),width:6,height:(9.6-H[i])*20,fill:'var(--ink)'}));if(mk&&(i===5||i===14))N.push(S('text',{x:X(i)+12,y:234,'text-anchor':'middle',class:'co'},'source'))}
    pic.replaceChildren(...N);const d=lab.filter((v,i)=>v<0&&at[i]<=L).length;m.textContent=L===0?'No water yet. Pixels with a high column lie on an edge.':L<9?`${d} dam${d===1?'':'s'} so far.`:`${k} regions with ${d} dam${d===1?'':'s'}. `+(mk?'The small valleys were flooded from the next one, and the highest ridge between the sources became the border.':'Every small valley has become a region of its own.')}
  body('d-flood').append(imTabs('Water comes from',['every low point','two sources'],i=>{mk=!!i;draw()}),pic,slider('Water level',0,9,1,L,v=>String(v),v=>{L=v;draw()}),m);draw();
})();
/* Climb to the nearest hill */
(()=>{
  const R=imRnd(5),P=[...Array.from({length:9},()=>14+6*imNorm(R)),...Array.from({length:7},()=>38+5*imNorm(R)),...Array.from({length:9},()=>78+7*imNorm(R))].map(v=>Math.max(1,Math.min(99,v))),pic=svg(620,170,'Points on a line and their windows'),m=say();let h=10,Y=[...P],t=0;
  const step=()=>{const Z=Y.map(y=>{const I=P.filter(p=>Math.abs(p-y)<=h);return I.reduce((a,b)=>a+b,0)/I.length}),mv=Math.max(...Z.map((z,i)=>Math.abs(z-Y[i])));Y=Z;if(mv>1e-9)t++;return mv},modes=()=>{const s=[...Y].sort((a,b)=>a-b);return s.filter((v,i)=>!i||v-s[i-1]>3).length};
  function draw(){const X=v=>20+v*5.8;pic.replaceChildren(S('path',{class:'axis',d:'M20 135H600M20 50H600'}),S('text',{x:20,y:160,class:'cb'},'the points'),S('text',{x:20,y:22,class:'co'},'their windows now'),...P.map((p,i)=>S('path',{d:`M${X(p)} 128L${X(Y[i])} 57`,stroke:'var(--mut)',opacity:.35})),...P.map(p=>S('circle',{cx:X(p),cy:135,r:5,fill:'var(--b)',opacity:.7})),...Y.map(p=>S('circle',{cx:X(p),cy:50,r:6,fill:'var(--o)',opacity:.6})));
    const k=modes();m.textContent=t?`After ${t} step${t>1?'s':''} the windows stand on ${k} hill${k>1?'s':''}. Places less than 3 apart count as one.`:'Each point starts with a window of its own.'}
  const go=el('button',{type:'button',class:'btn',text:'One step'}),all=el('button',{type:'button',class:'btn quiet',text:'Until nothing moves'}),re=el('button',{type:'button',class:'btn quiet',text:'Back to the start'});go.addEventListener('click',()=>{step();draw()});all.addEventListener('click',()=>{for(let i=0;i<200&&step()>1e-9;i++);draw()});re.addEventListener('click',()=>{Y=[...P];t=0;draw()});
  body('d-shift').append(pic,slider('Radius of the window',3,40,1,h,v=>String(v),v=>{h=v;Y=[...P];t=0;draw()}),el('div',{class:'ctl'},go,all,re),m);draw();
})();
/* Join or keep apart */
(()=>{
  const A=[20,29,21,32,24,33,60,61,60,62,61,60],n=A.length,pic=svg(620,120,'Twelve pixels and their regions'),T=el('div'),m=say();let k=10;
  const run=()=>{const id=A.map((_,i)=>i),In=A.map(()=>0),sz=A.map(()=>1),E=A.slice(1).map((v,i)=>[Math.abs(v-A[i]),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),log=[];for(const[w,i]of E){const a=id[i],b=id[i+1],L=Math.min(In[a]+k/sz[a],In[b]+k/sz[b]),ok=w<=L;log.push([A[i]+' and '+A[i+1],w,L,ok]);if(ok){id.forEach((v,j)=>{if(v===b)id[j]=a});sz[a]+=sz[b];In[a]=w}}return{id,log}};
  function draw(){const{id,log}=run(),N=[],X=i=>14+i*49.5;let s=0;for(let i=0;i<n;i++){const g=Math.round(A[i]*3.2+20);N.push(S('rect',{x:X(i),y:14,width:47,height:47,fill:`rgb(${g},${g},${g})`}),S('text',{x:X(i)+23,y:44,'text-anchor':'middle',style:`font:500 16px "Plex Mono",monospace;fill:${g>130?'#111':'#fff'}`},String(A[i])));if(i===n-1||id[i+1]!==id[i]){N.push(S('path',{d:`M${X(s)} 78H${X(i)+47}`,stroke:'var(--o)','stroke-width':6}));s=i+1}}pic.replaceChildren(...N);
    const c=new Set(id).size;T.replaceChildren(imDl(log.map(([a,w,L,ok])=>[`${a}: weight ${w}`,`limit ${L.toFixed(1)}, ${ok?'joined':'apart'}`])));m.textContent=c===2&&id[5]!==id[6]&&id[0]===id[5]?'Two regions: the rough half and the smooth half. The steps inside the rough half are allowed because its own differences are large.':c===1?'Everything has become one region.':`${c} regions.`}
  body('d-merge').append(pic,slider('k',0,160,2,k,v=>String(v),v=>{k=v;draw()}),T,m);draw();
})();
