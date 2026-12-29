const mem={
 lp:'[[Check the corners. ~~ Corners check karo.]]',
 flow:'[[Augment until no path; the max flow equals the min cut. ~~ Path khatam hone tak badhao; max flow = min cut.]]',
 red:'[[Hardness travels from the known problem to the new one. ~~ Mushkil jaani problem se nayi tak jaati hai.]]',
 np:'[[P solves fast, NP checks fast. ~~ P tez hal karta hai, NP tez check.]]'};
module.exports={mem,sheet:[['Methods',[
 ['Linear programming','[[linear limits ~~ linear limits]]','=optimum at a corner','lp','lp'],
 ['Ford-Fulkerson','[[pipes and capacities ~~ pipes aur capacity]]','=augment in residual graph','flow','flows'],
 ['Max flow min cut','[[bottleneck ~~ bottleneck]]','=max flow = min cut','flow','flows']]],
 ['Hardness',[
 ['Reduction','[[translate A to B ~~ A ko B mein badlo]]','=A to B: B at least as hard','red','reductions'],
 ['Independent set and cover','complement','=U independent iff V − U covers','red','reductions'],
 ['NP-complete','[[in NP and hardest ~~ NP mein aur sabse mushkil]]','=SAT, 3-SAT, vertex cover','np','np']]]],
mistakes:['[[Reading NP as not polynomial. ~~ NP ko non polynomial samajhna.]]','[[Reducing in the wrong direction to prove hardness. ~~ Hardness ke liye ulti disha mein reduce karna.]]','[[Forgetting reverse edges in the residual graph. ~~ Residual graph mein ulte edges bhoolna.]]']};
