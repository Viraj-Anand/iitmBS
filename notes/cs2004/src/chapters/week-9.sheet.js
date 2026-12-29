const mem={
 lag:"[[Gradients line up at the optimum. ~~ Optimum par gradients ek line mein.]]",
 proj:"[[Step, then pull back into the set. ~~ Step lo, phir set mein wapas khincho.]]",
 set:"[[Segment stays inside. ~~ Tukda andar rahe.]]",
 fun:"[[Chord above graph. ~~ Chord graph ke upar.]]"};
module.exports={mem,sheet:[["[[Constraints and convexity ~~ Constraints aur convexity]]",[
 ["Lagrange","g(x)=0","\\nabla f=\\lambda\\nabla g","lag","lagrange"],
 ["Projected GD","x in C","\\Pi_C(x-\\eta\\nabla f)","proj","projected"],
 ["Convex set","0≤θ≤1","\\theta x+(1-\\theta)y\\in C","set","sets"],
 ["Convex function","[[chord ~~ chord]]","f(\\theta x+(1-\\theta)y)\\le\\theta f(x)+(1-\\theta)f(y)","fun","functions"],
 ["[[Second order test ~~ Second order test]]","[[smooth f ~~ smooth f]]","\\nabla^2f\\succeq0","fun","functions"]]]],
mistakes:["[[Forgetting to use the constraint itself after writing the gradient equation. ~~ Gradient equation ke baad constraint lagana bhoolna.]]","[[Saying the union of convex sets is convex. ~~ Union ko convex kehna.]]","[[Confusing a convex set with a convex function. ~~ Convex set aur convex function ko milana.]]"]};
