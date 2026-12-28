module.exports=({group,num,mcq,multiq,mc})=>{

mc('first','[[In TSP branch and bound, a city already has exactly 2 edges forced INCLUDED by earlier decisions. What happens to every other edge touching that city? ~~ TSP branch and bound mein, ek city ke paas already exactly 2 edges forced INCLUDED hain earlier decisions se. Us city ko chhoone wali har doosri edge ka kya hota hai?]]',[
 ['[[They must all be forced EXCLUDED \u2014 the degree rule ~~ Woh sab forced EXCLUDED honi chahiye \u2014 degree rule]]',1,'[[Right \u2014 a tour visits each city exactly once, so once 2 edges are included, degree is already 2 and no more edges can touch that city. ~~ Sahi \u2014 ek tour har city ko exactly ek baar visit karta hai, isliye 2 edges include hone ke baad, degree already 2 hai aur koi aur edge us city ko nahi chhoo sakti.]]'],
 ['[[They stay undecided until the end ~~ Woh end tak undecided rehti hain]]',0,'[[The degree rule forces a decision immediately \u2014 leaving them undecided would miss a valid pruning opportunity. ~~ Degree rule turant ek decision force karta hai \u2014 unhe undecided chhodna ek valid pruning opportunity miss karna hoga.]]'],
 ['[[One more edge may still be included ~~ Ek aur edge abhi bhi include ho sakti hai]]',0,'[[A tour\'s degree at every city is always exactly 2 \u2014 a third included edge would make an invalid tour. ~~ Ek tour ki degree har city par hamesha exactly 2 hoti hai \u2014 teesri included edge ek invalid tour banayegi.]]']
],
'[[Remember a tour must visit each city exactly once \u2014 how many tour-edges touch any one city? ~~ Yaad rakho ek tour ko har city exactly ek baar visit karna hai \u2014 kitni tour-edges kisi bhi ek city ko chhuti hain?]]',
'[[Every city in a valid tour has degree exactly 2, so once 2 edges are included, the degree rule forces every other edge at that city to be excluded. ~~ Ek valid tour mein har city ki degree exactly 2 hoti hai, isliye 2 edges include hone ke baad, degree rule us city ki har doosri edge ko exclude karne ke liye force karta hai.]]');

group('[[Algorithm A* ~~ Algorithm A*]]');

num('A* f-score','astar',[[5,3],[8,2],[12,4],[6,6]],(g,h)=>({
 q:`<p>[[A node on OPEN has g=${g} (actual cost so far) and heuristic estimate h=${h}. What is its f-score? ~~ OPEN par ek node ka g=${g} hai (ab tak ka actual cost) aur heuristic estimate h=${h} hai. Uska f-score kya hai?]]</p>`,
 a:g+h,
 w:[[g*h,'[[f is g plus h, not their product.]]'],[Math.abs(g-h),'[[h is added to g here, not subtracted.]]'],[h,'[[That is only h; the already-paid cost g is missing.]]']],
 h:'[[f(N) = g(N) + h(N). ~~ f(N) = g(N) + h(N).]]',
 s:`<p>f = g + h = ${g} + ${h} = ${g+h}.</p>`}));

mcq('A* pop rule','astar','[[A* has several nodes sitting on OPEN at once. Which one does it expand next? ~~ A* ke paas OPEN par ek saath kayi nodes hote hain. Agla kaunsa expand hota hai?]]',[
 ['[[The one with the lowest f = g+h ~~ Jiska f = g+h sabse kam ho]]',1,'[[Right \u2014 A* always greedily expands the OPEN node with the smallest estimated total cost. ~~ Sahi \u2014 A* hamesha OPEN ke us node ko greedily expand karta hai jiska estimated total cost sabse kam ho.]]'],
 ['[[The one with the lowest g alone ~~ Jiska sirf g sabse kam ho]]',0,'[[That would ignore the heuristic entirely and reduce A* to plain uniform-cost search. ~~ Isse heuristic bilkul ignore ho jaata aur A* plain uniform-cost search ban jaata.]]'],
 ['[[The one with the lowest h alone ~~ Jiska sirf h sabse kam ho]]',0,'[[That would ignore the cost already paid and reduce A* to pure best-first (greedy) search, which isn\'t optimal. ~~ Isse already paid cost ignore ho jaata aur A* pure best-first (greedy) search ban jaata, jo optimal nahi hai.]]']
],
'[[A* balances both the path travelled and the path estimated ahead \u2014 which single number combines both? ~~ A* dono, chala hua path aur aage ka estimated path, balance karta hai \u2014 kaunsa ek number dono ko combine karta hai?]]',
'[[A* always expands the OPEN node with lowest f=g+h, balancing cost-so-far against estimated cost-to-go. ~~ A* hamesha OPEN ke us node ko expand karta hai jiska f=g+h sabse kam ho, ab tak ki cost ko estimated aage ki cost ke saath balance karte hue.]]');

group('[[Admissibility of A* ~~ Admissibility of A*]]');

mcq('A* spectrum','admissible','[[In f = g + w\u00b7h, what does setting w=0 turn A* into? ~~ f = g + w\u00b7h mein, w=0 set karne se A* kya ban jaata hai?]]',[
 ['[[Branch and bound / uniform-cost search \u2014 pure cost, no heuristic guidance ~~ Branch and bound / uniform-cost search \u2014 pure cost, koi heuristic guidance nahi]]',1,'[[Right \u2014 with w=0 the heuristic contributes nothing, so the search is guided purely by actual cost so far. ~~ Sahi \u2014 w=0 ke saath heuristic kuch contribute nahi karta, isliye search purely actual ab-tak-ki-cost se guide hoti hai.]]'],
 ['[[Best-first search \u2014 purely greedy on the heuristic ~~ Best-first search \u2014 purely heuristic par greedy]]',0,'[[That is the opposite end, w\u2192\u221e, where only the heuristic matters and g is ignored. ~~ Ye doosra end hai, w\u2192\u221e, jahan sirf heuristic matter karta hai aur g ignore ho jaata hai.]]'],
 ['[[Weighted A*, trading optimality for speed ~~ Weighted A*, optimality ke badle speed]]',0,'[[Weighted A* is w>1; w=0 removes the heuristic\'s influence entirely rather than exaggerating it. ~~ Weighted A* w>1 hai; w=0 heuristic ke influence ko bilkul hata deta hai, usse exaggerate karne ke bajaye.]]']
],
'[[With w=0, does the heuristic term w\u00b7h contribute anything to the score at all? ~~ w=0 ke saath, kya heuristic term w\u00b7h score mein kuch bhi contribute karta hai?]]',
'[[Setting w=0 removes the heuristic entirely, leaving pure cost-based search \u2014 branch and bound / uniform-cost search \u2014 which is guaranteed optimal but explores more nodes than A*. ~~ w=0 set karne se heuristic bilkul hat jaata hai, sirf cost-based search bachta hai \u2014 branch and bound / uniform-cost search \u2014 jo guaranteed optimal hai par A* se zyada nodes explore karta hai.]]');

};
