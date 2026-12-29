const mem={
 inner:"[[Conjugate first, then multiply. ~~ Pehle conjugate, phir guna.]]",
 herm:"[[Hermitian: real eigenvalues, orthogonal eigenvectors. ~~ Hermitian: real eigenvalues, orthogonal eigenvectors.]]",
 unit:"[[Unitary: lengths stay, eigenvalues have size 1. ~~ Unitary: length wahi, eigenvalues ka size 1.]]",
 spec:"[[Normal matrices diagonalise with a unitary. ~~ Normal matrix unitary se diagonalise hoti hai.]]"};
module.exports={mem,sheet:[["[[Complex matrices ~~ Complex matrices]]",[
 ["Inner product","[[complex x, y ~~ complex x, y]]","x^*y","inner","inner"],
 ["Hermitian","[[definition ~~ paribhasha]]","A^*=A","herm","hermitian"],
 ["Skew Hermitian","[[imaginary eigenvalues ~~ imaginary eigenvalues]]","A^*=-A","herm","hermitian"],
 ["Unitary","[[definition ~~ paribhasha]]","U^*U=I","unit","unitary"],
 ["Schur","[[any square A ~~ koi bhi square A]]","A=UTU^*","spec","spectral"],
 ["Normal","[[unitary diagonalisation ~~ unitary diagonalisation]]","A^*A=AA^*","spec","spectral"]]]],
mistakes:["[[Using transpose without conjugate. ~~ Conjugate ke bina sirf transpose lena.]]","[[Saying a Hermitian matrix must have real entries. ~~ Ye kehna ki Hermitian ki saari entries real hoti hain.]]","[[Saying eigenvalues of a unitary matrix are 1 or minus 1 only. ~~ Unitary ke eigenvalues sirf 1 ya minus 1 maanna.]]"]};
