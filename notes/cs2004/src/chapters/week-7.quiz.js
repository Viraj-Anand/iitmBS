module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("var","[[The trace of C is 10 and the variance along the first component is 7. The reconstruction error with one component is ~~ C ka trace 10 hai aur pehle component par variance 7. Ek component ke saath reconstruction error hai]]",[
 ["3",1,"Right, the total minus what is kept."],["7",0,"That is the variance kept."],["0.7",0,"That is the fraction explained."]],"[[Total minus kept. ~~ Total minus rakha hua.]]","$10-7=3$.");
mc("comp","[[C has eigenvalues 8, 1.5 and 0.5. What fraction does the first component explain? ~~ C ke eigenvalues 8, 1.5, 0.5 hain. Pehla component kitna hissa samjhata hai?]]",[
 ["80 %",1,"Right, 8 out of 10."],["8 %",0,"Divide by the total of all eigenvalues."],["95 %",0,"That is the first two together."]],"[[Divide by the sum. ~~ Jod se bhaag do.]]","$8/10=0.8$.");
group("[[Covariance ~~ Covariance]]");
num("Variance of a feature","covariance",[[1,3,5],[2,4,9],[0,6,6]],(a,b,c)=>{const m=(a+b+c)/3,x=+r(((a-m)**2+(b-m)**2+(c-m)**2)/3,3);return{
 q:`<p>[[A feature takes the values ${a}, ${b}, ${c}. Find its variance, dividing by n. ~~ Ek feature ki values ${a}, ${b}, ${c} hain. n se bhaag dekar variance nikaalo.]]</p>`,a:x,
 w:[[+r(x*3/2,3),"[[You divided by n minus 1. ~~ Aapne n minus 1 se bhaag diya.]]"],[+r((a*a+b*b+c*c)/3,3),"[[Subtract the mean first. ~~ Pehle mean ghatao.]]"]],h:"Centre, square, average.",s:`<p>Mean ${r(m)}, variance ${x}.</p>`}});
num("Covariance entry","covariance",[[1,2,3,2,4,9],[1,3,5,6,4,2],[0,1,2,1,1,4]],(a,b,c,d,e,f)=>{const mx=(a+b+c)/3,my=(d+e+f)/3,x=+r(((a-mx)*(d-my)+(b-mx)*(e-my)+(c-mx)*(f-my))/3,3);return{
 q:`<p>[[Points (${a},${d}), (${b},${e}), (${c},${f}). Find the off diagonal entry of the covariance matrix (divide by n). ~~ Points (${a},${d}), (${b},${e}), (${c},${f}). Covariance matrix ki off diagonal entry nikaalo (n se bhaag).]]</p>`,a:x,
 w:[[+r(x*1.5,3),"[[You divided by n minus 1. ~~ Aapne n minus 1 se bhaag diya.]]"],[-x,"[[Check the signs of the centred values. ~~ Centred values ke sign check karo.]]"]],h:"Average of the products of centred values.",s:`<p>Means ${r(mx)} and ${r(my)}, entry ${x}.</p>`}});
group("[[Components ~~ Components]]");
num("Variance along a direction","variance",[[5,2,2,1,1],[4,1,3,1,-1],[6,0,2,1,1]],(a,b,c,u,v)=>{const x=+r((a*u*u+2*b*u*v+c*v*v)/(u*u+v*v),3);return{
 q:`<p>[[C has rows (${a}, ${b}) and (${b}, ${c}). Find the variance of the data along the direction (${u}, ${v}). ~~ C ki rows (${a}, ${b}) aur (${b}, ${c}) hain. Disha (${u}, ${v}) mein variance nikaalo.]]</p>`,a:x,
 w:[[+r(x*2,3),"[[Use a unit vector: divide by its squared length. ~~ Unit vector lo: length ke square se bhaag do.]]"]],h:"wᵀCw with unit w.",s:`<p>${x}.</p>`}});
num("Number of components","components",[[50,30,15,4,1],[60,25,10,3,2],[40,30,20,6,4]],(...l)=>{const s=l.reduce((a,b)=>a+b,0);let t=0,k=0;while(t<.95*s-1e-9)t+=l[k++];return{
 q:`<p>[[Eigenvalues of C are ${l.join(", ")}. What is the smallest number of components that explains at least 95 percent of the variance? ~~ C ke eigenvalues ${l.join(", ")} hain. 95 percent variance ke liye kam se kam kitne components chahiye?]]</p>`,a:k,
 w:[[k-1,"[[That falls short of 95 percent. ~~ Ye 95 percent se kam hai.]]"],[5,"[[You need not keep all of them. ~~ Saare rakhne ki zaroorat nahi.]]"]],h:"[[Add from the largest until you reach 95 percent. ~~ Bade se jodte jao jab tak 95 percent na ho.]]",s:`<p>${k} [[components ~~ components]].</p>`}});
multiq("PCA facts","components","[[Which statements about PCA are true? ~~ PCA ke baare mein kya sahi hai?]]",[
 ["[[Principal components are at right angles to each other ~~ Principal components aapas mein samkon par]]",1],["[[Keeping all d components gives zero error ~~ Saare d components rakhne se error zero]]",1],["[[PCA needs class labels ~~ PCA ko class labels chahiye]]",0],["[[Maximising variance and minimising error give the same direction ~~ Variance badhana aur error ghatana ek hi disha deta hai]]",1]],
 "[[PCA is unsupervised. ~~ PCA unsupervised hai.]]","[[No labels are used anywhere. ~~ Kahin labels nahi lagte.]]");
};
