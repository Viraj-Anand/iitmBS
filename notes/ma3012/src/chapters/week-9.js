(()=>{
  pickshow('d-anova',[['groups: [5,6,5],[9,10,8],[13,12,14]',[[5,6,5],[9,10,8],[13,12,14]]],['groups: [7,8,6],[7,9,6],[8,7,8]',[[7,8,6],[7,9,6],[8,7,8]]]],groups=>{const all=groups.flat(),n=all.length,k=groups.length,grand=all.reduce((a,b)=>a+b,0)/n;
    const ssb=groups.reduce((s,g)=>{const m=g.reduce((a,b)=>a+b,0)/g.length;return s+g.length*(m-grand)**2},0);
    const ssw=groups.reduce((s,g)=>{const m=g.reduce((a,b)=>a+b,0)/g.length;return s+g.reduce((a,x)=>a+(x-m)**2,0)},0);
    const F=(ssb/(k-1))/(ssw/(n-k));
    return{head:['quantity','value'],rows:[['SSB',neg(ssb,2)],['SSW',neg(ssw,2)],['F',neg(F,2)]],note:L(F>5?'A large F: the group means look quite different.':'A small F: the groups could plausibly share a mean.',F>5?'Bada F: group means kaafi alag lagte.':'Chhota F: groups ka mean sambhavatः ek jaisa ho sakta.')}});
  pickshow('d-interact',[['no interaction: parallel lines',[[2,4],[6,8]]],['interaction: crossing lines',[[2,8],[8,2]]]],rows=>({head:['B = low','B = high'],rows:[['A = low',rows[0][0]],['A = high',rows[1][0]]].map((r,i)=>[r[0],rows[i][0],rows[i][1]]),note:L(rows[0][0]<rows[0][1]!==rows[1][0]<rows[1][1]?'The lines cross: an interaction, the effect of A flips with B.':'The lines stay parallel: no interaction, A\u2019s effect is the same at each level of B.',rows[0][0]<rows[0][1]!==rows[1][0]<rows[1][1]?'Lines kaatti hain: interaction, A ka asar B ke saath palat jaata.':'Lines parallel rehti: koi interaction nahi, A ka asar B ke har level par wahi.')}));
})();
