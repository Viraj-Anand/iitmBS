const mem={
 gd:"[[Step against the gradient. ~~ Gradient ke ulta kadam.]]",
 desc:"[[Descent: negative dot with the gradient. ~~ Descent: gradient ke saath dot negative.]]",
 taylor:"[[Divide the n th term by n factorial. ~~ n-ve term ko n factorial se bhaag.]]",
 stat:"[[Zero gradient first, curvature second. ~~ Pehle zero gradient, phir curvature.]]"};
module.exports={mem,sheet:[["[[Optimisation ~~ Optimisation]]",[
 ["Gradient descent","[[step η ~~ step η]]","x-\\eta\\nabla f(x)","gd","gd"],
 ["[[Parabola factor ~~ Parabola factor]]","a(x−c)²","|1-2\\eta a|<1","[[Converges only then. ~~ Tabhi converge.]]","gd"],
 ["Descent","direction d","\\nabla f^Td<0","desc","descent"],
 ["Taylor","[[near x ~~ x ke paas]]","f+\\nabla f^Td+\\tfrac12d^THd","taylor","taylor"],
 ["Stationary","[[flat point ~~ flat point]]","\\nabla f=0","stat","stationary"]]]],
mistakes:["[[Adding the gradient instead of subtracting it. ~~ Gradient ghatane ki jagah jodna.]]","[[Updating one coordinate and then using it to compute the gradient of the other. ~~ Ek coordinate badal kar doosre ka gradient nikaalna.]]","[[Calling every stationary point a minimum. ~~ Har stationary point ko minimum kehna.]]"]};
