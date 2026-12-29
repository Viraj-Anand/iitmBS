module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("herm","[[Which number cannot be on the diagonal of a Hermitian matrix? ~~ Hermitian matrix ke diagonal par kaunsa number nahi ho sakta?]]",[
 ["2i",1,"Right, a diagonal entry must equal its own conjugate."],["0",0,"Zero is real, so it is allowed."],["−7",0,"Negative real numbers are allowed."]],
 "[[Diagonal entries are their own conjugates. ~~ Diagonal entry apna hi conjugate hoti hai.]]","[[Only real numbers satisfy that. ~~ Sirf real number ye maante hain.]]");
mc("unit","[[Which can be an eigenvalue of a unitary matrix? ~~ Unitary matrix ka eigenvalue kya ho sakta hai?]]",[
 ["0.6 + 0.8i",1,"Right, its absolute value is 1."],["1 + i",0,"Its absolute value is about 1.41."],["2",0,"That would double a length."]],
 "[[Absolute value 1. ~~ Absolute value 1.]]","$\\sqrt{0.36+0.64}=1$.");
group("[[Complex vectors ~~ Complex vectors]]");
num("Norm of a complex vector","inner",[[1,1,2,0],[3,4,0,0],[1,2,2,4]],(a,b,c,d)=>{const s=a*a+b*b+c*c+d*d;return{
 q:`<p>[[For x = (${a} + ${b}i, ${c} + ${d}i), find the squared norm x*x. ~~ x = (${a} + ${b}i, ${c} + ${d}i) ke liye squared norm x*x nikaalo.]]</p>`,a:s,
 w:[[a*a-b*b+c*c-d*d,"[[Conjugate one side, so every part adds with a plus. ~~ Ek taraf conjugate lo, tab har hissa plus mein judta hai.]]"]],h:"|a + bi|² = a² + b².",s:`<p>${s}.</p>`}});
mcq("Inner product order","inner","[[If x*y = 3 − 2i, then y*x equals ~~ x*y = 3 − 2i ho to y*x hai]]",[
 ["3 + 2i",1,"Right, it is the conjugate."],["3 − 2i",0,"Order matters for complex vectors."],["−3 + 2i",0,"That is the negative, not the conjugate."]],"[[Swap gives conjugate. ~~ Adla badli se conjugate.]]","[[y*x is the conjugate of x*y. ~~ y*x, x*y ka conjugate hai.]]");
group("[[Special matrices ~~ Khaas matrices]]");
multiq("Hermitian facts","hermitian","[[A is Hermitian. Which are true? ~~ A Hermitian hai. Kya sahi hai?]]",[
 ["[[All eigenvalues are real ~~ Saare eigenvalues real]]",1],["[[x*Ax is real for every x ~~ Har x ke liye x*Ax real]]",1],["[[All entries are real ~~ Saari entries real]]",0],["[[iA is skew Hermitian ~~ iA skew Hermitian hai]]",1]],
 "[[Off diagonal entries may be complex. ~~ Diagonal ke bahar complex ho sakta hai.]]","[[(iA)* = −iA*= −iA. ~~ (iA)* = −iA* = −iA.]]");
num("Fill a Hermitian matrix","hermitian",[[2,3,1,5],[1,4,2,2],[5,1,6,3]],(a,b,c,d)=>({q:`<p>[[A is Hermitian with first row (${a}, ${b} + ${c}i) and A22 = ${d}. What is the determinant of A? ~~ A Hermitian hai, pehli row (${a}, ${b} + ${c}i) aur A22 = ${d}. A ka determinant kya hai?]]</p>`,a:a*d-(b*b+c*c),
 w:[[a*d-(b*b-c*c),"[[The lower left entry is the conjugate, so the product is the squared size. ~~ Neeche wali entry conjugate hai, to guna size ka square hai.]]"],[a*d,"[[Subtract the product of the off diagonal entries. ~~ Bahar wali entries ka guna ghatao.]]"]],h:"A21 is the conjugate of A12.",s:`<p>${a}·${d} − (${b}² + ${c}²) = ${a*d-b*b-c*c}.</p>`}));
multiq("Unitary facts","unitary","[[U and V are unitary. Which are always unitary? ~~ U aur V unitary hain. Kya hamesha unitary hai?]]",[
 ["UV",1],["U*",1],["U + V",0],["2U",0]],"[[Test U*U = I. ~~ U*U = I check karo.]]","[[(UV)*(UV) = I. Sums and multiples break it. ~~ (UV)*(UV) = I. Jod aur multiple se toot jaata hai.]]");
mcq("Spectral theorem","spectral","[[For a Hermitian A, the Schur form A = UTU* has T ~~ Hermitian A ke liye Schur form A = UTU* mein T hota hai]]",[
 ["[[real diagonal ~~ real diagonal]]",1,"Right."],["[[upper triangular but never diagonal ~~ upper triangular par diagonal kabhi nahi]]",0,"For Hermitian matrices the part above the diagonal vanishes."],["[[equal to the identity ~~ identity ke barabar]]",0,"Only if A is the identity."]],
 "[[T must also be Hermitian. ~~ T ko bhi Hermitian hona padega.]]","[[A triangular Hermitian matrix is real diagonal. ~~ Triangular Hermitian matrix real diagonal hoti hai.]]");
};
