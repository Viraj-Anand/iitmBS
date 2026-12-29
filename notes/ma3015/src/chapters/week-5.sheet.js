const mem={
 boxcox:'[[Box-Cox lambda 0 is log, 1 is no change, 0.5 is near sqrt. ~~ Box-Cox lambda 0 log, 1 koi badlaav nahi, 0.5 sqrt ke kareeb.]]',
 gls:'[[Unequal variance breaks BLUE; WLS weights by 1/sigma^2. ~~ Asamaan variance BLUE todta; WLS 1/sigma^2 se weight deta.]]'};
module.exports={mem,sheet:[['Transformations and generalised least squares',[
 ['Box-Cox','[[power transform ~~ power transform]]','y^{(\\lambda)}=\\tfrac{y^\\lambda-1}\\lambda','boxcox','boxcox'],
 ['WLS weight','[[inverse variance ~~ inverse variance]]','w_i=1/\\sigma_i^2','gls','gls'],
 ['Unequal variance','[[unbiased but not BLUE ~~ unbiased par BLUE nahi]]','\\text{OLS stays unbiased}','gls','gls']]]],
mistakes:['[[Mixing up which lambda gives log versus square root. ~~ Kaunsa lambda log, kaunsa square root deta, ghalat-fehmi.]]','[[Thinking unequal variance makes OLS biased. ~~ Asamaan variance se OLS biased ho jaata, aisa sochna.]]']};
