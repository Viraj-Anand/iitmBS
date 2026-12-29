const mem={
 ar:'[[Acceptance probability is 1/M; smaller valid M is more efficient. ~~ Acceptance probability 1/M; chhota valid M zyaada efficient.]]',
 boxmuller:'[[Box-Muller: exact, no rejection, two Gaussians from two uniforms. ~~ Box-Muller: exact, koi rejection nahi, do uniforms se do Gaussians.]]'};
module.exports={mem,sheet:[['Accept-reject and Box-Muller',[
 ['Accept-reject rule','[[accept if ~~ accept agar]]','U\\le f(X)/(Mg(X))','ar','ar'],
 ['Acceptance rate','[[1/M ~~ 1/M]]','P(\\text{accept})=1/M','ar','ar'],
 ['Box-Muller','[[polar transform ~~ polar transform]]','Z=\\sqrt{-2\\ln U_1}\\cos(2\\pi U_2)','boxmuller','boxmuller']]]],
mistakes:['[[Using an M that is not a valid upper bound everywhere. ~~ M jo har jagah valid upper bound na ho, istemaal karna.]]','[[Thinking Box-Muller needs a rejection step like accept-reject. ~~ Box-Muller ko accept-reject jaisa rejection step chahiye, aisa sochna.]]']};
