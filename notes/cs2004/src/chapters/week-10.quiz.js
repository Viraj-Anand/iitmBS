module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("dual","[[The primal minimum is 12. Which dual value is impossible? ~~ Primal minimum 12 hai. Kaunsi dual value namumkin hai?]]",[
 ["15",1,"Right, weak duality keeps the dual at or below 12."],["12",0,"That happens under strong duality."],["7",0,"A dual value below the primal is normal."]],"[[Weak duality. ~~ Weak duality.]]","[[The dual is a lower bound. ~~ Dual neeche ki seema hai.]]");
mc("kkt","[[At the optimum g(x) = −3 for a constraint g(x) ≤ 0. Its multiplier is ~~ Optimum par constraint g(x) ≤ 0 ke liye g(x) = −3 hai. Uska multiplier hai]]",[
 ["0",1,"Right, the constraint is slack."],["3",0,"A slack constraint exerts no force."],["−3",0,"Multipliers of inequalities are never negative."]],"[[u times g is 0. ~~ u guna g, 0.]]","$u\\cdot(-3)=0$.");
group("[[KKT and duality ~~ KKT aur duality]]");
num("Multiplier value","kkt",[[1,3],[2,4],[0,5]],(c,b)=>{const u=2*(b-c);return{
 q:`<p>[[Minimise (x − ${c})² subject to x ≥ ${b}. Find the KKT multiplier. ~~ x ≥ ${b} ke saath (x − ${c})² minimise karo. KKT multiplier nikaalo.]]</p>`,a:u,
 w:[[b,"[[That is x at the optimum. ~~ Ye optimum par x hai.]]"],[(b-c)**2,"[[That is the minimum value. ~~ Ye minimum value hai.]]"]],h:"2(x − c) − u = 0.",s:`<p>x = ${b}, u = ${u}.</p>`}});
num("Dual function","duality",[[2,2],[3,4],[1,6]],(k,u)=>{const x=+r(u*k-u*u/4,3);return{
 q:`<p>[[For minimising x² subject to x ≥ ${k}, find the value of the dual function at u = ${u}. ~~ x ≥ ${k} ke saath x² minimise karne mein u = ${u} par dual function ki value nikaalo.]]</p>`,a:x,
 w:[[k*k,"[[That is the primal optimum, not the dual at this u. ~~ Ye primal optimum hai, is u par dual nahi.]]"]],h:"Minimise x² + u(k − x) over x.",s:`<p>x = u/2, d = ${u}·${k} − ${u}²/4 = ${x}.</p>`}});
multiq("KKT facts","kkt","[[Which are KKT conditions for inequality constraints g ≤ 0? ~~ g ≤ 0 ke liye kaunsi KKT conditions hain?]]",[
 ["u ≥ 0",1],["g(x) ≤ 0",1],["u · g(x) = 0",1],["g(x) = 0 always",0]],"[[A constraint may be slack. ~~ Constraint dheela ho sakta hai.]]","[[Active constraints are not forced. ~~ Active hona zaroori nahi.]]");
multiq("Convex problems","convexopt","[[For a convex optimisation problem, which are true? ~~ Convex optimisation problem ke liye kya sahi hai?]]",[
 ["[[Every local minimum is global ~~ Har local minimum global]]",1],["[[The set of minimisers is convex ~~ Minimisers ka set convex]]",1],["[[There is always exactly one minimiser ~~ Hamesha theek ek minimiser]]",0],["[[Equality constraints must be linear ~~ Equality constraints linear hone chahiye]]",1]],"[[Think of a flat bottom, or e to the minus x. ~~ Flat tal ya e ki power minus x socho.]]","[[There may be many minimisers or none. ~~ Kai ho sakte hain ya ek bhi nahi.]]");
group("[[Linear programming ~~ Linear programming]]");
num("Best corner","lp",[[3,2],[1,4],[2,5]],(p,q)=>{const V=[[0,0],[4,0],[2,2],[0,3]].map(([x,y])=>p*x+q*y),x=Math.max(...V);return{
 q:`<p>[[Maximise ${p}x + ${q}y subject to x + y ≤ 4, x + 2y ≤ 6, x, y ≥ 0. ~~ x + y ≤ 4, x + 2y ≤ 6, x, y ≥ 0 ke saath ${p}x + ${q}y sabse bada karo.]]</p>`,a:x,
 w:[[4*p+3*q,"[[(4,3) breaks both limits. ~~ (4,3) dono seema todta hai.]]"]],h:"Corners (0,0), (4,0), (2,2), (0,3).",s:`<p>${V.join(", ")}: maximum ${x}.</p>`}});
mcq("LP dual","lp","[[The dual of a maximisation LP with 3 constraints and 2 variables has ~~ 3 constraints aur 2 variables wale maximisation LP ke dual mein hote hain]]",[
 ["[[3 variables and 2 constraints ~~ 3 variables aur 2 constraints]]",1,"Right, one price per constraint."],["[[2 variables and 3 constraints ~~ 2 variables aur 3 constraints]]",0,"Variables and constraints swap."],["[[5 variables ~~ 5 variables]]",0,"They swap, they do not add."]],"[[Each constraint gets a price. ~~ Har constraint ko keemat.]]","[[Sizes swap. ~~ Size badal jaate hain.]]");
};
