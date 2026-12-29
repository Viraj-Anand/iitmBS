module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("rank","[[A 3 by 5 matrix has rank 2. What is its nullity? ~~ 3 by 5 matrix ki rank 2 hai. Nullity kya hai?]]",[
 ["3",1,"Right, 5 columns minus rank 2."],["1",0,"That is the dimension of the left null space, 3 minus 2."],["2",0,"That is the rank."]],
 "[[Nullity counts from the columns. ~~ Nullity columns se ginte hain.]]","$5-2=3$.");
mc("orth","[[Q is a 4 by 4 orthogonal matrix. Its nullity is ~~ Q ek 4 by 4 orthogonal matrix hai. Uski nullity hai]]",[
 ["0",1,"Right, an orthogonal matrix can be inverted."],["4",0,"That would be the zero matrix."],["[[any number up to 4 ~~ 4 tak koi bhi]]",0,"Its columns are independent, so it is fixed."]],
 "[[Does it have an inverse? ~~ Kya iska inverse hai?]]","[[Full rank, so only x = 0 maps to 0. ~~ Full rank, isliye sirf x = 0 ka output 0.]]");
mc("proj","[[b is already on the line through a. The error b − p is ~~ b pehle se a wali line par hai. Error b − p hai]]",[
 ["[[the zero vector ~~ zero vector]]",1,"Right, the closest point is b itself."],["b",0,"That happens when b is at a right angle to a."],["a",0,"The error does not depend on a in that way."]],
 "[[What is the closest point? ~~ Sabse paas point kaunsa?]]","[[p = b, so e = 0. ~~ p = b, to e = 0.]]");
group("[[Subspaces ~~ Subspaces]]");
num("Rank and dimensions","subspaces",[[3,3,1],[4,5,2],[5,6,3]],(m,n,nl)=>{const rk=n-nl,a=rk+rk+rk;return{
 q:`<p>[[A ${m} by ${n} matrix has nullity ${nl}. Find rank + dim of column space + dim of row space. ~~ ${m} by ${n} matrix ki nullity ${nl} hai. rank + column space ki dimension + row space ki dimension nikaalo.]]</p>`,a,
 w:[[3*n,"[[Subtract the nullity to get the rank. ~~ Rank ke liye nullity ghatao.]]"],[rk,"[[All three equal the rank. Add them. ~~ Teeno rank ke barabar hain. Jodo.]]"]],
 h:"[[All three numbers equal the rank. ~~ Teeno number rank ke barabar hain.]]",s:`<p>rank = ${n} − ${nl} = ${rk}, total ${a}.</p>`}});
num("Left null space","subspaces",[[5,4,2],[6,4,3],[7,9,5]],(m,n,rk)=>({q:`<p>[[A ${m} by ${n} matrix has rank ${rk}. What is the dimension of the left null space? ~~ ${m} by ${n} matrix ki rank ${rk} hai. Left null space ki dimension kya hai?]]</p>`,a:m-rk,
 w:[[n-rk,"[[That is the null space. The left null space uses the number of rows. ~~ Ye null space hai. Left null space mein rows ki sankhya lagti hai.]]"]],h:"m − r.",s:`<p>${m} − ${rk} = ${m-rk}.</p>`}));
multiq("Subspace facts","subspaces","[[Which statements are always true for any matrix A? ~~ Kisi bhi matrix A ke liye kaunsi baatein hamesha sahi hain?]]",[
 ["[[Row rank equals column rank ~~ Row rank aur column rank barabar]]",1],["[[The null space is at a right angle to the row space ~~ Null space, row space se samkon par]]",1],["[[The column space equals the row space ~~ Column space aur row space ek hi hain]]",0],["[[The zero vector is in all four subspaces ~~ Zero vector chaaron subspaces mein hai]]",1]],
 "[[For a non square matrix the two spaces live in different rooms. ~~ Non square matrix mein dono spaces alag jagah rehte hain.]]","[[Column space sits in R to the m, row space in R to the n. ~~ Column space R ki power m mein, row space R ki power n mein.]]");
group("[[Orthogonality and projection ~~ Orthogonality aur projection]]");
multiq("Orthogonal matrices","orthogonal","[[A and B are orthogonal matrices of the same size. Which are also orthogonal? ~~ A aur B same size ki orthogonal matrices hain. Inme se kaun bhi orthogonal hai?]]",[
 ["AB",1],["[[the transpose of A ~~ A ka transpose]]",1],["A + B",0],["2A",0]],
 "[[Check the length of Qx. ~~ Qx ki length check karo.]]","[[Products and transposes keep lengths. Sums and multiples need not. ~~ Guna aur transpose length bachate hain. Jod aur multiple nahi.]]");
num("Projection length","projection",[[10,30],[8,60],[6,45]],(len,d)=>{const a=+r(len*Math.cos(d*Math.PI/180),3);return{
 q:`<p>[[A vector of length ${len} makes an angle of ${d} degrees with a line. How long is its projection on the line? ~~ ${len} length ka vector line se ${d} degree ka angle banata hai. Line par projection kitna lamba hai?]]</p>`,a,
 w:[[+r(len*Math.sin(d*Math.PI/180),3),"[[That is the length of the error. ~~ Ye error ki length hai.]]"]],h:"[[Length times cosine. ~~ Length guna cosine.]]",s:`<p>${len} cos ${d}° = ${a}.</p>`}});
num("Error of a projection","projection",[[1,1,3,1],[1,2,4,3],[2,1,1,3]],(a1,a2,b1,b2)=>{const k=(a1*b1+a2*b2)/(a1*a1+a2*a2),a=+r(Math.hypot(b1-k*a1,b2-k*a2),3);return{
 q:`<p>[[Project b = (${b1}, ${b2}) on a = (${a1}, ${a2}). What is the length of the error b − p? ~~ b = (${b1}, ${b2}) ko a = (${a1}, ${a2}) par project karo. Error b − p ki length kya hai?]]</p>`,a,
 w:[[+r(Math.abs(k)*Math.hypot(a1,a2),3),"[[That is the length of p. ~~ Ye p ki length hai.]]"]],h:"p = (a·b / a·a) a.",s:`<p>p = (${r(k*a1)}, ${r(k*a2)}), error length ${a}.</p>`}});
mcq("Least squares","leastsq","[[The least squares solution of Ax = b solves ~~ Ax = b ka least squares hal kis equation se milta hai]]",[
 ["AᵀA x = Aᵀb",1,"Right, the normal equations."],["AAᵀ x = Ab",0,"The sizes do not even match in general."],["A x = Aᵀb",0,"Both sides need the same multiplication by the transpose."]],
 "[[The error must be at a right angle to the columns. ~~ Error columns se samkon par hona chahiye.]]","[[Aᵀ(b − Ax) = 0. ~~ Aᵀ(b − Ax) = 0.]]");
};
