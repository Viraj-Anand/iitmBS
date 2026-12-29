const mem={
 rank:"[[Rank plus nullity is the number of columns. ~~ Rank plus nullity, columns ki sankhya.]]",
 orth:"[[Orthogonal matrix: transpose is inverse, lengths stay. ~~ Orthogonal matrix: transpose hi inverse, length wahi.]]",
 proj:"[[Error is at a right angle. ~~ Error samkon par.]]",
 lsq:"[[Multiply both sides by the transpose. ~~ Dono taraf transpose se guna.]]"};
module.exports={mem,sheet:[["[[Subspaces and projection ~~ Subspaces aur projection]]",[
 ["Rank nullity","m×n","r+\\text{nullity}=n","rank","subspaces"],
 ["Left null space","m×n","\\dim=m-r","rank","subspaces"],
 ["Orthogonal","[[square Q ~~ square Q]]","Q^TQ=I","orth","orthogonal"],
 ["[[Project on a line ~~ Line par projection]]","[[vector a ~~ vector a]]","p=\\dfrac{a^Tb}{a^Ta}a","proj","projection"],
 ["Projection matrix","[[columns of A ~~ A ke columns]]","A(A^TA)^{-1}A^T","[[Symmetric and P squared equals P. ~~ Symmetric aur P ka square P.]]","projection"],
 ["Least squares","[[no exact solution ~~ exact hal nahi]]","A^TA\\hat x=A^Tb","lsq","leastsq"]]]],
mistakes:["[[Computing nullity as rows minus rank. ~~ Nullity ko rows minus rank nikaalna.]]","[[Thinking the sum of two orthogonal matrices is orthogonal. ~~ Do orthogonal matrices ke jod ko orthogonal samajhna.]]","[[Forgetting to divide by a·a in the projection. ~~ Projection mein a·a se bhaag bhool jaana.]]"]};
