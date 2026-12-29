module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("rep","[[The representative is w = (0.6, 0.8). The coefficient of the point (5, 0) is ~~ Representative w = (0.6, 0.8) hai. Point (5, 0) ka coefficient hai]]",[
 ["3",1,"Right, the dot product 5 times 0.6."],["5",0,"That is the length of the point."],["4",0,"That is the length of the residue."]],"[[Dot product. ~~ Dot product.]]","$5\\times0.6+0\\times0.8=3$.");
mc("pca","[[C has rows (3, 0) and (0, 7). The first principal component is ~~ C ki rows (3, 0) aur (0, 7) hain. Pehla principal component hai]]",[
 ["(0, 1)",1,"Right, the larger eigenvalue 7 belongs to the second axis."],["(1, 0)",0,"Its variance is only 3."],["(0, 7)",0,"A component has length 1."]],"[[Largest eigenvalue. ~~ Sabse bada eigenvalue.]]","[[The matrix is diagonal, so the axes are eigenvectors. ~~ Matrix diagonal hai, to axes hi eigenvectors.]]");
mc("var","[[Eigenvalues are 6, 3, 1. The error with one component is ~~ Eigenvalues 6, 3, 1 hain. Ek component ke saath error hai]]",[
 ["4",1,"Right, the sum of the discarded ones."],["6",0,"That is what is kept."],["10",0,"That is the total."]],"[[Add what you drop. ~~ Chhode hue jodo.]]","$3+1=4$.");
group("[[Representation ~~ Representation]]");
num("Residue of a projection","representation",[[3,4,1,0],[2,2,.6,.8],[5,1,0,1]],(a,b,u,v)=>{const k=a*u+b*v,x=+r((a-k*u)**2+(b-k*v)**2,3);return{
 q:`<p>[[Point (${a}, ${b}) and representative w = (${u}, ${v}) of unit length. Find the squared length of the residue. ~~ Point (${a}, ${b}) aur unit representative w = (${u}, ${v}). Residue ki squared length nikaalo.]]</p>`,a:x,
 w:[[+r(k*k,3),"[[That is the squared length of the projection. ~~ Ye projection ki squared length hai.]]"]],h:"[[Length squared of x minus the coefficient squared. ~~ x ki length ka square minus coefficient ka square.]]",s:`<p>${a*a+b*b} − ${r(k*k)} = ${x}.</p>`}});
num("Storage","representation",[[100,50,2],[1000,20,3],[200,100,5]],(n,d,k)=>({q:`<p>[[${n} points in ${d} dimensions lie exactly in a ${k} dimensional subspace through the origin. How many numbers are needed to store representatives and coefficients? ~~ ${d} dimension ke ${n} points origin se jaane wale ${k} dimensional subspace mein hain. Representatives aur coefficients rakhne ko kitne numbers chahiye?]]</p>`,a:d*k+n*k,
 w:[[n*d,"[[That stores the data as it is. ~~ Ye data ko jaisa hai waisa rakhta hai.]]"],[n*k,"[[The representatives must also be stored. ~~ Representatives bhi rakhne padte hain.]]"]],h:"dk + nk.",s:`<p>${d}·${k} + ${n}·${k} = ${d*k+n*k}.</p>`}));
group("PCA");
num("Covariance entry","covariance",[[1,2,3,2,4,9],[1,3,5,6,4,2],[0,1,2,1,1,4]],(a,b,c,d,e,f)=>{const mx=(a+b+c)/3,my=(d+e+f)/3,x=+r(((a-mx)*(d-my)+(b-mx)*(e-my)+(c-mx)*(f-my))/3,3);return{
 q:`<p>[[Points (${a},${d}), (${b},${e}), (${c},${f}). After centering, find the off diagonal entry of C (divide by n). ~~ Points (${a},${d}), (${b},${e}), (${c},${f}). Centre karne ke baad C ki off diagonal entry nikaalo (n se bhaag).]]</p>`,a:x,
 w:[[+r(x*1.5,3),"[[Divide by n, not n minus 1. ~~ n se bhaag do, n minus 1 se nahi.]]"],[+r((a*d+b*e+c*f)/3,3),"[[Centre the data first. ~~ Pehle data centre karo.]]"]],h:"[[Average product of centred values. ~~ Centred values ke guna ka average.]]",s:`<p>${x}.</p>`}});
num("Largest variance","pca",[[5,2],[4,1],[10,6]],(a,b)=>({q:`<p>[[C has rows (${a}, ${b}) and (${b}, ${a}). What is the variance along the first principal component? ~~ C ki rows (${a}, ${b}) aur (${b}, ${a}) hain. Pehle principal component par variance kya hai?]]</p>`,a:a+b,
 w:[[a,"[[That is the variance of one feature. ~~ Ye ek feature ka variance hai.]]"],[a-b,"[[That is the smaller eigenvalue. ~~ Ye chhota eigenvalue hai.]]"]],h:"Eigenvalues are a + b and a − b.",s:`<p>${a+b}.</p>`}));
num("Variance along a given direction","pca",[[5,2,1,1],[4,1,2,1],[6,3,1,-1]],(a,b,u,v)=>{const x=+r((a*u*u+2*b*u*v+a*v*v)/(u*u+v*v),3);return{
 q:`<p>[[C has rows (${a}, ${b}) and (${b}, ${a}). Find the variance along the direction (${u}, ${v}). ~~ C ki rows (${a}, ${b}) aur (${b}, ${a}) hain. Disha (${u}, ${v}) mein variance nikaalo.]]</p>`,a:x,
 w:[[+r(x*(u*u+v*v),3),"[[Make the direction a unit vector. ~~ Disha ko unit vector banao.]]"]],h:"wᵀCw / wᵀw.",s:`<p>${x}.</p>`}});
group("[[Choosing k ~~ k chunna]]");
num("Explained fraction","variance",[[5,3,1,1],[8,4,2,2],[12,5,2,1]],(...l)=>{const s=l.reduce((a,b)=>a+b),x=+r((l[0]+l[1])/s,3);return{
 q:`<p>[[Eigenvalues ${l.join(", ")}. What fraction of the variance do the first two components explain? ~~ Eigenvalues ${l.join(", ")}. Pehle do components variance ka kitna hissa samjhate hain?]]</p>`,a:x,
 w:[[l[0]+l[1],"[[Divide by the total. ~~ Total se bhaag do.]]"]],h:"[[Top two over all. ~~ Upar ke do bata saare.]]",s:`<p>${l[0]+l[1]}/${s} = ${x}.</p>`}});
multiq("PCA facts","variance","[[Which are true for PCA on centred data? ~~ Centred data par PCA ke liye kya sahi hai?]]",[
 ["[[Components are orthonormal ~~ Components orthonormal hain]]",1],["[[Maximising variance equals minimising residue ~~ Variance badhana residue ghatana ek hi]]",1],["[[Eigenvalues of C can be negative ~~ C ke eigenvalues negative ho sakte hain]]",0],["[[With all d components the error is 0 ~~ Saare d components se error 0]]",1]],
 "[[C is positive semidefinite. ~~ C positive semidefinite hai.]]","[[Variances cannot be negative. ~~ Variance negative nahi hota.]]");
mcq("Paradigms","paradigm","[[PCA belongs to ~~ PCA aata hai]]",[
 ["unsupervised learning",1,"Right, it uses no labels."],["supervised learning",0,"No target is used."],["reinforcement learning",0,"There is no reward or action."]],"[[Are labels used? ~~ Labels lagte hain?]]","[[PCA only looks at the features. ~~ PCA sirf features dekhta hai.]]");
};
