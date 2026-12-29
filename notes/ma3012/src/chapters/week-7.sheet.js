const mem={
 apply:'[[Gauss-Markov needs no knowledge of the error distribution. ~~ Gauss-Markov ko error distribution jaanna zaroori nahi.]]',
 multiple:'[[Each coefficient holds other predictors fixed; multicollinearity inflates standard errors. ~~ Har coefficient baaki predictors fix rakhta; multicollinearity standard errors badhata.]]'};
module.exports={mem,sheet:[['Applications and multiple regression',[
 ['Gauss-Markov use','[[no error distribution needed ~~ error distribution ki zaroorat nahi]]','\\text{BLUE regardless of }F_\\epsilon','apply','apply'],
 ['Partial effect','[[holding others fixed ~~ baaki fix rakh kar]]','\\partial y/\\partial x_j=\\beta_j','multiple','multiple'],
 ['Multicollinearity','[[inflates se ~~ se badhata]]','\\mathrm{se}(\\hat\\beta_j)\\uparrow','multiple','multiple']]]],
mistakes:['[[Interpreting a coefficient as x_j\u2019s effect alone, ignoring other predictors. ~~ Coefficient ko sirf x_j ka asar maanna, baaki predictors ignore karke.]]','[[Trusting individual coefficients when predictors are highly correlated. ~~ Bahut correlated predictors hone par individual coefficients par bharosa karna.]]']};
