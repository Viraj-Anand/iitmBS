(()=>{
  calc('d-variance',[['between-group variance (sigma_a^2)',0,20,1,8],['within-group variance (sigma^2)',1,20,1,5]],([sa2,s2])=>{const total=sa2+s2,icc=sa2/total;
    return{head:['quantity','value'],rows:[['total variance',total],['intraclass correlation (ICC)',neg(icc,2)]],note:L('ICC is the share of total variance coming from differences between groups rather than within them.','ICC batata total variance ka kitna hissa groups ke beech ke farak se, andar ke farak se nahi.')}});
  walk('d-mixed',[
    ['Fixed part','Fixed hissa','beta x_ij is estimated as a specific coefficient, same meaning for every group.','beta x_ij ek khaas coefficient, har group ke liye wahi matlab.'],
    ['Random part','Random hissa','a_i is drawn from N(0, sigma_a^2), summarising how subjects vary, not estimated one by one.','a_i, N(0, sigma_a^2) se, subjects kaise badalte summarise karta, ek-ek karke estimate nahi hota.'],
    ['Combine','Jodo','y_ij = mu + beta x_ij + a_i + epsilon_ij puts both parts into one model.','y_ij = mu + beta x_ij + a_i + epsilon_ij dono hisson ko ek model mein daalta.'],
    ['Fit in R','R mein fit karo','lmer(y ~ x + (1|subject), data) fits this with lme4.','lmer(y ~ x + (1|subject), data) ise lme4 se fit karta.']
  ]);
})();
