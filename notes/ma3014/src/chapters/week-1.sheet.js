const mem={
 congruential:'[[X_{n+1} = (aX_n + c) mod m, deterministic but random-looking. ~~ X_{n+1} = (aX_n + c) mod m, deterministic par random jaisa.]]',
 discrete:'[[Inverse transform: first outcome past U in cumulative probability. ~~ Inverse transform: U se aage pehla outcome cumulative probability mein.]]'};
module.exports={mem,sheet:[['Random numbers and discrete sampling',[
 ['LCG','[[pseudorandom ~~ pseudorandom]]','X_{n+1}=(aX_n+c)\\bmod m','congruential','congruential'],
 ['Inverse transform (discrete)','[[cumulative probability ~~ cumulative probability]]','U<F(x)','discrete','discrete'],
 ['Accept-reject (discrete)','[[bound M ~~ bound M]]','M\\ge\\sup f/g','discrete','discrete']]]],
mistakes:['[[Forgetting the mod m step in a congruential generator. ~~ Congruential generator mein mod m lena bhool jaana.]]','[[Using too loose a bound M in accept-reject, wasting draws. ~~ Accept-reject mein bahut dheela M istemaal karna, draws waste karna.]]']};
