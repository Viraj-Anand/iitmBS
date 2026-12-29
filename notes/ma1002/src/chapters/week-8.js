(()=>{
  let r=3,b=2;const pic=el('div'),m=say();
  function draw(){const n=r+b,P=[['R R',r/n,(r-1)/(n-1)],['R B',r/n,b/(n-1)],['B R',b/n,r/(n-1)],['B B',b/n,(b-1)/(n-1)]];
    pic.replaceChildren(tab([L('draws','draws'),'P(1)',L('P(2 | 1)','P(2 | 1)'),L('product','guna')],P.map(([t,a,c])=>[t,nf(a,3),nf(c,3),nf(a*c,3)])));
    const second=P[0][1]*P[0][2]+P[2][1]*P[2][2];m.textContent=L(`P(second is red) = ${nf(second,3)}, the same as P(first is red) = ${nf(r/n,3)}.`,`P(doosri laal) = ${nf(second,3)}, P(pehli laal) = ${nf(r/n,3)} ke barabar.`)}
  body('d-urn').append(slider(L('red','laal'),1,6,1,r,v=>String(v),v=>{r=v;draw()}),slider(L('blue','neeli'),1,6,1,b,v=>String(v),v=>{b=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let p=1,se=95,sp=90;const pic=el('div'),m=say();
  function draw(){const N=10000,d=Math.round(N*p/100),tp=Math.round(d*se/100),fp=Math.round((N-d)*(100-sp)/100),post=tp+fp?tp/(tp+fp):0;
    pic.replaceChildren(tab([L('of 10000 people','10000 logon mein'),L('test positive','test positive'),L('test negative','test negative')],[[L('sick ','bimar ')+d,tp,d-tp],[L('healthy ','swasth ')+(N-d),fp,N-d-fp]]));
    m.textContent=L(`P(sick | positive) = ${tp} / ${tp+fp} = ${nf(post,3)}.`,`P(bimar | positive) = ${tp} / ${tp+fp} = ${nf(post,3)}.`)}
  body('d-bayes').append(slider(L('% who have it','kitne % ko hai'),.5,50,.5,p,v=>nf(v,1)+'%',v=>{p=v;draw()}),slider(L('detects the sick %','bimar pakadta %'),50,100,1,se,v=>v+'%',v=>{se=v;draw()}),slider(L('clears the healthy %','swasth ko saaf %'),50,100,1,sp,v=>v+'%',v=>{sp=v;draw()}),pic,m);onLang(draw);
})();
