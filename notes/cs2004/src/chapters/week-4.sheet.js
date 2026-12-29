const mem={
 eig:"[[Sum is trace, product is determinant. ~~ Jod trace, guna determinant.]]",
 diag:"[[Powers act only on D. ~~ Power sirf D par lagti hai.]]",
 reg:"[[Add columns, keep the same equation. ~~ Columns jodo, equation wahi.]]"};
module.exports={mem,sheet:[["[[Eigen and regression ~~ Eigen aur regression]]",[
 ["Characteristic equation","[[square A ~~ square A]]","\\det(A-\\lambda I)=0","eig","eigen"],
 ["Trace","[[quick check ~~ jaldi check]]","\\sum\\lambda_i=\\operatorname{tr}A","eig","eigen"],
 ["Determinant","[[quick check ~~ jaldi check]]","\\prod\\lambda_i=\\det A","eig","eigen"],
 ["Diagonalisation","[[n independent eigenvectors ~~ n independent eigenvectors]]","A=PDP^{-1}","diag","diagonal"],
 ["Power","k","A^k=PD^kP^{-1}","diag","diagonal"],
 ["Normal equations","[[linear in w ~~ w mein linear]]","X^TXw=X^Ty","reg","regression"]]]],
mistakes:["[[Assuming every matrix with repeated eigenvalues cannot be diagonalised. ~~ Har repeated eigenvalue wali matrix ko non diagonalisable maan lena.]]","[[Forgetting the column of ones for the intercept. ~~ Intercept ke ones ka column bhoolna.]]","[[Raising the trace to a power instead of each eigenvalue. ~~ Har eigenvalue ki jagah trace ki power lena.]]"]};
