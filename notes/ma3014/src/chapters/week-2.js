(()=>{
  calc('d-inverse',[['rate (lambda)',0.2,3,0.1,1],['U (as 0.xx, enter xx)',1,99,1,50]],([lam,hundredths])=>{const u=hundredths/100,x=-Math.log(1-u)/lam;
    return{head:['quantity','value'],rows:[['U',u],['X = -ln(1-U)/lambda',neg(x,3)]],note:L('This X behaves like a draw from Exponential(lambda), for any U between 0 and 1.','Ye X Exponential(lambda) se nikale draw jaisa, 0 aur 1 ke beech kisi bhi U ke liye.')}});
  pickshow('d-compose',[['70% N(0,1), 30% N(5,1)',[0.7,0.3]],['40% Exp(1), 60% Exp(0.2)',[0.4,0.6]]],weights=>({head:['step'],rows:[['1. Draw which component',`component 1 with probability ${weights[0]}, component 2 with probability ${weights[1]}`],['2. Draw x','from whichever component was chosen, using its own easy sampling method']],note:L('The final x looks like a draw from the whole mixture, without ever needing the mixture\u2019s own inverse CDF.','Aakhri x poore mixture se nikala jaisa lagta, mixture ka apna inverse CDF kabhi chahiye nahi.')}));
})();
