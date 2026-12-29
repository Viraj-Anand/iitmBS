module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("cont","[[f(x) = |x − 2|. At x = 2 the function is ~~ f(x) = |x − 2|. x = 2 par function]]",[
 ["[[continuous but not differentiable ~~ continuous hai par differentiable nahi]]",1,"Right, the slope jumps from -1 to 1."],["[[differentiable ~~ differentiable hai]]",0,"The left and right slopes differ."],["[[not continuous ~~ continuous nahi]]",0,"Both limits equal f(2) = 0."]],
 "[[Draw the V shape. ~~ V shape banao.]]","[[There is no break but there is a corner. ~~ Toot nahi hai par kona hai.]]");
mc("lin","[[The linear approximation of f around 0 for f(x) = e to the power 2x is ~~ f(x) = e ki power 2x ka 0 ke paas linear approximation hai]]",[
 ["1 + 2x",1,"Right: f(0)=1 and the slope at 0 is 2."],["1 + x",0,"The chain rule gives slope 2, not 1."],["2x",0,"The value f(0) = 1 is missing."]],
 "[[Value plus slope times x. ~~ Value plus slope guna x.]]","$f(0)=1$, $f\u0027(0)=2$.");
mc("dir","[[The gradient at a point is (0, −5). In which direction does f increase fastest? ~~ Kisi point par gradient (0, −5) hai. f sabse tez kis taraf badhta hai?]]",[
 ["(0, −1)",1,"Right, along the gradient."],["(0, 1)",0,"That is the direction of fastest decrease."],["(1, 0)",0,"That is at a right angle, so no change."]],
 "[[Follow the gradient. ~~ Gradient ke saath chalo.]]","[[The unit vector along the gradient is (0, −1). ~~ Gradient ke along unit vector (0, −1) hai.]]");
group("[[Continuity and derivatives ~~ Continuity aur derivative]]");
num("Continuity","continuity",[[2,1],[3,2],[4,1]],(c,k)=>{const a=2*k*c,b=k*c*c-a*c;return{
 q:`<p>[[f(x) = ${k}x² for x at most ${c}, and ax + b for x above ${c}. f is differentiable at ${c}. Find b. ~~ x zyada se zyada ${c} ho to f(x) = ${k}x², upar ho to ax + b. f, ${c} par differentiable hai. b nikaalo.]]</p>`,a:b,
 w:[[a,"[[That is a. Now use continuity to get b. ~~ Ye a hai. Ab continuity se b nikaalo.]]"],[k*c*c,"[[That is the value at the joint, not b. ~~ Ye jod par value hai, b nahi.]]"]],
 h:"[[Match slopes first, then values. ~~ Pehle dhalaan milao, phir value.]]",s:`<p>a = ${a}; ${a}·${c} + b = ${k*c*c}, so b = ${b}.</p>`}});
multiq("Differentiability facts","continuity","[[Which statements are true? ~~ Kaunsi baatein sahi hain?]]",[
 ["[[A differentiable function is continuous ~~ Differentiable function continuous hota hai]]",1],["[[A continuous function is always differentiable ~~ Continuous function hamesha differentiable hota hai]]",0],["[[If the left and right limits differ, the function is not continuous there ~~ Left aur right limit alag ho to wahan continuous nahi]]",1],["[[A sum of two continuous functions is continuous ~~ Do continuous functions ka jod continuous hota hai]]",1]],
 "[[Think of |x|. ~~ |x| socho.]]","[[|x| is continuous but not differentiable at 0. ~~ |x| 0 par continuous hai, differentiable nahi.]]");
