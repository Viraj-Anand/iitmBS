const mem={
 random:'[[Random effect: group levels are a sample from a population. ~~ Random effect: group levels ek population ka sample.]]',
 mixed:'[[Mixed model: fixed coefficients plus random variance components. ~~ Mixed model: fixed coefficients plus random variance components.]]'};
module.exports={mem,sheet:[['Random and mixed effects',[
 ['Random effect model','[[a_i random ~~ a_i random]]','y_{ij}=\\mu+a_i+\\epsilon_{ij},\\ a_i\\sim N(0,\\sigma_a^2)','random','random'],
 ['ICC','[[share of between-group variance ~~ between-group variance ka hissa]]','\\sigma_a^2/(\\sigma_a^2+\\sigma^2)','random','random'],
 ['Mixed model','[[fixed + random ~~ fixed + random]]','y=\\mu+\\beta x+a_i+\\epsilon','mixed','mixed']]]],
mistakes:['[[Treating a few randomly sampled groups as fixed effects. ~~ Thode random-chune groups ko fixed effect maanna.]]','[[Mixing up which part of a mixed model is fixed and which is random. ~~ Mixed model mein kaunsa fixed, kaunsa random, ghalat-fehmi.]]']};
