const mem={
 pdf:"[[Probability is area. ~~ Probability area hai.]]",
 dist:"[[Exponential tail is e to the minus λt. ~~ Exponential ki poonch e ki power minus λt.]]",
 exp:"[[Mean of square minus square of mean. ~~ Square ka mean minus mean ka square.]]",
 joint:"[[Integrate for marginal, divide for conditional. ~~ Marginal ke liye integrate, conditional ke liye bhaag.]]",
 trans:"[[Shift moves the mean, scale squares into variance. ~~ Shift mean sarkata hai, scale variance mein square.]]"};
module.exports={mem,sheet:[["[[Continuous variables ~~ Continuous variables]]",[
 ["Density","[[any X ~~ koi bhi X]]","\\int f=1","pdf","pdf"],
 ["Exponential tail","t≥0","P(X>t)=e^{-\\lambda t}","dist","common"],
 ["Uniform","(a,b)","\\operatorname{Var}=(b-a)^2/12","dist","common"],
 ["Variance","[[any X ~~ koi bhi X]]","E[X^2]-E[X]^2","exp","expectation"],
 ["Marginal","joint f","f_X=\\int f\\,dy","joint","joint"],
 ["Conditional","f_X>0","f_{Y|X}=f/f_X","joint","joint"],
 ["Linear change","Y=aX+b","\\operatorname{Var}Y=a^2\\operatorname{Var}X","trans","transform"]]]],
mistakes:["[[Using wrong limits on a triangular region. ~~ Triangle region par galat limits lagana.]]","[[Treating a density value as a probability. ~~ Density value ko probability samajhna.]]","[[Dropping the derivative factor in a transformation. ~~ Transformation mein derivative factor chhodna.]]"]};
