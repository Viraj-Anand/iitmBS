module.exports=({group,num,mcq,multiq,mc,nm,r})=>{
mc("type","[[A shop wants to group its customers by buying habits. It has no group names in advance. Is this supervised? ~~ Ek dukaan customers ko kharidari ki aadat se group karna chahti hai. Group ke naam pehle se nahi hain. Kya ye supervised hai?]]",[
 ["[[No, it is unsupervised ~~ Nahi, ye unsupervised hai]]",1,"Right. There is no label to learn from."],
 ["[[Yes, it is classification ~~ Haan, ye classification hai]]",0,"Classification needs labelled examples of each class."],
 ["[[Yes, it is regression ~~ Haan, ye regression hai]]",0,"Regression predicts a known numeric target."]],
 "[[Is there an answer column? ~~ Kya koi answer column hai?]]","[[No labels means unsupervised learning. ~~ Label nahi to unsupervised learning.]]");
nm("mse",[[2,0],[1,2],[3,-1]],(w,b)=>{const P=[[1,3],[2,5],[3,6]],e=P.map(([x,y])=>w*x+b-y),a=r(e.reduce((t,v)=>t+v*v,0)/3,3);return{
 q:`<p>[[For the points (1,3), (2,5), (3,6) and the model f(x) = ${w}x + (${b}), what is the mean squared error? ~~ Points (1,3), (2,5), (3,6) aur model f(x) = ${w}x + (${b}) ke liye mean squared error kya hai?]]</p>`,a:+a,
 w:[[+r(e.reduce((t,v)=>t+v*v,0),3),"[[That is the sum. Divide by the number of points. ~~ Ye jod hai. Points ki sankhya se bhaag do.]]"]],
 h:"[[Predict, subtract, square, average. ~~ Predict karo, ghatao, square karo, average lo.]]",s:`<p>Errors: ${e.join(", ")}. MSE = ${a}.</p>`}});
mc("mis","[[A classifier labels 8 of 40 points wrongly. What is its misclassification loss? ~~ Classifier 40 mein se 8 points galat label karta hai. Misclassification loss kya hai?]]",[
 ["0.2",1,"Right, 8 divided by 40."],["8",0,"The loss here is a fraction, not a count."],["0.8",0,"That is the accuracy."]],
 "[[Wrong points over all points. ~~ Galat points bata kul points.]]","$8/40=0.2$.");
mc("enc","[[The encoder keeps only the first coordinate and the decoder returns (u, 2u). Which point is rebuilt exactly? ~~ Encoder sirf pehla coordinate rakhta hai aur decoder (u, 2u) deta hai. Kaunsa point bilkul sahi banta hai?]]",[
 ["(4, 8)",1,"Right, the second coordinate is twice the first."],["(8, 4)",0,"The decoder would return (8, 16)."],["(4, 4)",0,"The decoder would return (4, 8)."]],
 "[[Encode, then decode. ~~ Pehle encode, phir decode.]]","[[Only points on the line x2 = 2 x1 survive unchanged. ~~ Sirf line x2 = 2 x1 wale points waise ke waise aate hain.]]");
group("[[Tasks ~~ Task]]");
mcq("Regression or classification","types","[[Predicting the number of minutes a delivery will take is ~~ Delivery mein kitne minute lagenge, ye predict karna hai]]",[
 ["regression",1,"Right, minutes are a quantity."],["classification",0,"There is no fixed set of classes."],["density estimation",0,"We predict a target, not a distribution."],["dimensionality reduction",0,"Nothing is being compressed."]],
 "[[What type is the target? ~~ Target kis tarah ka hai?]]","[[A numeric target makes it regression. ~~ Numeric target matlab regression.]]");
multiq("Supervised tasks","types","[[Which of these use labelled data? ~~ Inme se kis mein labelled data lagta hai?]]",[
 ["[[Spam filtering ~~ Spam filtering]]",1],["[[House price prediction ~~ Ghar ki keemat predict karna]]",1],["[[Compressing images with no target ~~ Bina target ke images compress karna]]",0],["[[Estimating the density of transaction amounts ~~ Transaction amounts ki density nikaalna]]",0]],
 "[[Labels are the answers to learn from. ~~ Label matlab seekhne ke jawab.]]","[[Spam and price prediction have targets; the other two do not. ~~ Spam aur price mein target hai; baaki do mein nahi.]]");
group("[[Losses ~~ Loss]]");
num("Mean squared error","regression",[[1,1],[2,-1],[0,4]],(w,b)=>{const P=[[0,1],[2,4],[4,9]],e=P.map(([x,y])=>w*x+b-y),s=e.reduce((t,v)=>t+v*v,0),a=+r(s/3,3);return{
 q:`<p>[[Data (0,1), (2,4), (4,9). Model f(x) = ${w}x + (${b}). Find the mean squared error. ~~ Data (0,1), (2,4), (4,9). Model f(x) = ${w}x + (${b}). Mean squared error nikaalo.]]</p>`,a,
 w:[[s,"[[You did not divide by 3. ~~ 3 se bhaag nahi diya.]]"],[+r(e.reduce((t,v)=>t+Math.abs(v),0)/3,3),"[[That is the mean absolute error. ~~ Ye mean absolute error hai.]]"]],
 h:"[[Square each error before adding. ~~ Jodne se pehle har error ka square karo.]]",s:`<p>Errors ${e.join(", ")}, squares add to ${s}, so MSE = ${a}.</p>`}});
num("Misclassification loss","classification",[[0],[2],[4]],t=>{const P=[[1,-1],[3,-1],[5,1],[6,1],[7,-1]],bad=P.filter(([x,y])=>(x-t>=0?1:-1)!==y).length,a=bad/5;return{
 q:`<p>[[f(x) = +1 when x is at least ${t}, else -1. Points (x, label): (1,-1), (3,-1), (5,+1), (6,+1), (7,-1). What is the misclassification loss? ~~ f(x) = +1 jab x kam se kam ${t} ho, warna -1. Points (x, label): (1,-1), (3,-1), (5,+1), (6,+1), (7,-1). Misclassification loss kya hai?]]</p>`,a,
 w:[[bad,"[[That is the count. Divide by 5. ~~ Ye ginti hai. 5 se bhaag do.]]"],[1-a,"[[That is the accuracy. ~~ Ye accuracy hai.]]"]],
 h:"[[Write the prediction under every label. ~~ Har label ke neeche prediction likho.]]",s:`<p>${bad}/5 = ${a}.</p>`}});
group("[[Without labels ~~ Bina label]]");
num("Reconstruction loss","encoder",[[4,2],[1,5],[6,6]],(x1,x2)=>{const u=(x1+x2)/2,a=+r((x1-u)**2+(x2-u)**2,3);return{
 q:`<p>[[Encoder f(x) = (x1 + x2)/2 and decoder g(u) = (u, u). What is the squared reconstruction error of the point (${x1}, ${x2})? ~~ Encoder f(x) = (x1 + x2)/2 aur decoder g(u) = (u, u). Point (${x1}, ${x2}) ka squared reconstruction error kya hai?]]</p>`,a,
 w:[[Math.abs(x1-x2),"[[Square each coordinate difference and add. ~~ Har coordinate ka antar square karke jodo.]]"],[u,"[[That is the code, not the error. ~~ Ye code hai, error nahi.]]"]],
 h:"[[Find u, rebuild (u,u), compare. ~~ u nikaalo, (u,u) banao, milao.]]",s:`<p>u = ${u}, error = ${a}.</p>`}});
mcq("Dimensionality reduction","encoder","[[In an encoder and decoder pair used to reduce dimension, the code has ~~ Dimension ghatane wale encoder decoder mein code mein]]",[
 ["[[fewer numbers than the input ~~ input se kam numbers]]",1,"Right, that is the whole point."],["[[more numbers than the input ~~ input se zyada numbers]]",0,"That would not reduce anything."],["[[only the labels ~~ sirf labels]]",0,"There are no labels here."]],
 "[[The word is reduction. ~~ Shabd hai reduction.]]","[[The new dimension is smaller than the old one. ~~ Nayi dimension purani se chhoti hoti hai.]]");
mcq("Density estimation","density","[[On the same data, model A has average negative log likelihood 2.1 and model B has 1.4. Which fits better? ~~ Usi data par model A ka average negative log likelihood 2.1 aur B ka 1.4 hai. Kaun behtar fit karta hai?]]",[
 ["B",1,"Right, smaller loss means the data is more probable under B."],["A",0,"Larger negative log likelihood means the data is less likely."],["[[Cannot be compared ~~ Compare nahi kar sakte]]",0,"On the same data they can be compared."]],
 "[[It is a loss. ~~ Ye loss hai.]]","[[Lower is better. ~~ Kam behtar hai.]]");
};
