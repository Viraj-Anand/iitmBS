module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("loss","[[z = 0.4. The hinge loss is ~~ z = 0.4. Hinge loss]]",[
 ["0.6",1,"Right, 1 minus 0.4."],["0",0,"Hinge is zero only when z is at least 1."],["0.4",0,"Subtract from 1."]],"max(0, 1 − z).","1 − 0.4.");
mc("net","[[ReLU of −2.7 is ~~ −2.7 ka ReLU]]",[
 ["0",1,"Right, negatives become 0."],["2.7",0,"That is the absolute value."],["−2.7",0,"That is the identity."]],"max(0, a).","max(0, −2.7).");
group("[[Losses ~~ Losses]]");
num("Hinge loss on a point","loss",[[2,1,.3,1],[1,1,1,-1],[-1,2,.5,1]],(w1,w2,x,y)=>{const z=y*(w1*x+w2*1),a=+r(Math.max(0,1-z),3);return{
 q:`<p>[[w = (${w1}, ${w2}), x = (${x}, 1), y = ${y}. What is the hinge loss? ~~ w = (${w1}, ${w2}), x = (${x}, 1), y = ${y}. Hinge loss kya hai?]]</p>`,a,
 w:[[+r(Math.max(0,-z),3),"[[That is the perceptron loss. ~~ Ye perceptron loss hai.]]"]],h:"z = y wᵀx.",s:`<p>z = ${r(z,3)}, loss ${a}.</p>`}});
num("Exponential loss","loss",[[1],[-1],[.5]],z=>({q:`<p>[[Exponential loss at z = ${z}, three decimals? ~~ z = ${z} par exponential loss, teen decimal?]]</p>`,a:+r(Math.exp(-z),3),tol:.0011,
 w:[[+r(Math.exp(z),3),"[[The exponent has a minus sign. ~~ Exponent mein minus hai.]]"]],h:"e^(−z).",s:`<p>${r(Math.exp(-z),3)}.</p>`}));
mcq("Which loss","loss","[[Which loss penalises a point that is very confidently correct? ~~ Kaunsa loss bahut pakke sahi point ko bhi saza deta hai?]]",[
 ["[[squared ~~ squared]]",1,"Right, (1 − z)² grows for large z."],["hinge",0,"It is 0 beyond z = 1."],["[[perceptron ~~ perceptron]]",0,"It is 0 for positive z."]],"[[Try z = 5. ~~ z = 5 try karo.]]","(1 − 5)² = 16.");
group("[[Networks ~~ Networks]]");
num("Forward pass","neural",[[1,2,1,1,2],[3,1,2,-3,4],[2,2,-1,3,4]],(x1,x2,w1,w2,v)=>{const h=Math.max(0,w1*x1+w2*x2);return{
 q:`<p>[[Input (${x1}, ${x2}), one ReLU hidden unit with weights (${w1}, ${w2}) and no bias, output weight ${v}. What is the output? ~~ Input (${x1}, ${x2}), ek ReLU hidden unit, weights (${w1}, ${w2}), bias nahi, output weight ${v}. Output?]]</p>`,a:v*h,
 w:[[v*(w1*x1+w2*x2),"[[Apply ReLU before the output weight. ~~ Output weight se pehle ReLU lagao.]]"]],h:"ReLU then multiply.",s:`<p>h = ${h}, output ${v*h}.</p>`}});
num("Parameter count","neural",[[4,3,2],[10,5,1],[2,8,3]],(a,b,c)=>({q:`<p>[[Layers of ${a}, ${b} and ${c} units with biases. Number of parameters? ~~ ${a}, ${b}, ${c} units wali layers, bias ke saath. Parameters kitne?]]</p>`,a:a*b+b+b*c+c,
 w:[[a*b+b*c,"[[Count the biases too. ~~ Biases bhi gino.]]"]],h:"Weights plus biases per layer.",s:`<p>${a*b+b+b*c+c}.</p>`}));
multiq("Networks","neural","[[Which are true? ~~ Kya sahi?]]",[
 ["[[Without activations, stacked layers are still linear ~~ Activation bina stacked layers linear hi]]",1],["[[Backpropagation is the chain rule ~~ Backpropagation chain rule hai]]",1],["[[ReLU can give negative outputs ~~ ReLU negative output de sakta hai]]",0],["[[Sigmoid outputs lie between 0 and 1 ~~ Sigmoid output 0 aur 1 ke beech]]",1]],"[[Check ReLU on a negative number. ~~ Negative number par ReLU.]]","[[ReLU is never negative. ~~ ReLU kabhi negative nahi.]]");
};
