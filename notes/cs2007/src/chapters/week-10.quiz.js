module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("marg","[[‖w‖ = 4 for a hard margin SVM. The width of the margin strip is ~~ Hard margin SVM mein ‖w‖ = 4. Patti ki chaudai]]",[
 ["0.5",1,"Right, 2 divided by 4."],["4",0,"Width shrinks as w grows."],["0.25",0,"The width is 2 over the length, counting both sides."]],"2/‖w‖.","2/4.");
mc("dual","[[A training point lies well outside the margin. Its α is ~~ Training point margin se kaafi bahar hai. Uska α]]",[
 ["0",1,"Right, its constraint is slack."],["[[positive ~~ positive]]",0,"Only points on the margin can have positive α."],["[[negative ~~ negative]]",0,"α is never negative."]],"[[Complementary slackness. ~~ Complementary slackness.]]","[[Slack constraint, zero price. ~~ Dheela constraint, keemat zero.]]");
mc("slack","[[y = +1 and wᵀx = −0.5. The slack is ~~ y = +1, wᵀx = −0.5. Slack]]",[
 ["1.5",1,"Right, 1 minus (−0.5)."],["0.5",0,"Use 1 minus y wᵀx."],["0",0,"The point is on the wrong side."]],"max(0, 1 − y wᵀx).","1 + 0.5.");
group("[[Hard margin ~~ Hard margin]]");
num("Margin width","margin",[[3,4],[6,8],[5,12]],(a,b)=>({q:`<p>[[w = (${a}, ${b}). What is the width 2/‖w‖, three decimals? ~~ w = (${a}, ${b}). Chaudai 2/‖w‖ kya hai, teen decimal?]]</p>`,a:+r(2/Math.hypot(a,b),3),tol:.0011,
 w:[[+r(1/Math.hypot(a,b),3),"[[That is the distance from the boundary to one side. ~~ Ye seema se ek kinare tak ki doori hai.]]"],[+r(2/(a*a+b*b),3),"[[Use the length, not its square. ~~ Length lo, square nahi.]]"]],h:"‖w‖ first.",s:`<p>2/${Math.hypot(a,b)}.</p>`}));
num("Two point SVM","margin",[[2],[4],[5]],d=>({q:`<p>[[Two points: (${d}, 0) with label +1 and (−${d}, 0) with label −1. Find the first entry of the hard margin w. ~~ Do points: (${d}, 0) label +1 aur (−${d}, 0) label −1. Hard margin w ki pehli entry nikaalo.]]</p>`,a:+r(1/d,3),
 w:[[d,"[[The point must satisfy w times x = 1. ~~ Point par w guna x = 1 hona chahiye.]]"]],h:"y wᵀx = 1.",s:`<p>w = (1/${d}, 0).</p>`}));
group("[[Dual and soft margin ~~ Dual aur soft margin]]");
num("w from alpha","dual",[[.5,2,1],[1,3,1],[.25,4,2]],(al,x1,x2)=>({q:`<p>[[Support vectors (${x1}, 0) with label +1 and (${x2}, 1) with label −1, both with α = ${al}. What is the first entry of w? ~~ Support vectors (${x1}, 0) label +1 aur (${x2}, 1) label −1, dono α = ${al}. w ki pehli entry?]]</p>`,a:al*x1-al*x2,
 w:[[al*x1+al*x2,"[[Include the labels. ~~ Labels bhi lagao.]]"]],h:"w = Σ αᵢ yᵢ xᵢ.",s:`<p>${al*x1-al*x2}.</p>`}));
num("Total hinge loss","soft",[[2,.5,-1],[.2,1,3],[-2,.8,1.5]],(a,b,c)=>{const x=+r([a,b,c].reduce((t,z)=>t+Math.max(0,1-z),0),3);return{
 q:`<p>[[Three points have y wᵀx equal to ${a}, ${b}, ${c}. What is the total slack? ~~ Teen points ke y wᵀx: ${a}, ${b}, ${c}. Kul slack kya hai?]]</p>`,a:x,
 w:[[+r([a,b,c].reduce((t,z)=>t+(1-z),0),3),"[[Negative values become 0. ~~ Negative values 0 ho jaati hain.]]"]],h:"Σ max(0, 1 − z).",s:`<p>${x}.</p>`}});
multiq("SVM facts","soft","[[Which are true? ~~ Kya sahi?]]",[
 ["[[Larger C penalises violations more ~~ Bada C violations par zyada sakht]]",1],["[[The dual needs only dot products ~~ Dual ko sirf dot products]]",1],["[[Every training point is a support vector ~~ Har point support vector]]",0],["[[Slack is 0 for points outside the margin on the right side ~~ Margin ke bahar sahi points ka slack 0]]",1]],"[[Only points on or inside the margin matter. ~~ Margin par ya andar wale hi maayne rakhte hain.]]","[[Most points have α = 0. ~~ Zyada tar points ka α = 0.]]");
};
