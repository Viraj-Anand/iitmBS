module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("mvn","[[X and Y are jointly normal with covariance 0. What follows? ~~ X aur Y jointly normal hain, covariance 0. Kya nateeja?]]",[
 ["[[They are independent ~~ Wo independent hain]]",1,"Right. For jointly normal variables this is enough."],["[[Nothing, covariance says little ~~ Kuch nahi]]",0,"True in general, but jointly normal is special."],["[[They have the same variance ~~ Variance barabar]]",0,"Covariance says nothing about that."]],"[[Look at the density when the covariance matrix is diagonal. ~~ Covariance matrix diagonal ho to density dekho.]]","[[The density splits into a product. ~~ Density product mein toot jaati hai.]]");
mc("mle","[[Data 2, 5, 9 come from Uniform(0, θ). The maximum likelihood estimate of θ is ~~ Data 2, 5, 9, Uniform(0, θ) se. θ ka maximum likelihood estimate]]",[
 ["9",1,"Right, the smallest value that allows all data."],["[[16/3, the mean ~~ 16/3, mean]]",0,"Then 9 would be impossible."],["[[32/3, twice the mean ~~ 32/3, mean ka dugna]]",0,"That is the method of moments."],["2",0,"Then 5 and 9 would be impossible."]],"[[The likelihood falls with θ. ~~ Likelihood θ ke saath girta hai.]]","$\\hat\\theta=\\max x_i=9$.");
mc("em","[[What does the E step compute? ~~ E step kya nikaalta hai?]]",[
 ["[[The share each component has in each point ~~ Har point mein har component ka hissa]]",1,"Right, with the current parameters."],["[[New means and variances ~~ Naye means aur variances]]",0,"That is the M step."],["[[The number of components ~~ Components ki ginti]]",0,"That is chosen before."]],"[[Expectation of the hidden group. ~~ Chhupe group ki expectation.]]","[[The responsibilities. ~~ Responsibilities.]]");
mc("lim","[[The sample size grows from 100 to 400. The standard deviation of the average becomes ~~ Sample 100 se 400 hua. Average ki standard deviation]]",[
 ["[[half ~~ aadhi]]",1,"Right, it falls with the root of n."],["[[a quarter ~~ chauthai]]",0,"That is the variance."],["[[the same ~~ wahi]]",0,"More data help."],["[[double ~~ dugni]]",0,"The other direction."]],"σ/√n.","$\\sqrt4=2$.");
group("[[Normal and likelihood ~~ Normal aur likelihood]]");
num("Variance of a combination","mvn",[[4,9,2,2,-1],[1,4,1,2,3],[9,1,-1,3,2]],(a,b,c,p,q)=>{const v=p*p*a+q*q*b+2*p*q*c;return{
 q:`<p>[[Var(X) = ${a}, Var(Y) = ${b}, Cov(X, Y) = ${c}. Find Var(${p}X ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)}Y). ~~ Var(X) = ${a}, Var(Y) = ${b}, Cov(X, Y) = ${c}. Var(${p}X ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)}Y) nikaalo.]]</p>`,a:v,
 w:[[p*p*a+q*q*b,"[[The covariance term is missing. ~~ Covariance wala term chhoot gaya.]]"],[p*p*a+q*q*b+p*q*c,"[[The covariance counts twice. ~~ Covariance do baar ginta hai.]]"]],h:"a²Var(X) + b²Var(Y) + 2ab Cov.",s:`<p>${p*p*a} + ${q*q*b} + (${2*p*q*c}) = ${v}.</p>`}});
num("Exponential rate","mle",[[[1,3,4]],[[2,2,6,6]],[[.5,1.5,.4]]],D=>{const s=D.reduce((x,y)=>x+y,0),a=+r(D.length/s,3);return{
 q:`<p>[[Waiting times ${D.join(", ")} come from an exponential distribution. Maximum likelihood estimate of λ, three decimals? ~~ Waiting times ${D.join(", ")} exponential se hain. λ ka maximum likelihood estimate, teen decimal?]]</p>`,a,tol:.0011,
 w:[[+r(s/D.length,3),"[[That is the mean. λ is one over it. ~~ Ye mean hai. λ iska ulta hai.]]"]],h:"1 / mean.",s:`<p>${D.length} / ${s} = ${a}.</p>`}});
