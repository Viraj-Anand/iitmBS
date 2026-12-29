const mem={
 newton:'[[Newton-Raphson: x - f(x)/f prime(x), quadratic convergence near the root. ~~ Newton-Raphson: x - f(x)/f prime(x), root ke kareeb quadratic convergence.]]',
 logistic:'[[No closed-form MLE for logistic regression; solved numerically. ~~ Logistic regression ka koi closed-form MLE nahi; numerically hal.]]',
 converge:'[[Fails with a bad start or near-zero second derivative. ~~ Kharab shuruaat ya zero ke kareeb doosra derivative se fail.]]'};
module.exports={mem,sheet:[['Newton-Raphson and logistic regression',[
 ['Newton-Raphson','[[root finding ~~ root dhoondna]]','x_{n+1}=x_n-f(x_n)/f\'(x_n)','newton','newton'],
 ['Maximising ell','[[use ell\' and ell\'\' ~~ ell\' aur ell\'\' istemaal]]','\\theta_{n+1}=\\theta_n-\\ell\'/\\ell\'\'','newton','newton'],
 ['Logistic MLE','[[no closed form ~~ koi closed form nahi]]','\\text{solved numerically}','logistic','logistic']]]],
mistakes:['[[Expecting a closed-form MLE for logistic regression. ~~ Logistic regression ke liye closed-form MLE ki umeed karna.]]','[[Ignoring that a bad starting point can make Newton-Raphson diverge. ~~ Kharab shuruaati point se Newton-Raphson diverge kar sakta, ignore karna.]]']};
