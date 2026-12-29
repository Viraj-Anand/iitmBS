(()=>{
  calc('d-quad',[['x1',-3,3,1,1],['x2',-3,3,1,1],['x3',-3,3,1,-2]],([a,b,c])=>({head:['edge','squared difference'],rows:[['1-2',(a-b)**2],['2-3',(b-c)**2],['x^T L x',(a-b)**2+(b-c)**2]],note:(a===b&&b===c)?L('Constant vector: the value is 0.','Constant vector: value 0.'):L('Big jumps across edges cost more.','Edge ke paar bade chhalaang mehnge.')}));
  const E=[[1,2],[2,3],[1,3],[4,5],[5,6],[4,6],[3,4],[6,7]];
  pickshow('d-cut',[['{7}',[7]],['{1,2,3}',[1,2,3]],['{6,7}',[6,7]],['{1}',[1]]],S=>{const c=E.filter(([a,b])=>S.includes(a)!==S.includes(b)).length;return{head:['quantity','value'],rows:[['cut',c],['ratio cut',fx(c*(1/S.length+1/(7-S.length)),3)]],note:L('The smallest cut is not the most balanced one; ratio cut prefers the two triangles side.','Sabse chhota cut sabse santulit nahi; ratio cut triangle wale side ko pasand karta hai.')}});
})();
