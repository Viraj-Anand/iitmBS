module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("exp","[[X has mean 3 and variance 4. E[X²] is ~~ X ka mean 3 aur variance 4 hai. E[X²] hai]]",[
 ["13",1,"Right, variance plus the squared mean."],["7",0,"Square the mean before adding."],["5",0,"Subtracting goes the other way."]],"[[Var = E[X²] − mean². ~~ Var = E[X²] − mean².]]","$4+3^2=13$.");
mc("joint","[[f(x,y) is 2 on the region 0 < y < x < 1. Are X and Y independent? ~~ f(x,y), region 0 < y < x < 1 par 2 hai. Kya X aur Y independent hain?]]",[
 ["[[No ~~ Nahi]]",1,"Right, the allowed y depends on x."],["[[Yes, because the density is constant ~~ Haan, kyunki density constant hai]]",0,"A constant on a triangle is not a product of marginals."],["[[Cannot tell ~~ Bata nahi sakte]]",0,"The region already decides it."]],"[[Look at the region. ~~ Region dekho.]]","[[Independence needs a rectangle. ~~ Independence ke liye rectangle chahiye.]]");
group("[[One variable ~~ Ek variable]]");
num("Normalising constant","pdf",[[1,2],[2,1],[2,2]],(n,c)=>{const k=+r((n+1)/c**(n+1),4);return{
 q:`<p>[[f(x) = k x to the power ${n} on [0, ${c}] and 0 elsewhere. Find k. ~~ [0, ${c}] par f(x) = k x ki power ${n}, baaki 0. k nikaalo.]]</p>`,a:k,
 w:[[+r(1/c,4),"[[Integrate the power before setting the area to 1. ~~ Area 1 rakhne se pehle power integrate karo.]]"]],h:"Total area is 1.",s:`<p>k · ${c}^${n+1}/${n+1} = 1, k = ${k}.</p>`}});
num("Exponential probability","common",[[1,2],[.5,4],[2,1]],(l,t)=>{const x=+r(Math.exp(-l*t),3);return{
 q:`<p>[[X is exponential with rate ${l}. Find P(X > ${t}), three decimals. ~~ X exponential hai, rate ${l}. P(X > ${t}) nikaalo, teen decimal.]]</p>`,a:x,tol:.0011,
 w:[[+r(1-Math.exp(-l*t),3),"[[That is P(X ≤ t). ~~ Ye P(X ≤ t) hai.]]"]],h:"e^(−λt).",s:`<p>e^(−${l*t}) = ${x}.</p>`}});
num("Variance of a uniform","expectation",[[0,6],[2,8],[-1,11]],(a,b)=>{const x=(b-a)**2/12;return{
 q:`<p>[[X is uniform on (${a}, ${b}). Find Var(X). ~~ X, (${a}, ${b}) par uniform hai. Var(X) nikaalo.]]</p>`,a:x,
 w:[[(a+b)/2,"[[That is the mean. ~~ Ye mean hai.]]"]],h:"(b − a)² / 12.",s:`<p>${b-a}² / 12 = ${x}.</p>`}});
group("[[Joint and transformed ~~ Joint aur transformed]]");
num("Marginal density","joint",[[.5],[.25],[.8]],x=>{const a=+r(x+.5,3);return{
 q:`<p>[[f(x,y) = x + y on the unit square. Find the marginal density of X at x = ${x}. ~~ Unit square par f(x,y) = x + y. x = ${x} par X ki marginal density nikaalo.]]</p>`,a,
 w:[[+r(x+1,3),"[[The integral of y from 0 to 1 is one half. ~~ y ka 0 se 1 tak integral aadha hai.]]"]],h:"Integrate over y.",s:`<p>x + 1/2 = ${a}.</p>`}});
num("Conditional expectation","joint",[[.5],[1],[.2]],x=>{const a=+r((x/2+1/3)/(x+.5),3);return{
 q:`<p>[[f(x,y) = x + y on the unit square. Find E[Y given X = ${x}], three decimals. ~~ Unit square par f(x,y) = x + y. E[Y jab X = ${x}] nikaalo, teen decimal.]]</p>`,a,tol:.0011,
 w:[[+r(x/2+1/3,3),"[[Divide by the marginal of X. ~~ X ke marginal se bhaag do.]]"]],h:"Integrate y times the conditional density.",s:`<p>(x/2 + 1/3)/(x + 1/2) = ${a}.</p>`}});
num("Linear transformation","transform",[[2,3,4],[-3,1,2],[5,0,1]],(a,b,v)=>({q:`<p>[[Var(X) = ${v}. Find Var(${a}X + ${b}). ~~ Var(X) = ${v}. Var(${a}X + ${b}) nikaalo.]]</p>`,a:a*a*v,
 w:[[a*v+b,"[[A shift does not change variance and the factor is squared. ~~ Sarkane se variance nahi badalta aur factor ka square hota hai.]]"],[a*v,"[[Square the factor. ~~ Factor ka square karo.]]"]],h:"a² Var(X).",s:`<p>${a*a}·${v} = ${a*a*v}.</p>`}));
};
