const mem={
 rlhf:'[[Reward minus beta times the log ratio. ~~ Reward minus beta guna log ratio.]]',
 reward:'[[Sigmoid of the score difference. ~~ Score farak ka sigmoid.]]',
 dpo:'[[Implicit reward is beta log of policy over reference. ~~ Implicit reward = beta log(policy bataa reference).]]',
 ssm:'[[Hold: exp(A delta). Euler: 1 + A delta. ~~ Hold: exp(A delta). Euler: 1 + A delta.]]'};
module.exports={mem,sheet:[['Alignment',[
 ['KL-penalised reward','[[RLHF ~~ RLHF]]','r-\\beta\\ln\\tfrac{\\pi_\\theta}{\\pi_{ref}}','rlhf','rlhf'],
 ['Bradley-Terry','[[reward model ~~ reward model]]','-\\ln\\sigma(r_w-r_l)','reward','reward'],
 ['DPO','[[direct ~~ direct]]','-\\ln\\sigma(\\hat r_w-\\hat r_l)','dpo','dpo'],
 ['SSM','[[long sequences ~~ lambe sequences]]','\\bar A=e^{A\\Delta}','ssm','ssm']]]],
mistakes:['[[Using the probability instead of its negative log. ~~ Negative log ke bajaye probability.]]','[[Adding the KL penalty. ~~ KL penalty jodna.]]','[[Using Euler when the question says zero order hold. ~~ Zero order hold mein Euler.]]']};
