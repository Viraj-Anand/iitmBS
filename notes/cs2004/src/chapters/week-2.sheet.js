const mem={
 plane:"[[w is at a right angle to the plane w·x = b. ~~ w, plane w·x = b par seedha khada hai.]]",
 cont:"[[Continuous: values meet. Differentiable: slopes meet too. ~~ Continuous: value milein. Differentiable: dhalaan bhi milein.]]",
 lin:"[[Value plus gradient times step. ~~ Value plus gradient guna step.]]",
 dir:"[[Unit vector first, then dot with the gradient. ~~ Pehle unit vector, phir gradient se dot.]]",
 optima:"[[Zero slope points and the two ends. ~~ Zero dhalaan wale points aur dono sire.]]"};
module.exports={mem,sheet:[["[[Calculus ~~ Calculus]]",[
 ["Hyperplane","geometry","w^Tx=b","plane","sets"],
 ["[[Linear approximation ~~ Linear approximation]]","[[near v ~~ v ke paas]]","f(v)+\\nabla f(v)^T(x-v)","lin","approx"],
 ["Quadratic","[[follows the bend ~~ mod ke saath]]","f(v)+f\u0027(v)h+\\tfrac12 f\u0027\u0027(v)h^2","lin","approx"],
 ["[[Directional derivative ~~ Directional derivative]]","[[unit u ~~ unit u]]","\\nabla f(v)^Tu","dir","gradient"],
 ["[[Fastest increase ~~ Sabse tez badhav]]","gradient","\\nabla f/\\|\\nabla f\\|","dir","gradient"],
 ["[[Continuity ~~ Continuity]]","[[at a ~~ a par]]","\\lim_{x\\to a}f(x)=f(a)","cont","continuity"],
 ["Optimum","[[interior ~~ andar]]","f\u0027(x)=0","optima","optima"]]]],
mistakes:["[[Using a direction vector that is not of length 1. ~~ Aisi disha lena jiski length 1 nahi.]]","[[Assuming continuous means differentiable. ~~ Continuous ko differentiable maan lena.]]","[[Forgetting the half in the quadratic term. ~~ Quadratic term ka aadha bhool jaana.]]"]};
