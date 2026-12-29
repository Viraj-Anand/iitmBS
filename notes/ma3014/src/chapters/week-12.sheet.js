const mem={
 sgd:'[[SGD: one point or mini-batch per step, noisy but cheap. ~~ SGD: har step ek point ya mini-batch, shor wala par sasta.]]',
 anneal:'[[Annealing: cool temperature, fewer worse moves accepted over time. ~~ Annealing: temperature thanda, waqt ke saath kam bure moves accept.]]'};
module.exports={mem,sheet:[['SGD and simulated annealing',[
 ['SGD step','[[one observation at a time ~~ ek observation ek baar mein]]','\\theta_{n+1}=\\theta_n-\\alpha\\nabla\\ell_i(\\theta_n)','sgd','sgd'],
 ['Cooling schedule','[[temperature decreases ~~ temperature ghatta]]','T_{k+1}=\\alpha T_k','anneal','anneal'],
 ['Annealing purpose','[[escape local optima ~~ local optima se nikalna]]','\\text{accept some worse moves}','anneal','anneal']]]],
mistakes:['[[Thinking SGD uses the full dataset at every step. ~~ SGD har step mein poora dataset istemaal karta, aisa sochna.]]','[[Cooling the temperature too fast and getting stuck like a greedy search. ~~ Temperature bahut tez thanda karna aur greedy search jaisa phans jaana.]]']};
