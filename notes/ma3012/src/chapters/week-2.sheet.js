const mem={
 intro:'[[Linear means linear in the parameters, not in x. ~~ Linear matlab parameters mein linear, x mein zaroori nahi.]]',
 residual:'[[Curve: missing term. Funnel: non-constant variance. ~~ Curve: term chhoot raha. Funnel: variance constant nahi.]]'};
module.exports={mem,sheet:[['Linear models and residuals',[
 ['Model','[[intercept, slope, error ~~ intercept, slope, error]]','y=\\beta_0+\\beta_1x+\\epsilon','intro','intro'],
 ['Residual','[[observed minus fitted ~~ observed minus fitted]]','e_i=y_i-\\hat y_i','residual','residual']]]],
mistakes:['[[Calling a model nonlinear because x is squared. ~~ x squared hone se model ko nonlinear kehna.]]','[[Missing a funnel shape in a residual plot. ~~ Residual plot mein funnel shape chhoot jaana.]]']};
