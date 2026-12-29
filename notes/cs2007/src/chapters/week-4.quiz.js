module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("beta","[[A Beta(1,1) prior and data of 3 heads, 0 tails. The posterior mean is ~~ Beta(1,1) prior aur 3 heads, 0 tails. Posterior mean hai]]",[
 ["0.8",1,"Right, 4 divided by 5."],["1",0,"That is the maximum likelihood estimate."],["0.5",0,"That is the prior mean."]],"[[(α + heads) over (α + β + n). ~~ (α + heads) bata (α + β + n).]]","$(1+3)/(2+3)=0.8$.");
mc("gmm","[[How many free parameters has a one dimensional GMM with 3 components? ~~ Ek dimension ke 3 component GMM ke free parameters kitne?]]",[
 ["8",1,"Right, 3 means, 3 variances and 2 weights."],["9",0,"The third weight is fixed by the other two."],["6",0,"The weights are parameters too."]],"[[Weights add to 1. ~~ Weights ka jod 1.]]","3+3+2 = 8.");
mc("em","[[In the E step we hold fixed ~~ E step mein fix rakhte hain]]",[
 ["[[the means, variances and weights ~~ means, variances aur weights]]",1,"Right."],["[[the responsibilities ~~ responsibilities]]",0,"Those are what we compute."],["[[nothing ~~ kuch nahi]]",0,"EM alternates between two sets."]],"[[Alternate. ~~ Baari baari.]]","[[Parameters fixed, shares computed. ~~ Parameters fix, hisse nikaalo.]]");
group("[[Likelihood ~~ Likelihood]]");
num("Bernoulli log likelihood","mle",[[3,1],[4,6],[7,3]],(h,t)=>{const p=h/(h+t),x=+r(h*Math.log(p)+t*Math.log(1-p),3);return{
 q:`<p>[[Data has ${h} ones and ${t} zeros. What is the natural log likelihood at the maximum likelihood estimate? ~~ Data mein ${h} ek aur ${t} zero hain. MLE par natural log likelihood kya hai?]]</p>`,a:x,
 w:[[+r((h+t)*Math.log(.5),3),"[[That is at p = 0.5, not at the estimate. ~~ Ye p = 0.5 par hai, estimate par nahi.]]"]],h:"p = fraction of ones.",s:`<p>p = ${r(p)}, value ${x}.</p>`}});
num("Gaussian variance","mle",[[1,3,5],[2,2,8],[0,4,5]],(a,b,c)=>{const m=(a+b+c)/3,x=+r(((a-m)**2+(b-m)**2+(c-m)**2)/3,3);return{
 q:`<p>[[Observations ${a}, ${b}, ${c} from a Gaussian. Find the maximum likelihood estimate of the variance. ~~ Gaussian se observations ${a}, ${b}, ${c}. Variance ka MLE nikaalo.]]</p>`,a:x,
 w:[[+r(x*1.5,3),"[[The maximum likelihood estimate divides by n. ~~ MLE n se bhaag deta hai.]]"]],h:"[[Mean first. ~~ Pehle mean.]]",s:`<p>${x}.</p>`}});
group("[[Bayesian and EM ~~ Bayesian aur EM]]");
num("Posterior mean","bayes",[[2,3,6,4],[5,5,8,2],[1,4,9,6]],(a,b,h,t)=>{const x=+r((a+h)/(a+b+h+t),3);return{
 q:`<p>[[Prior Beta(${a}, ${b}), then ${h} heads and ${t} tails. Posterior mean, three decimals? ~~ Prior Beta(${a}, ${b}), phir ${h} heads aur ${t} tails. Posterior mean, teen decimal?]]</p>`,a:x,tol:.0011,
 w:[[+r(h/(h+t),3),"[[That ignores the prior. ~~ Isme prior nahi hai.]]"]],h:"(α+h)/(α+β+n).",s:`<p>${a+h}/${a+b+h+t} = ${x}.</p>`}});
num("Responsibility","em",[[.5,.2,.6],[.3,.4,.1],[.8,.1,.3]],(p,f1,f2)=>{const x=+r(p*f1/(p*f1+(1-p)*f2),3);return{
 q:`<p>[[π1 = ${p}. The densities of x under the two components are ${f1} and ${f2}. Find the responsibility of component 1, three decimals. ~~ π1 = ${p}. Do components mein x ki density ${f1} aur ${f2}. Component 1 ki responsibility nikaalo, teen decimal.]]</p>`,a:x,tol:.0011,
 w:[[+r(f1/(f1+f2),3),"[[Include the mixing weights. ~~ Mixing weights bhi lagao.]]"]],h:"Bayes rule.",s:`<p>${x}.</p>`}});
num("Mean in the M step","em",[[1,.5,0,2,4,9],[.9,.9,.2,1,3,5],[.2,.4,.4,5,10,15]],(a,b,c,x1,x2,x3)=>{const x=+r((a*x1+b*x2+c*x3)/(a+b+c),3);return{
 q:`<p>[[Points ${x1}, ${x2}, ${x3} with responsibilities ${a}, ${b}, ${c} for one component. Its new mean? ~~ Points ${x1}, ${x2}, ${x3} ki ek component ke liye responsibilities ${a}, ${b}, ${c}. Naya mean?]]</p>`,a:x,
 w:[[+r((a*x1+b*x2+c*x3)/3,3),"[[Divide by the total responsibility. ~~ Kul responsibility se bhaag do.]]"]],h:"Weighted mean.",s:`<p>${x}.</p>`}});
multiq("EM facts","em","[[Which are true about EM? ~~ EM ke baare mein kya sahi hai?]]",[
 ["[[The likelihood never decreases ~~ Likelihood kabhi nahi ghatti]]",1],["[[It may reach only a local maximum ~~ Sirf local maximum tak pahunch sakta hai]]",1],["[[Responsibilities of a point add to 1 ~~ Ek point ki responsibilities ka jod 1]]",1],["[[It needs the true component labels ~~ Ise asli component labels chahiye]]",0]],"[[The labels are hidden. ~~ Labels chhupe hain.]]","[[EM works without them. ~~ EM unke bina chalta hai.]]");
};
