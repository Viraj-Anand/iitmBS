module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("kern","[[With the linear kernel, kernel PCA is the same as ~~ Linear kernel ke saath kernel PCA barabar hai]]",[
 ["[[ordinary PCA ~~ aam PCA]]",1,"Right, the feature map is the identity."],["K-means",0,"That is a clustering method."],["[[nothing useful, it is invalid ~~ kuch nahi, invalid hai]]",0,"The linear kernel is valid."]],"[[What is phi here? ~~ Yahan phi kya hai?]]","$\\phi(x)=x$.");
mc("valid","[[Which is not guaranteed to be a kernel when k1 and k2 are? ~~ k1, k2 kernel hon to kaun zaroori kernel nahi?]]",[
 ["k1 − k2",1,"Right, the difference can have negative eigenvalues."],["k1 + k2",0,"Sums are kernels."],["k1 · k2",0,"Products are kernels."]],"[[Think of subtracting a bigger matrix. ~~ Badi matrix ghatane ka socho.]]","[[K1 − K2 need not be positive semidefinite. ~~ K1 − K2 positive semidefinite hona zaroori nahi.]]");
group("[[Kernel values ~~ Kernel values]]");
num("Polynomial kernel","kernel",[[1,2,3,1,2],[2,1,1,1,3],[1,-1,2,1,4]],(a,b,c,d,p)=>{const t=a*c+b*d,x=(t+1)**p;return{
 q:`<p>[[Compute k(x,y) = (xᵀy + 1) to the power ${p} for x = (${a}, ${b}) and y = (${c}, ${d}). ~~ x = (${a}, ${b}), y = (${c}, ${d}) ke liye k(x,y) = (xᵀy + 1) ki power ${p} nikaalo.]]</p>`,a:x,
 w:[[t**p,"[[You left out the +1. ~~ +1 chhoot gaya.]]"],[t+1,"[[Raise to the power. ~~ Power lagana baaki hai.]]"]],h:"[[Dot product first. ~~ Pehle dot product.]]",s:`<p>(${t} + 1)^${p} = ${x}.</p>`}});
num("Gaussian kernel","kernel",[[0,0,1,1,1],[1,2,1,4,2],[0,3,4,0,5]],(a,b,c,d,s)=>{const q=(a-c)**2+(b-d)**2,x=+r(Math.exp(-q/(2*s*s)),3);return{
 q:`<p>[[Gaussian kernel with σ = ${s}. Find k for (${a}, ${b}) and (${c}, ${d}), three decimals. ~~ σ = ${s} wale Gaussian kernel se (${a}, ${b}) aur (${c}, ${d}) ke liye k nikaalo, teen decimal.]]</p>`,a:x,tol:.0011,
 w:[[+r(Math.exp(-q),3),"[[Divide by twice sigma squared. ~~ Sigma square ke dugne se bhaag do.]]"]],h:"exp(−‖x−y‖² / 2σ²).",s:`<p>exp(−${q}/${2*s*s}) = ${x}.</p>`}});
num("Size of the feature space","feature",[[2,2],[2,3],[10,2]],(d,p)=>{let n=1;for(let i=1;i<=p;i++)n=n*(d+i)/i;return{
 q:`<p>[[How many monomials of degree at most ${p} are there in ${d} variables, counting the constant? ~~ ${d} variables mein degree zyada se zyada ${p} ke kitne monomials hain, constant mila kar?]]</p>`,a:n,
 w:[[d**p,"[[Count all degrees from 0 to p, without repeats. ~~ Degree 0 se p tak sab gino, bina dohraav.]]"]],h:"C(d+p, p).",s:`<p>${n}.</p>`}});
group("[[Validity and kernel PCA ~~ Validity aur kernel PCA]]");
multiq("Valid kernels","valid","[[Which are valid kernels on real vectors? ~~ Real vectors par kaunse valid kernel hain?]]",[
 ["(xᵀy)³ + 2",1],["exp(−‖x − y‖²)",1],["xᵀy − ‖x‖²‖y‖²",0],["2 xᵀy",1]],"[[Test k(x,x). ~~ k(x,x) test karo.]]","[[For large x the third one is negative at (x,x). ~~ Bade x par teesra (x,x) par negative.]]");
num("Determinant test","valid",[[4,9],[1,16],[9,25]],(a,b)=>{const x=Math.sqrt(a*b);return{
 q:`<p>[[A valid kernel has k(x,x) = ${a} and k(y,y) = ${b}. What is the largest possible value of k(x,y)? ~~ Valid kernel mein k(x,x) = ${a} aur k(y,y) = ${b}. k(x,y) ki sabse badi value kya ho sakti hai?]]</p>`,a:x,
 w:[[a*b,"[[Take the square root. ~~ Square root lo.]]"],[(a+b)/2,"[[It is the geometric mean, not the average. ~~ Geometric mean hai, average nahi.]]"]],h:"k(x,y)² ≤ k(x,x) k(y,y).",s:`<p>${x}.</p>`}});
multiq("Kernel PCA","kpca","[[Which are true for kernel PCA? ~~ Kernel PCA ke liye kya sahi hai?]]",[
 ["[[K must be centred ~~ K ko centre karna padta hai]]",1],["[[It works with an n by n matrix ~~ n by n matrix se kaam karta hai]]",1],["[[It always needs phi written out ~~ phi likhna zaroori hai]]",0],["[[It can find curved structure ~~ Muda hua dhaancha pakad sakta hai]]",1]],"[[That is the whole point of the trick. ~~ Yahi trick ka point hai.]]","[[phi is never built. ~~ phi kabhi nahi banta.]]");
mcq("Cost","limits","[[With d = 10000 features and n = 100 points, the cheaper matrix for PCA is ~~ d = 10000 features aur n = 100 points par PCA ke liye sasti matrix]]",[
 ["XᵀX, 100 × 100",1,"Right, it has the same nonzero eigenvalues."],["XXᵀ, 10000 × 10000",0,"That is a hundred times larger on each side."],["[[Neither can be used ~~ Dono nahi]]",0,"Both give the answer."]],"[[Compare sizes. ~~ Size compare karo.]]","[[Use the n by n matrix. ~~ n by n matrix lo.]]");
};
