module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("eig","[[A 2 by 2 matrix has trace 7 and determinant 10. Its eigenvalues are ~~ 2 by 2 matrix ka trace 7 aur determinant 10 hai. Eigenvalues hain]]",[
 ["[[5 and 2 ~~ 5 aur 2]]",1,"Right, they add to 7 and multiply to 10."],["[[7 and 10 ~~ 7 aur 10]]",0,"Those are the trace and determinant."],["[[10 and 1 ~~ 10 aur 1]]",0,"They would add to 11."]],
 "[[Sum and product. ~~ Jod aur guna.]]","$\\lambda^2-7\\lambda+10=0$.");
mc("diag","[[A 3 by 3 matrix has eigenvalues 1, 4 and 6. Can it be diagonalised? ~~ 3 by 3 matrix ke eigenvalues 1, 4, 6 hain. Kya diagonalise ho sakti hai?]]",[
 ["[[Yes, always ~~ Haan, hamesha]]",1,"Right, distinct eigenvalues give independent eigenvectors."],["[[Only if symmetric ~~ Sirf symmetric ho to]]",0,"Symmetry is enough but not needed."],["[[No ~~ Nahi]]",0,"Three distinct eigenvalues are enough."]],
 "[[Are any repeated? ~~ Koi repeat hai?]]","[[All distinct, so there are three independent eigenvectors. ~~ Sab alag, to teen independent eigenvectors.]]");
group("[[Eigenvalues ~~ Eigenvalues]]");
num("Determinant of an inverse","eigen",[[1,.5,.25],[2,.5,4],[5,.2,.1]],(a,b,c)=>{const d=a*b*c,x=+r(1/d,3);return{
 q:`<p>[[The eigenvalues of A are ${a}, ${b}, ${c}. Find the determinant of the inverse of A. ~~ A ke eigenvalues ${a}, ${b}, ${c} hain. A ke inverse ka determinant nikaalo.]]</p>`,a:x,
 w:[[+r(d,3),"[[That is det A. The inverse has the reciprocal. ~~ Ye det A hai. Inverse ka ulta hota hai.]]"]],h:"det = product; invert it.",s:`<p>det A = ${r(d,3)}, so the answer is ${x}.</p>`}});
num("Trace of a power","eigen",[[1,2,3],[2,3,0],[1,4,2]],(a,b,k)=>{const n=k===0?3:2,x=a**n+b**n;return{
 q:`<p>[[A 2 by 2 matrix has eigenvalues ${a} and ${b}. What is the trace of A to the power ${n}? ~~ 2 by 2 matrix ke eigenvalues ${a} aur ${b} hain. A ki power ${n} ka trace kya hai?]]</p>`,a:x,
 w:[[(a+b)**n,"[[Raise each eigenvalue first, then add. ~~ Pehle har eigenvalue ki power, phir jodo.]]"],[n*(a+b),"[[Powers, not multiples. ~~ Power lagao, guna nahi.]]"]],h:"[[Eigenvalues of the power are the powers. ~~ Power ke eigenvalues, eigenvalues ki power.]]",s:`<p>${a}^${n} + ${b}^${n} = ${x}.</p>`}});
num("Third eigenvalue","eigen",[[7,8,1],[6,6,1],[9,24,2]],(tr,det,l)=>{const s=tr-l,p=det/l,D=s*s-4*p,x=+r((s+Math.sqrt(Math.max(0,D)))/2,3),sq=+r(s*s-2*p,3);return{
 q:`<p>[[A 3 by 3 matrix has trace ${tr}, determinant ${det}, and one eigenvalue ${l}. Find the sum of the squares of the other two eigenvalues. ~~ 3 by 3 matrix ka trace ${tr}, determinant ${det} aur ek eigenvalue ${l} hai. Baaki do eigenvalues ke squares ka jod nikaalo.]]</p>`,a:sq,
 w:[[s*s,"[[Subtract twice the product. ~~ Guna ka dugna ghatao.]]"]],h:"a² + b² = (a+b)² − 2ab.",s:`<p>a + b = ${s}, ab = ${p}, answer ${sq}.</p>`}});
multiq("Eigen facts","eigen","[[Which statements are true? ~~ Kaunsi baatein sahi hain?]]",[
 ["[[A real symmetric matrix has real eigenvalues ~~ Real symmetric matrix ke eigenvalues real]]",1],["[[0 is an eigenvalue exactly when the matrix cannot be inverted ~~ 0 eigenvalue tabhi jab matrix invert na ho]]",1],["[[A and its transpose have the same eigenvalues ~~ A aur transpose ke eigenvalues same]]",1],["[[Eigenvalues of A + B are the sums of those of A and B ~~ A + B ke eigenvalues dono ke jod hote hain]]",0]],
 "[[Sums of matrices do not behave so simply. ~~ Matrices ka jod itna seedha nahi.]]","[[The last one fails unless the matrices share eigenvectors. ~~ Aakhri tabhi sahi jab eigenvectors common hon.]]");
group("[[Diagonalisation and regression ~~ Diagonalisation aur regression]]");
mcq("Diagonalisability","diagonal","[[Which matrix cannot be diagonalised? ~~ Kaunsi matrix diagonalise nahi ho sakti?]]",[
 ["[[rows (3, 1) and (0, 3) ~~ rows (3, 1) aur (0, 3)]]",1,"Right, one eigenvalue and only one eigenvector direction."],["[[rows (3, 0) and (0, 3) ~~ rows (3, 0) aur (0, 3)]]",0,"It is already diagonal."],["[[rows (2, 1) and (1, 2) ~~ rows (2, 1) aur (1, 2)]]",0,"Symmetric matrices can always be diagonalised."],["[[rows (1, 5) and (0, 2) ~~ rows (1, 5) aur (0, 2)]]",0,"Its eigenvalues 1 and 2 are distinct."]],
 "[[Look for a repeated eigenvalue. ~~ Repeated eigenvalue dhoondo.]]","[[A − 3I has rank 1, so the eigenspace has dimension 1. ~~ A − 3I ki rank 1, to eigenspace ki dimension 1.]]");
num("Regression through the origin","regression",[[1,2,2,3,3,7],[1,1,2,2,3,4],[1,3,2,4,4,11]],(x1,y1,x2,y2,x3,y3)=>{const sxy=x1*y1+x2*y2+x3*y3,sxx=x1*x1+x2*x2+x3*x3,a=+r(sxy/sxx,3);return{
 q:`<p>[[Fit y = wx by least squares to (${x1},${y1}), (${x2},${y2}), (${x3},${y3}). Find w. ~~ Points (${x1},${y1}), (${x2},${y2}), (${x3},${y3}) par y = wx least squares se fit karo. w nikaalo.]]</p>`,a,
 w:[[+r((y1+y2+y3)/(x1+x2+x3),3),"[[That is a ratio of sums. Use sum of xy over sum of x squared. ~~ Ye jodon ka ratio hai. xy ka jod bata x² ka jod lo.]]"]],h:"w = Σxy / Σx².",s:`<p>${sxy}/${sxx} = ${a}.</p>`}});
};
