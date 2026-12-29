(()=>{
  calc('d-conf',[['cat as cat',0,50,1,8],['cat as dog',0,50,1,4],['dog as cat',0,50,1,2],['dog as dog',0,50,1,16]],([a,b,c,d])=>{
    const P=a/(a+c),R=a/(a+b);return{head:[L('actual / predicted','actual / predicted'),'cat','dog'],rows:[['cat',a,b],['dog',c,d]],
    note:L(`For cat: precision ${fx(P)}, recall ${fx(R)}, F1 ${fx(2*P*R/(P+R))}. Accuracy ${fx((a+d)/(a+b+c+d))}.`,`Cat ke liye: precision ${fx(P)}, recall ${fx(R)}, F1 ${fx(2*P*R/(P+R))}. Accuracy ${fx((a+d)/(a+b+c+d))}.`)}});
  calc('d-cols',[['one-hot A: categories',2,10,1,4],['one-hot B: categories',2,10,1,3],['ordinal columns',0,5,1,1],['other columns',0,8,1,3]],([a,b,o,r])=>({head:[L('part','hissa'),L('columns','columns')],rows:[['one-hot A',a],['one-hot B',b],['ordinal',o],['passthrough',r]],
    note:L(`With passthrough: ${a+b+o+r} columns. With the default remainder="drop": ${a+b+o}.`,`passthrough ke saath ${a+b+o+r} columns. Default remainder="drop" par ${a+b+o}.`)}));
})();
