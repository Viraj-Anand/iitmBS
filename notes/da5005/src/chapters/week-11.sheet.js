const mem={
 attention:'[[Rollout multiplies layers; attention is only a hint. ~~ Rollout layers guna karta; attention sirf ishaara.]]',
 ig:'[[(input minus baseline) times average gradient. ~~ (input minus baseline) guna average gradient.]]',
 shapley:'[[Average marginal contribution over all orders. ~~ Saare kram par average extra yogdaan.]]'};
module.exports={mem,sheet:[['Explain',[
 ['Rollout','[[layers ~~ layers]]','R=\\hat A_2\\hat A_1','attention','attention'],
 ['IG','[[gradients ~~ gradients]]','(x-x\')\\int\\nabla F','ig','ig'],
 ['Shapley','[[fair share ~~ barabar hissa]]','2^n\\ \\text{subsets}','shapley','shapley']]]],
mistakes:['[[Reading one attention layer as the explanation. ~~ Ek attention layer ko explanation maanna.]]','[[Forgetting the baseline in integrated gradients. ~~ Integrated gradients mein baseline bhoolna.]]','[[Using one order only for Shapley. ~~ Shapley mein sirf ek kram.]]']};
