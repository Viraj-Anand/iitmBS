const H=p=>p>0&&p<1?-(p*Math.log2(p)+(1-p)*Math.log2(1-p)):0,r2=v=>Math.round(v*100)/100;
module.exports=({group,num,mcq,multiq,mc,tbl})=>{
mc('metrics','[[A test for a disease must miss as few sick people as possible. Which number matters most? ~~ Bimari ka test kam se kam bimar logon ko chhode. Kaunsa number sabse zaroori hai?]]',[
 ['recall',1,'Right. Recall is the share of sick people who are found.'],['precision',0,'Precision is about how many alarms are real.'],['[[accuracy ~~ accuracy]]',0,'With few sick people, accuracy can be high while most are missed.'],['[[training loss ~~ training loss]]',0,'That says nothing about missed patients.']],
 '[[Missed cases are false negatives. ~~ Chhoote hue cases false negative hain.]]','[[Recall = TP / (TP + FN). ~~ Recall = TP / (TP + FN).]]');
mc('logloss','[[The true label is 1. Which predicted probability of class 1 gives the largest log loss? ~~ True label 1 hai. Class 1 ki kaunsi predicted probability sabse bada log loss degi?]]',[
 ['0.05',1,'Right. Confident and wrong costs the most.'],['0.5',0,'That costs about 0.69.'],['0.9',0,'A good prediction costs little.'],['1',0,'That costs zero.']],
 '[[Minus ln of the probability of the truth. ~~ Sach ki probability ka minus ln.]]','[[The smaller the probability of the true class, the larger the loss. ~~ Sahi class ki probability jitni chhoti, loss utna bada.]]');
mc('encode','[[A column has 5 categories. How many columns does OneHotEncoder with drop=None make from it? ~~ Ek column mein 5 categories hain. drop=None wala OneHotEncoder kitne columns banayega?]]',[
 ['5',1,'Right.'],['4',0,'That is with drop="first".'],['1',0,'That is ordinal encoding.'],['25',0,'One column per category, not per pair.']],
 '[[One per category. ~~ Har category ka ek.]]','[[One-hot makes an indicator column for each category. ~~ One-hot har category ka indicator column banata hai.]]');
mc('gain','[[A node has 10 of class A and 10 of class B. A split puts all A on the left and all B on the right. What is the information gain? ~~ Node mein 10 class A aur 10 class B. Split saare A left, saare B right bhejta hai. Information gain kitna?]]',[
 ['1',1,'Right. Parent entropy 1, both children 0.'],['0',0,'That would be a useless split.'],['0.5',0,'The children are pure, so nothing remains.'],['20',0,'Entropy of two classes is at most 1.']],
 '[[Entropy of pure children is 0. ~~ Saaf children ki entropy 0.]]','[[1 - 0 = 1. ~~ 1 - 0 = 1.]]');
mc('overfit','[[Validation loss rises from epoch 30 while training loss keeps falling. What is the sensible step? ~~ Epoch 30 se validation loss badh raha hai aur training loss gir raha hai. Sahi kadam?]]',[
 ['[[stop early, near epoch 30 ~~ epoch 30 ke aas-paas rok do]]',1,'Right. This is early stopping.'],['[[train for many more epochs ~~ aur bahut epochs chalao]]',0,'The gap would grow.'],['[[make the model bigger ~~ model bada karo]]',0,'More capacity overfits more.'],['[[copy every training row twice ~~ har training row do baar rakho]]',0,'No new information arrives.']],
 '[[The turning point matters. ~~ Modne wala point dekho.]]','[[After the turn the model is learning noise. ~~ Modne ke baad model noise seekhta hai.]]');
mc('grid','[[A grid has 3 values of C and 2 of penalty, with cv=5. How many model fits happen during the search, before the final refit? ~~ Grid mein C ki 3 aur penalty ki 2 values, cv=5. Final refit se pehle kitne fits?]]',[
 ['30',1,'Right, 3 x 2 x 5.'],['6',0,'That is the number of combinations without folds.'],['10',0,'Multiply all three numbers.'],['25',0,'Count the combinations first.']],
 '[[Combinations times folds. ~~ Combinations guna folds.]]','[[6 combinations, 5 folds each. ~~ 6 combinations, har ek ke 5 folds.]]');
group('[[Metrics ~~ Metrics]]');
const sets=[[30,8,2,10,35,5,5,5,40],[45,3,2,6,30,4,5,7,38],[20,5,5,4,25,6,6,10,19]];
const mat=m=>tbl(['actual / predicted','A','B','C'],[['A',m[0],m[1],m[2]],['B',m[3],m[4],m[5]],['C',m[6],m[7],m[8]]]);
num('Precision','metrics',sets,(...m)=>{const p=r2(m[4]/(m[1]+m[4]+m[7])),rc=r2(m[4]/(m[3]+m[4]+m[5]));return{
 q:mat(m)+'<p>[[What is the precision of class B? Two decimals. ~~ Class B ki precision kitni hai? Do decimal.]]</p>',a:p,w:[[rc,'[[That is the recall: it uses the row. Precision uses the column. ~~ Ye recall hai: row se. Precision column se.]]']],
 h:'[[Diagonal cell over the column total. ~~ Diagonal cell bataa column total.]]',s:`<p>${m[4]} / (${m[1]} + ${m[4]} + ${m[7]}) = ${p}.</p>`}});
num('Recall','metrics',sets,(...m)=>{const p=r2(m[8]/(m[2]+m[5]+m[8])),rc=r2(m[8]/(m[6]+m[7]+m[8]));return{
 q:mat(m)+'<p>[[What is the recall of class C? Two decimals. ~~ Class C ka recall kitna hai? Do decimal.]]</p>',a:rc,w:[[p,'[[That is the precision. Recall uses the row of actual C. ~~ Ye precision hai. Recall actual C ki row se.]]']],
 h:'[[Diagonal cell over the row total. ~~ Diagonal cell bataa row total.]]',s:`<p>${m[8]} / (${m[6]} + ${m[7]} + ${m[8]}) = ${rc}.</p>`}});
group('[[Loss, trees and tuning ~~ Loss, trees aur tuning]]');
num('Log loss','loss',[[.9,.2],[.8,.4],[.6,.1]],(a,b)=>{const v=r2(-(Math.log(a)+Math.log(1-b))/2);return{
 q:`<p>[[Two rows have true labels 1 and 0. The predicted probabilities of class 1 are ${a} and ${b}. What is the average log loss? Natural log, two decimals. ~~ Do rows ke true labels 1 aur 0 hain. Class 1 ki probabilities ${a} aur ${b}. Average log loss? Natural log, do decimal.]]</p>`,a:v,
 w:[[r2(-(Math.log(a)+Math.log(b))/2),'[[For the row with label 0 use 1 minus p. ~~ Label 0 wali row mein 1 minus p lo.]]']],
 h:'[[Probability given to the true class in each row. ~~ Har row mein sahi class ki probability.]]',s:`<p>-(ln ${a} + ln ${r2(1-b)}) / 2 = ${v}.</p>`}});
num('Information gain','trees',[[50,50,40,10],[40,40,30,0],[60,40,50,10]],(A,B,al,bl)=>{const n=A+B,nl=al+bl,nr=n-nl,v=r2(H(A/n)-nl/n*H(al/nl)-nr/n*H((A-al)/nr));return{
 q:`<p>[[A node has ${A} samples of A and ${B} of B. After a split the left child has ${al} of A and ${bl} of B, and the right child has the rest. What is the information gain with log base 2? Two decimals. ~~ Node mein ${A} A aur ${B} B. Split ke baad left mein ${al} A aur ${bl} B, baaki right mein. Log base 2 se information gain? Do decimal.]]</p>`,a:v,tol:.011,
 w:[[r2(H(A/n)),'[[Subtract the weighted entropy of the children. ~~ Children ki weighted entropy ghatao.]]']],
 h:'[[Parent entropy minus the size weighted child entropies. ~~ Parent entropy minus size se weighted child entropy.]]',s:`<p>H = ${r2(H(A/n))}, left ${r2(H(al/nl))} (${nl}), right ${r2(H((A-al)/nr))} (${nr}). Gain ${v}.</p>`}});
multiq('Regularisation','overfit','[[Which statements are true? ~~ Kya sahi hai?]]',[
 ['[[Regularisation helps a model that overfits ~~ Overfit karne wale model mein regularisation madad karta hai]]',1],['[[L1 can set some weights exactly to zero ~~ L1 kuch weights ko bilkul zero kar sakta hai]]',1],['[[Ridge is the usual choice for removing features ~~ Features hataane ke liye aam taur par Ridge]]',0],['[[Regularisation makes a model react more to noise ~~ Regularisation model ko noise ke prati zyada sensitive banata hai]]',0]],
 '[[Ridge shrinks, Lasso selects. ~~ Ridge chhota karta hai, Lasso chunta hai.]]','[[A penalty on large weights restrains the model. ~~ Bade weights par penalty model ko kaabu mein rakhti hai.]]');
multiq('Grid search','tuning','[[Which are true about GridSearchCV? ~~ GridSearchCV ke baare mein kya sahi hai?]]',[
 ['[[Another scoring metric can give another winner ~~ Doosre scoring metric se doosra winner aa sakta hai]]',1],['[[It tries only the values listed in the grid ~~ Sirf grid mein likhi values try karta hai]]',1],['[[Its winner is the best possible model for the data ~~ Uska winner data ke liye sabse accha possible model hai]]',0]],
 '[[What does it actually try? ~~ Wo asal mein kya try karta hai?]]','[[The search is limited to the grid and judged by the chosen score. ~~ Search grid tak seemit hai aur chune hue score se judge hoti hai.]]');
};