group("[[Approximation ~~ Approximation]]");
num("Linear approximation","approx",[[1,1,1.2,.8],[2,1,2.1,1.1],[1,2,.9,2.1]],(p,q,x,y)=>{const f0=3*p*p+4*q*q+10,a=+r(f0+6*p*(x-p)+8*q*(y-q),3);return{
 q:`<p>[[Linearise f(x,y) = 3x² + 4y² + 10 around (${p}, ${q}) and estimate f(${x}, ${y}). ~~ f(x,y) = 3x² + 4y² + 10 ko (${p}, ${q}) ke paas linearise karo aur f(${x}, ${y}) ka andaaza lagao.]]</p>`,a,
 w:[[+r(3*x*x+4*y*y+10,3),"[[That is the exact value, not the linear estimate. ~~ Ye exact value hai, linear andaaza nahi.]]"],[f0,"[[You left out the gradient terms. ~~ Gradient wale terms chhoot gaye.]]"]],
 h:"[[f at the point plus gradient dot the step. ~~ Point par f plus gradient dot step.]]",s:`<p>f(${p},${q}) = ${f0}, gradient (${6*p}, ${8*q}), estimate ${a}.</p>`}});
num("Quadratic approximation","approx",[[.5],[1],[.2]],h=>{const a=+r(1+h+h*h/2,4);return{
 q:`<p>[[Use the second order approximation of e to the x around 0 to estimate it at x = ${h}. ~~ e ki power x ka 0 ke paas second order approximation se x = ${h} par andaaza lagao.]]</p>`,a,
 w:[[1+h,"[[That stops at the linear term. ~~ Ye linear term par ruk gaya.]]"],[+r(1+h+h*h,4),"[[The squared term is divided by 2. ~~ Square wale term ko 2 se bhaag dete hain.]]"]],
 h:"1 + x + x²/2.",s:`<p>${a}.</p>`}});
group("[[Gradient and direction ~~ Gradient aur disha]]");
num("Directional derivative","gradient",[[1,2,3,4],[2,1,4,3],[1,1,0,1]],(x,y,a,b)=>{const g=[2*x*y,x*x+6*y],n=Math.hypot(a,b),d=+r((g[0]*a+g[1]*b)/n,3);return{
 q:`<p>[[f(x,y) = x²y + 3y². Find the directional derivative at (${x}, ${y}) along the direction (${a}, ${b}). ~~ f(x,y) = x²y + 3y². Point (${x}, ${y}) par (${a}, ${b}) ki disha mein directional derivative nikaalo.]]</p>`,a:d,
 w:[[g[0]*a+g[1]*b,"[[Make the direction a unit vector first. ~~ Pehle disha ko unit vector banao.]]"],[+r(Math.hypot(...g),3),"[[That is the maximum rate, not the rate along this direction. ~~ Ye maximum rate hai, is disha ka nahi.]]"]],
 h:"[[Gradient (2xy, x² + 6y), then dot with the unit direction. ~~ Gradient (2xy, x² + 6y), phir unit disha ke saath dot.]]",s:`<p>Gradient (${g[0]}, ${g[1]}), length of direction ${r(n)}, answer ${d}.</p>`}});
num("Gradient length","gradient",[[1,2],[2,1],[3,1]],(x,y)=>{const g=[2*x*y,x*x+6*y],a=+r(Math.hypot(...g),3);return{
 q:`<p>[[For f(x,y) = x²y + 3y², what is the largest rate of increase at (${x}, ${y})? ~~ f(x,y) = x²y + 3y² ke liye (${x}, ${y}) par sabse bada badhne ka rate kya hai?]]</p>`,a,
 w:[[g[0]+g[1],"[[Take the length, not the sum. ~~ Length lo, jod nahi.]]"]],h:"[[It is the length of the gradient. ~~ Ye gradient ki length hai.]]",s:`<p>(${g[0]}, ${g[1]}) has length ${a}.</p>`}});
mcq("Closest point","optima","[[Which quantity is easiest to minimise when looking for the point of y = x² closest to (0, 2)? ~~ y = x² ka (0, 2) se sabse paas point dhoondne ke liye kya minimise karna aasaan hai?]]",[
 ["x² + (x² − 2)²",1,"Right, the squared distance."],["x² − 2",0,"That ignores the horizontal distance."],["(x² − 2)²",0,"That is only the vertical part."]],
 "[[Distance squared. ~~ Doori ka square.]]","[[The point is (x, x²), so add the two squared differences. ~~ Point (x, x²) hai, dono antar ke square jodo.]]");
};
