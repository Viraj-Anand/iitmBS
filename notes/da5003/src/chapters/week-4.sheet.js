const mem={
 svd:'[[Rank equals the number of non zero singular values. ~~ Rank = non zero singular values ki ginti.]]',
 lowrank:'[[Spectral: next value. Frobenius: root of the rest squared. ~~ Spectral: agla value. Frobenius: baaki squares ka root.]]',
 power:'[[Multiply and normalise; the biggest direction wins. ~~ Guna aur normalise; sabse badi dishaa jeetti.]]',
 random:'[[Sketch with a random matrix, then solve small. ~~ Random matrix se sketch, phir chhota solve.]]'};
module.exports={mem,sheet:[['SVD',[
 ['Decomposition','[[any matrix ~~ koi bhi matrix]]','A=U\\Sigma V^T','svd','svd'],
 ['Errors','[[rank k ~~ rank k]]','\\sigma_{k+1},\\ \\sqrt{\\textstyle\\sum_{i>k}\\sigma_i^2}','lowrank','lowrank'],
 ['Top vector','[[iterative ~~ iterative]]','x\\leftarrow A^TAx','power','power'],
 ['Randomized','[[large data ~~ bada data]]','Q=orth(A\\Omega),\\ svd(Q^TA)','random','random']]]],
mistakes:['[[Adding discarded values instead of their squares. ~~ Squares ke bajaye values jodna.]]','[[Saying eigenvalues of A transpose A are sigma. ~~ A transpose A ke eigenvalues ko sigma kehna.]]','[[Forgetting oversampling in the random sketch. ~~ Sketch mein oversampling bhoolna.]]']};
