const mem={
 uniform:'[[All errors within epsilon, ERM within 2 epsilon. ~~ Sab error epsilon andar, ERM 2 epsilon andar.]]',
 complexity:'[[Log of the class size over epsilon squared. ~~ Class size ka log bataa epsilon ka square.]]'};
module.exports={mem,sheet:[['Generalisation',[
 ['One classifier','[[Hoeffding ~~ Hoeffding]]','2e^{-2n\\epsilon^2}','[[Fixed before seeing data. ~~ Data se pehle tay.]]','risk'],
 ['Whole class','[[union bound ~~ union bound]]','2|H|e^{-2n\\epsilon^2}','[[Add the failures. ~~ Fail chance jodo.]]','union'],
 ['ERM','[[guarantee ~~ guarantee]]','R(\\hat h)\\le R(h_H)+2\\epsilon','uniform','uniform'],
 ['Samples','[[finite class ~~ finite class]]','\\ln(2|H|/\\delta)/2\\epsilon^2','complexity','complexity']]]],
mistakes:['[[Using the one classifier bound for the chosen classifier. ~~ Chune hue par ek classifier wala bound.]]','[[Putting the class size outside the log. ~~ Class size log ke bahar.]]','[[Applying finite class bounds to infinite classes. ~~ Infinite class par finite bound.]]']};
