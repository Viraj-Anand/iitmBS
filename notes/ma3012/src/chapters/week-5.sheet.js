const mem={
 coef:'[[t = beta-hat / se, compared to t distribution with n - p df. ~~ t = beta-hat / se, n - p df wale t distribution se.]]',
 fit:'[[R-squared = SSR / SST; adjusted R-squared penalises extra predictors. ~~ R-squared = SSR / SST; adjusted R-squared extra predictors ki saza deta.]]'};
module.exports={mem,sheet:[['Coefficients and model fit',[
 ['t-test','[[coefficient significance ~~ coefficient significance]]','t=\\hat\\beta_j/\\mathrm{se}(\\hat\\beta_j)','coef','coef'],
 ['R-squared','[[fraction explained ~~ samjha gaya hissa]]','R^2=SSR/SST','fit','fit']]]],
mistakes:['[[Treating a high R-squared alone as proof the model is correct. ~~ Zyaada R-squared ko hi model sahi hone ka proof maan lena.]]','[[Using plain R-squared to compare models with different numbers of predictors. ~~ Alag predictors wale models ko plain R-squared se compare karna.]]']};
