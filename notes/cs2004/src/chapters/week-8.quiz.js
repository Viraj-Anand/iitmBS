module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("gd","[[At a point the gradient is (4, −2) and the step size is 0.5. The change in x is ~~ Point par gradient (4, −2) aur step size 0.5 hai. x mein badlaav hai]]",[
 ["(−2, 1)",1,"Right, minus the step size times the gradient."],["(2, −1)",0,"That moves uphill."],["(−4, 2)",0,"Multiply by the step size too."]],"[[Minus η times gradient. ~~ Minus η guna gradient.]]","$-0.5\\times(4,-2)$.");
mc("taylor","[[The third term of the Taylor series of f around x is ~~ x ke paas f ki Taylor series ka teesra term hai]]",[
 ["f″(x) h² / 2",1,"Right."],["f″(x) h²",0,"The factor one half is missing."],["f′(x) h² / 2",0,"The second derivative belongs here."]],"[[Divide by 2 factorial. ~~ 2 factorial se bhaag.]]","$\\tfrac12f\u0027\u0027(x)h^2$.");
group("[[Gradient descent ~~ Gradient descent]]");
num("Two steps of gradient descent","gd",[[1,5,.25],[2,0,.1],[1,4,.1]],(a,x0,e)=>{const g=x=>2*a*(x-1),x1=x0-e*g(x0),x2=+r(x1-e*g(x1),3);return{
 q:`<p>[[f(x) = ${a}(x − 1)². Start at x = ${x0} with step size ${e}. What is x after two steps? ~~ f(x) = ${a}(x − 1)². x = ${x0} se step size ${e} ke saath shuru. Do step ke baad x kya hai?]]</p>`,a:x2,
 w:[[+r(x1,3),"[[That is after one step. ~~ Ye ek step ke baad hai.]]"]],h:"x ← x − η f′(x).",s:`<p>x1 = ${r(x1)}, x2 = ${x2}.</p>`}});
num("Gradient descent in two variables","gd",[[1,1,.1],[2,1,.2],[1,2,.05]],(x,y,e)=>{const nx=x-e*2*x,ny=y-e*6*y,a=+r(nx*nx+3*ny*ny,4);return{
 q:`<p>[[f(x,y) = x² + 3y². Take one step from (${x}, ${y}) with η = ${e}. What is f at the new point? ~~ f(x,y) = x² + 3y². (${x}, ${y}) se η = ${e} ka ek step lo. Naye point par f kya hai?]]</p>`,a,
 w:[[x*x+3*y*y,"[[That is the value before the step. ~~ Ye step se pehle ki value hai.]]"]],h:"Gradient (2x, 6y).",s:`<p>New point (${r(nx)}, ${r(ny)}), f = ${a}.</p>`}});
mcq("Descent direction","descent","[[The gradient is (3, 1). Which is a descent direction? ~~ Gradient (3, 1) hai. Descent direction kaunsa hai?]]",[
 ["(−1, 1)",1,"Right, the dot product is −2."],["(1, −1)",0,"The dot product is +2, so f goes up."],["(1, −3)",0,"The dot product is 0: no first order change."]],"[[Dot product must be negative. ~~ Dot product negative ho.]]","(3)(−1) + (1)(1) = −2.");
group("[[Taylor and stationary points ~~ Taylor aur stationary points]]");
num("Taylor estimate","taylor",[[2,.1],[1,.2],[3,.1]],(x,h)=>{const a=+r(x**3+3*x*x*h+3*x*h*h,4);return{
 q:`<p>[[Use terms up to the second order to estimate (${x} + ${h})³ from x = ${x}. ~~ x = ${x} se second order tak ke terms lekar (${x} + ${h})³ ka andaaza lagao.]]</p>`,a,tol:.0006,
 w:[[+r(x**3+3*x*x*h,4),"[[That is only first order. ~~ Ye sirf first order hai.]]"]],h:"x³ + 3x²h + 3xh².",s:`<p>${a}.</p>`}});
num("Minimum of a quadratic","stationary",[[1,-6,2],[2,-8,1],[3,6,5]],(a,b,c)=>{const x=-b/(2*a),v=+r(a*x*x+b*x+c,3);return{
 q:`<p>[[Find the minimum value of ${a}x² + (${b})x + ${c}. ~~ ${a}x² + (${b})x + ${c} ki sabse chhoti value nikaalo.]]</p>`,a:v,
 w:[[x,"[[That is where the minimum is. Put it back in f. ~~ Ye minimum ki jagah hai. f mein daalo.]]"]],h:"f′(x) = 0.",s:`<p>x = ${r(x)}, f = ${v}.</p>`}});
mcq("Hessian test","stationary","[[f(x,y) = x² − y². At (0,0) there is ~~ f(x,y) = x² − y². (0,0) par hai]]",[
 ["[[a saddle point ~~ saddle point]]",1,"Right."],["[[a minimum ~~ minimum]]",0,"Along y the function goes down."],["[[a maximum ~~ maximum]]",0,"Along x the function goes up."]],"[[Hessian eigenvalues 2 and −2. ~~ Hessian eigenvalues 2 aur −2.]]","[[Mixed signs mean saddle. ~~ Mile sign matlab saddle.]]");
};
