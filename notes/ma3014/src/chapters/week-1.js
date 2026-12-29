(()=>{
  calc('d-lcg',[['a',1,10,1,5],['c',0,10,1,3],['m',4,20,1,16],['seed',0,15,1,1]],([a,c,m,x0])=>{const rows=[];let x=x0;for(let i=0;i<8;i++){rows.push([i,x,neg(x/m,3)]);x=(a*x+c)%m}
    return{head:['n','X_n','U_n = X_n/m'],rows,note:L('If the sequence repeats early, the period is short: a bad choice of a, c, m.','Sequence jaldi dohraaye to period chhota: a, c, m ka galat chunaav.')}});
  pickshow('d-discrete',[['P(1)=0.2, P(2)=0.5, P(3)=0.3',[0.2,0.5,0.3]],['P(1)=0.1, P(2)=0.1, P(3)=0.8',[0.1,0.1,0.8]]],probs=>{let c=0;const rows=probs.map((p,i)=>{c+=p;return[i+1,p,neg(c,2)]});
    return{head:['outcome','probability','cumulative'],rows,note:L('Draw U, find the first row whose cumulative probability exceeds U, and that outcome is your sample.','U nikaalo, pehli row dhoondo jiska cumulative U se zyaada, wahi outcome tumhara sample.')}});
})();
