module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("lag","[[At the constrained optimum of f with g = 0, the gradients of f and g are ~~ g = 0 ke saath f ke optimum par f aur g ke gradients]]",[
 ["[[parallel ~~ parallel]]",1,"Right, one is λ times the other."],["[[at a right angle ~~ samkon par]]",0,"Then sliding along the constraint would still change f."],["[[both zero ~~ dono zero]]",0,"Not required."]],"[[No gain from sliding. ~~ Khisakne se fayda nahi.]]","$\\nabla f=\\lambda\\nabla g$.");
mc("set","[[The intersection of two convex sets is ~~ Do convex sets ka intersection]]",[
 ["[[always convex ~~ hamesha convex]]",1,"Right, a segment inside both stays inside both."],["[[never convex ~~ kabhi convex nahi]]",0,"Two overlapping discs give a convex lens."],["[[convex only if one contains the other ~~ convex tabhi jab ek doosre ke andar ho]]",0,"Not needed."]],"[[Take two points in both. ~~ Dono mein se do points lo.]]","[[The segment lies in each set. ~~ Tukda dono sets mein hota hai.]]");
mc("fun","[[Which function is convex everywhere? ~~ Kaunsa function har jagah convex hai?]]",[
 ["[[e to the power x ~~ e ki power x]]",1,"Right, its second derivative is always positive."],["x³",0,"Its second derivative is negative for negative x."],["−x²",0,"That is concave."]],"[[Check the second derivative. ~~ Second derivative dekho.]]","[[(eˣ)″ = eˣ > 0. ~~ (eˣ)″ = eˣ > 0.]]");
group("[[Constraints ~~ Constraints]]");
num("Closest point on a line","lagrange",[[1,1,4],[1,2,10],[3,4,25]],(a,b,c)=>{const x=+r(c*c/(a*a+b*b),3);return{
 q:`<p>[[Find the minimum of x² + y² subject to ${a}x + ${b}y = ${c}. ~~ ${a}x + ${b}y = ${c} ke saath x² + y² ki sabse chhoti value nikaalo.]]</p>`,a:x,
 w:[[+r(c/Math.hypot(a,b),3),"[[That is the distance. The question asks for the square. ~~ Ye doori hai. Sawaal square maangta hai.]]"]],h:"(x, y) = λ (a, b)/2.",s:`<p>${c}² / (${a}² + ${b}²) = ${x}.</p>`}});
num("Maximum product","lagrange",[[1,1,12],[2,1,20],[3,1,30]],(a,b,c)=>{const x=+r(c*c/(4*a*b),3);return{
 q:`<p>[[Maximise xy subject to ${a}x + ${b}y = ${c}. ~~ ${a}x + ${b}y = ${c} ke saath xy sabse bada karo.]]</p>`,a:x,
 w:[[+r((c/(a+b))**2,3),"[[x and y need not be equal. Use the gradient condition. ~~ x aur y barabar hona zaroori nahi. Gradient wali shart lagao.]]"]],h:"(y, x) = λ (a, b).",s:`<p>ax = by = ${c/2}, product ${x}.</p>`}});
num("Projection onto the unit ball","projected",[[3,4],[6,8],[5,12]],(a,b)=>{const x=+r(a/Math.hypot(a,b),3);return{
 q:`<p>[[A gradient step lands at (${a}, ${b}). The set is the unit ball. What is the first coordinate after projection? ~~ Gradient step (${a}, ${b}) par pahunchta hai. Set unit ball hai. Projection ke baad pehla coordinate kya hai?]]</p>`,a:x,
 w:[[1,"[[Scale the whole vector, do not clip each entry. ~~ Poore vector ko scale karo, har entry mat kaato.]]"]],h:"Divide by the length.",s:`<p>${a}/${Math.hypot(a,b)} = ${x}.</p>`}});
group("[[Convexity ~~ Convexity]]");
multiq("Convex functions","functions","[[f and g are convex. Which are always convex? ~~ f aur g convex hain. Kaun hamesha convex hai?]]",[
 ["f + g",1],["max(f, g)",1],["f − g",0],["3f",1]],"[[Try g = 2x² and f = x². ~~ g = 2x², f = x² try karo.]]","[[f − g = −x² is concave. ~~ f − g = −x² concave hai.]]");
mcq("Local minimum of a convex function","functions","[[A local minimum of a convex function is ~~ Convex function ka local minimum]]",[
 ["[[a global minimum ~~ global minimum hota hai]]",1,"Right."],["[[possibly beaten far away ~~ door kahin usse chhota ho sakta hai]]",0,"The chord to that far point would contradict it."],["[[always unique ~~ hamesha akela]]",0,"A flat bottom has many minimisers."]],"[[Think of the chord. ~~ Chord socho.]]","[[Convexity rules out a lower point elsewhere. ~~ Convexity kahin aur neeche point nahi hone deti.]]");
mcq("Convexity range","functions","[[For which a is ax² + 3x convex? ~~ Kis a ke liye ax² + 3x convex hai?]]",[
 ["a ≥ 0",1,"Right, the second derivative is 2a."],["a ≥ 3",0,"The linear term does not affect convexity."],["a ≤ 0",0,"That gives a concave function."]],"[[Second derivative. ~~ Second derivative.]]","2a ≥ 0.");
};
