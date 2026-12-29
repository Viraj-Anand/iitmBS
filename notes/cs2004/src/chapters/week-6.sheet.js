const mem={
 def:"[[2 by 2 test: a positive and determinant positive. ~~ 2 by 2 test: a positive aur determinant positive.]]",
 hess:"[[Bowl is minimum, dome is maximum. ~~ Katora minimum, gumbad maximum.]]",
 svd:"[[Singular values are roots of eigenvalues of A transpose A. ~~ Singular values, A transpose A ke eigenvalues ke root.]]"};
module.exports={mem,sheet:[["[[Definiteness and SVD ~~ Definiteness aur SVD]]",[
 ["Positive definite","symmetric A","x^TAx>0","def","definite"],
 ["2×2 test","[[rows (a,b),(b,c) ~~ rows (a,b),(b,c)]]","a>0,\\;ac-b^2>0","def","definite"],
 ["Gram matrix","[[any B ~~ koi bhi B]]","x^TB^TBx=\\|Bx\\|^2","[[Always at least semidefinite. ~~ Hamesha kam se kam semidefinite.]]","definite"],
 ["[[Minimum test ~~ Minimum test]]","[[gradient zero ~~ gradient zero]]","H\\succ 0","hess","critical"],
 ["SVD","[[any matrix ~~ koi bhi matrix]]","A=U\\Sigma V^T","svd","svd"],
 ["Singular value","i","\\sigma_i=\\sqrt{\\lambda_i(A^TA)}","svd","svd"]]]],
mistakes:["[[Calling a matrix positive definite because all entries are positive. ~~ Saari entries positive dekh kar positive definite kehna.]]","[[Writing negative singular values. ~~ Negative singular value likhna.]]","[[Forgetting the square root after finding eigenvalues of AᵀA. ~~ AᵀA ke eigenvalues ke baad square root bhoolna.]]"]};
