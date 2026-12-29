const mem={
 mdp:'[[State: text so far. Action: next token. ~~ State: ab tak ka text. Action: agla token.]]',
 returns:'[[Work backwards; A = Q - V. ~~ Peeche se nikaalo; A = Q - V.]]',
 pg:'[[Push up positive advantage; a state baseline adds no bias. ~~ Positive advantage badhao; state baseline bias nahi deta.]]',
 ppo:'[[Ratio, clip, take the minimum. ~~ Ratio, clip, minimum.]]'};
module.exports={mem,sheet:[['RL',[
 ['MDP','[[LM as policy ~~ LM as policy]]','\\pi_\\theta(a_t|s_t)','mdp','mdp'],
 ['Return','[[discounted ~~ discounted]]','G_t=r_t+\\gamma G_{t+1}','returns','returns'],
 ['Gradient','[[policy ~~ policy]]','\\mathbb E[\\nabla\\ln\\pi\\,A]','pg','pg'],
 ['TRPO','[[constraint ~~ shart]]','KL\\le\\delta','[[Stay close to the old policy. ~~ Purani policy ke paas.]]','trpo'],
 ['PPO','[[clipping ~~ clipping]]','\\min(rA,\\ \\text{clip}(r)A)','ppo','ppo']]]],
mistakes:['[[Discounting the first reward. ~~ Pehle reward par discount.]]','[[Taking the clipped value instead of the minimum. ~~ Minimum ke bajaye clipped value.]]','[[Computing the ratio as old over new. ~~ Ratio old bataa new.]]']};
