const mem={
 ridge:'[[Ridge shrinks toward zero, never sets exactly zero. ~~ Ridge zero ki taraf sikodta, theek zero kabhi nahi.]]',
 taylor:'[[2nd order Taylor uses value, slope and curvature at x0. ~~ 2nd order Taylor mein x0 par value, slope aur curvature.]]'};
module.exports={mem,sheet:[['Penalised regression and Taylor approximation',[
 ['Ridge','[[L2 penalty ~~ L2 penalty]]','\\hat\\beta=(X^TX+\\lambda I)^{-1}X^Ty','ridge','ridge'],
 ['Lasso (contrast)','[[L1, can zero out ~~ L1, zero kar sakta]]','\\lambda\\|\\beta\\|_1','ridge','ridge'],
 ['Taylor (2nd order)','[[local approximation ~~ local approximation]]','f(x_0)+f\'(x_0)\\Delta x+\\tfrac12f\'\'(x_0)\\Delta x^2','taylor','taylor']]]],
mistakes:['[[Thinking ridge can zero out a coefficient like lasso. ~~ Ridge ko lasso jaisa coefficient zero karne wala samajhna.]]','[[Using only the first derivative when a second-order approximation is asked for. ~~ Second-order approximation maangne par sirf pehla derivative istemaal karna.]]']};
