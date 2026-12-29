module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("def","[[A symmetric matrix has eigenvalues 5, 0 and 2. It is ~~ Symmetric matrix ke eigenvalues 5, 0, 2 hain. Ye hai]]",[
 ["positive semidefinite",1,"Right, none is negative and one is zero."],["positive definite",0,"Definite needs every eigenvalue strictly positive."],["indefinite",0,"Indefinite needs both signs."]],
 "[[Is any zero or negative? ~~ Koi zero ya negative?]]","[[Zero is allowed only in the semidefinite case. ~~ Zero sirf semidefinite mein chalta hai.]]");
mc("svd","[[The nonzero singular values of A are 6 and 1. The rank of A is ~~ A ke nonzero singular values 6 aur 1 hain. A ki rank hai]]",[
 ["2",1,"Right, count the nonzero singular values."],["6",0,"That is the largest singular value."],["7",0,"That is their sum."]],"[[Count them. ~~ Gino.]]","[[Rank equals the number of nonzero singular values. ~~ Rank = nonzero singular values ki ginti.]]");
group("[[Definiteness ~~ Definiteness]]");
num("Positive definite range","definite",[[2,8],[1,9],[4,9]],(a,c)=>{const x=+r(Math.sqrt(a*c),3);return{
 q:`<p>[[The matrix with rows (${a}, k) and (k, ${c}) is positive definite when k lies strictly between −t and t. Find t. ~~ Rows (${a}, k) aur (k, ${c}) wali matrix tab positive definite hai jab k, −t aur t ke beech ho. t nikaalo.]]</p>`,a:x,
 w:[[a*c,"[[Take the square root. ~~ Square root lo.]]"]],h:"ac − k² > 0.",s:`<p>k² < ${a*c}, so t = ${x}.</p>`}});
multiq("Which are positive definite","definite","[[Which matrices are positive definite? ~~ Kaunsi matrices positive definite hain?]]",[
 ["[[rows (2, 1) and (1, 2) ~~ rows (2, 1) aur (1, 2)]]",1],["[[rows (1, 2) and (2, 1) ~~ rows (1, 2) aur (2, 1)]]",0],["[[rows (3, 0) and (0, 4) ~~ rows (3, 0) aur (0, 4)]]",1],["[[rows (1, 1) and (1, 1) ~~ rows (1, 1) aur (1, 1)]]",0]],
 "[[Check a and ac − b². ~~ a aur ac − b² check karo.]]","[[Determinants are 3, −3, 12 and 0. ~~ Determinants 3, −3, 12 aur 0 hain.]]");
mcq("Saddle point","critical","[[At a critical point the Hessian has eigenvalues 3 and −2. The point is ~~ Critical point par Hessian ke eigenvalues 3 aur −2 hain. Point hai]]",[
 ["[[a saddle ~~ saddle]]",1,"Right, the function rises one way and falls another."],["[[a local minimum ~~ local minimum]]",0,"That needs all eigenvalues positive."],["[[a local maximum ~~ local maximum]]",0,"That needs all eigenvalues negative."]],
 "[[Mixed signs. ~~ Mile jule sign.]]","[[Indefinite Hessian means saddle. ~~ Indefinite Hessian matlab saddle.]]");
group("[[Singular values ~~ Singular values]]");
num("Largest singular value","svd",[[3,4,0,0],[1,2,2,4],[2,0,0,7]],(a,b,c,d)=>{const p=a*a+c*c,q=a*b+c*d,s=b*b+d*d,x=+r(Math.sqrt((p+s)/2+Math.hypot(p-s,2*q)/2),3);return{
 q:`<p>[[Find the largest singular value of the matrix with rows (${a}, ${b}) and (${c}, ${d}). ~~ Rows (${a}, ${b}) aur (${c}, ${d}) wali matrix ka sabse bada singular value nikaalo.]]</p>`,a:x,
 w:[[+r(x*x,3),"[[That is the eigenvalue of AᵀA. Take its square root. ~~ Ye AᵀA ka eigenvalue hai. Square root lo.]]"]],h:"Eigenvalues of AᵀA, then square root.",s:`<p>AᵀA has rows (${p}, ${q}) and (${q}, ${s}), so σ1 = ${x}.</p>`}});
num("Sum of squares of singular values","svd",[[1,2,3,4],[2,1,0,2],[1,1,1,3]],(a,b,c,d)=>{const x=a*a+b*b+c*c+d*d;return{
 q:`<p>[[For rows (${a}, ${b}) and (${c}, ${d}), find σ1² + σ2². ~~ Rows (${a}, ${b}) aur (${c}, ${d}) ke liye σ1² + σ2² nikaalo.]]</p>`,a:x,
 w:[[a*a+d*d,"[[Every entry counts, not only the diagonal. ~~ Saari entries ginti hain, sirf diagonal nahi.]]"]],h:"trace(AᵀA).",s:`<p>trace of AᵀA = sum of squares of all entries = ${x}.</p>`}});
mcq("Parts of the SVD","svd","[[The columns of V in A = UΣVᵀ are eigenvectors of ~~ A = UΣVᵀ mein V ke columns kiske eigenvectors hain]]",[
 ["AᵀA",1,"Right."],["AAᵀ",0,"Those are the columns of U."],["A",0,"A may not even be square."]],"[[Sizes help: V is n by n. ~~ Size dekho: V, n by n hai.]]","[[AᵀA is n by n. ~~ AᵀA n by n hai.]]");
};