num("Normal variance","mle",[[[2,4,6]],[[1,1,4,6]],[[0,5,10,5]]],D=>{const n=D.length,m=D.reduce((x,y)=>x+y,0)/n,S=D.reduce((x,y)=>x+(y-m)**2,0),a=+r(S/n,3);return{
 q:`<p>[[Data ${D.join(", ")} from a normal distribution. Maximum likelihood estimate of σ², three decimals? ~~ Normal distribution ka data ${D.join(", ")}. σ² ka maximum likelihood estimate, teen decimal?]]</p>`,a,tol:.0011,
 w:[[+r(S/(n-1),3),"[[Maximum likelihood divides by n. ~~ Maximum likelihood n se bhaag deta hai.]]"],[+r(Math.sqrt(S/n),3),"[[That is σ, not its square. ~~ Ye σ hai, square nahi.]]"]],h:"Mean of the squared distances.",s:`<p>${r(S,3)} / ${n} = ${a}.</p>`}});
group("[[EM and limits ~~ EM aur limits]]");
num("Share of a component","em",[[.8,.4,.2,.1],[.3,.2,.7,.2],[.6,.1,.4,.3]],(p,f,q,g)=>{const a=+r(p*f/(p*f+q*g),3);return{
 q:`<p>[[At a point the first component has weight ${p} and density ${f}, the second weight ${q} and density ${g}. Share of the first, three decimals? ~~ Ek point par pehle component ka weight ${p}, density ${f}; doosre ka weight ${q}, density ${g}. Pehle ka hissa, teen decimal?]]</p>`,a,tol:.0011,
 w:[[+r(f/(f+g),3),"[[Use the weights as well. ~~ Weights bhi lagao.]]"],[+r(p*f,3),"[[Divide by the total. ~~ Total se bhaag do.]]"]],h:"Weight times density, over the sum.",s:`<p>${r(p*f,3)} / (${r(p*f,3)} + ${r(q*g,3)}) = ${a}.</p>`}});
num("M step mean","em",[[[1,3,8],[.9,.5,.1]],[[0,2,10],[1,.5,0]],[[2,4,6],[.2,.4,.4]]],(X,G)=>{const n=G.reduce((a,b)=>a+b,0),a=+r(X.reduce((s,x,i)=>s+x*G[i],0)/n,3);return{
 q:`<p>[[Points ${X.join(", ")} belong to component 1 with shares ${G.join(", ")}. New mean of component 1, three decimals? ~~ Points ${X.join(", ")} ke component 1 mein hisse ${G.join(", ")}. Component 1 ka naya mean, teen decimal?]]</p>`,a,tol:.0011,
 w:[[+r(X.reduce((s,x,i)=>s+x*G[i],0)/X.length,3),"[[Divide by the sum of the shares, not by the number of points. ~~ Hisson ke jod se bhaag do, points ki ginti se nahi.]]"]],h:"Weighted average.",s:`<p>${r(X.reduce((s,x,i)=>s+x*G[i],0),3)} / ${r(n,3)} = ${a}.</p>`}});
num("Chebyshev","limits",[[50,4,10],[10,1,4],[100,25,20]],(m,v,d)=>{const a=+r(v/(d*d),4);return{
 q:`<p>[[X has mean ${m} and variance ${v}. Chebyshev bound for P(|X − ${m}| ≥ ${d}), four decimals? ~~ X ka mean ${m}, variance ${v}. P(|X − ${m}| ≥ ${d}) ka Chebyshev bound, chaar decimal?]]</p>`,a,tol:.00011,
 w:[[+r(m/d,4),"[[That is the start of Markov. Use the variance. ~~ Ye Markov jaisa hai. Variance lagao.]]"],[+r(v/d,4),"[[Square the distance. ~~ Distance ka square karo.]]"]],h:"σ² / a².",s:`<p>${v} / ${d*d} = ${a}.</p>`}});
};
