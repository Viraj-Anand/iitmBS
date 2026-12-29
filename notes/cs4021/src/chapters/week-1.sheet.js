module.exports={mem:{greedy:'[[Earliest finish; prove by exchange. ~~ Earliest finish; exchange se saabit.]]',stable:'[[No blocking pair; proposers do best. ~~ Blocking pair nahi; proposer fayde mein.]]'},
sheet:[['[[Greedy ~~ Greedy]]',[
['Interval scheduling','[[most jobs ~~ zyada jobs]]','=earliest finish first','greedy','greedy'],
['Tape storage','[[average time ~~ average time]]','=sort by length / frequency','greedy','greedy'],
['Blocking pair','[[instability ~~ instability]]','=both prefer each other','stable','stable'],
['Gale Shapley','[[time ~~ time]]','O(n^2)','stable','stable']]]],
mistakes:['[[Sorting intervals by start time or length ~~ Intervals ko start ya length se sort karna]]']};
