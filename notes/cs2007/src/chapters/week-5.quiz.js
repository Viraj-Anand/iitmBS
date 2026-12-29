module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("normal","[[With X as d by n, the normal equations are ~~ X, d by n ho to normal equations hain]]",[
 ["XXᵀ w = X y",1,"Right."],["XᵀX w = X y",0,"The sizes do not match: XᵀX is n by n."],["X w = y",0,"X w does not even have the right size."]],"[[w has d entries. ~~ w mein d entries.]]","[[XXᵀ is d by d. ~~ XXᵀ d by d hai.]]");
mc("gdr","[[The gradient at w is positive. Gradient descent makes w ~~ w par gradient positive hai. Gradient descent w ko]]",[
 ["[[smaller ~~ chhota karta hai]]",1,"Right, we step against the gradient."],["[[larger ~~ bada karta hai]]",0,"That goes uphill."],["[[unchanged ~~ waisa hi rakhta hai]]",0,"Only a zero gradient does that."]],"[[Minus sign. ~~ Minus sign.]]","$w-\\eta\\nabla$.");
mc("kreg","[[Kernel regression on 500 points has how many coefficients α? ~~ 500 points par kernel regression mein α kitne?]]",[
 ["500",1,"Right, one per training point."],["[[the number of features ~~ features jitne]]",0,"That is ordinary linear regression."],["1",0,"Each point has its own."]],"[[w = Xα. ~~ w = Xα.]]","[[α lives in R to the n. ~~ α R ki power n mein.]]");
group("[[Least squares ~~ Least squares]]");
num("Weight through the origin","linear",[[1,2,2,3],[2,1,4,5],[1,3,3,5]],(a,b,c,d)=>{const x=+r((a*b+c*d)/(a*a+c*c),3);return{
 q:`<p>[[Fit y = wx to (${a}, ${b}) and (${c}, ${d}). Find w, three decimals. ~~ (${a}, ${b}) aur (${c}, ${d}) par y = wx fit karo. w nikaalo, teen decimal.]]</p>`,a:x,tol:.0011,
 w:[[+r((b+d)/(a+c),3),"[[Use sum of xy over sum of x squared. ~~ xy ka jod bata x² ka jod.]]"]],h:"Σxy/Σx².",s:`<p>${x}.</p>`}});
num("Prediction from weights","linear",[[2,-1,3,4],[1,2,5,1],[-3,2,2,6]],(w1,w2,a,b)=>({q:`<p>[[w = (${w1}, ${w2}). What is the prediction at x = (${a}, ${b})? ~~ w = (${w1}, ${w2}). x = (${a}, ${b}) par prediction kya hai?]]</p>`,a:w1*a+w2*b,w:[],h:"wᵀx.",s:`<p>${w1*a+w2*b}.</p>`}));
num("One gradient step","gd",[[0,.1],[1,.05],[2,.02]],(w0,e)=>{const g=2*(14*w0-29),x=+r(w0-e*g,3);return{
 q:`<p>[[For points (1,2), (2,3), (3,7) and loss equal to the sum of squared errors of y = wx, start at w = ${w0} with η = ${e}. What is w after one step? ~~ Points (1,2), (2,3), (3,7), loss y = wx ke squared errors ka jod. w = ${w0}, η = ${e}. Ek step ke baad w?]]</p>`,a:x,
 w:[[+r(w0-e*g/2,3),"[[The gradient of a square has a factor 2. ~~ Square ke gradient mein 2 aata hai.]]"],[+r(w0+e*g,3),"[[Subtract the gradient. ~~ Gradient ghatao.]]"]],h:"Gradient 2(14w − 29).",s:`<p>${x}.</p>`}});
group("[[Kernels and noise ~~ Kernels aur noise]]");
num("Kernel prediction","kreg",[[2,-1,1,2,1],[1,3,2,1,2],[-1,2,1,3,1]],(a1,a2,x1,x2,x)=>{const k=u=>(u*x+1)**2,v=a1*k(x1)+a2*k(x2);return{
 q:`<p>[[Kernel (uv + 1)², training points ${x1} and ${x2} with coefficients ${a1} and ${a2}. Predict at x = ${x}. ~~ Kernel (uv + 1)², training points ${x1}, ${x2} aur coefficients ${a1}, ${a2}. x = ${x} par predict karo.]]</p>`,a:v,
 w:[[a1*x1*x+a2*x2*x,"[[Apply the kernel, not the plain product. ~~ Seedha guna nahi, kernel lagao.]]"]],h:"Σ αᵢ k(xᵢ, x).",s:`<p>${a1}·${k(x1)} + ${a2}·${k(x2)} = ${v}.</p>`}});
mcq("Noise model","prob","[[Least squares equals maximum likelihood when the noise is ~~ Least squares, maximum likelihood ke barabar tab hai jab noise]]",[
 ["[[zero mean Gaussian ~~ zero mean Gaussian]]",1,"Right."],["[[uniform ~~ uniform]]",0,"That gives a different objective."],["[[Laplacian ~~ Laplacian]]",0,"That gives the sum of absolute errors."]],"[[Where does a square in an exponent come from? ~~ Exponent mein square kahan se aata hai?]]","[[The Gaussian density has the squared error in its exponent. ~~ Gaussian density ke exponent mein squared error hai.]]");
multiq("Regression facts","linear","[[Which are true? ~~ Kya sahi hai?]]",[
 ["[[Predictions are a projection of y ~~ Predictions y ka projection hain]]",1],["[[The error is at a right angle to every row of X ~~ Error, X ki har row se samkon par]]",1],["[[The solution is always unique ~~ Hal hamesha ek hi]]",0],["[[Kernel regression can fit curves ~~ Kernel regression curve fit kar sakta hai]]",1]],"[[What if two features are identical? ~~ Do features ek jaise hon to?]]","[[Then XXᵀ is singular and there are many solutions. ~~ Tab XXᵀ singular aur kai hal.]]");
};
