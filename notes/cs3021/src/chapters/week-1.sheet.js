module.exports={mem:{dfa:'[[Only the state at the end decides. ~~ Sirf aakhri state faisla karti hai.]]',nfa:'[[An NFA accepts if any path does. ~~ Koi ek raasta accept kare to NFA accept karta hai.]]',product:'[[Two conditions, pairs of states. ~~ Do shartein, states ke jode.]]'},
sheet:[['[[Finite automata ~~ Finite automata]]',[
['DFA','[[definition ~~ definition]]','(Q,\\Sigma,\\delta,q_0,F),\\ \\delta:Q\\times\\Sigma\\to Q','dfa','dfa'],
['NFA','[[definition ~~ definition]]','\\delta:Q\\times(\\Sigma\\cup\\{\\varepsilon\\})\\to 2^Q','nfa','nfa'],
['Subset construction','[[NFA to DFA ~~ NFA se DFA]]','\\le 2^n\\ \\text{states}','[[Keep only reachable sets. ~~ Sirf reachable sets rakho.]]','nfa'],
['Product','[[two languages ~~ do languages]]','|Q_1|\\cdot|Q_2|','product','product'],
['Complement','[[DFA only ~~ sirf DFA]]','=swap accepting and non accepting states','[[Wrong for an NFA. ~~ NFA ke liye galat.]]','dfa']]]],
mistakes:['[[Calling a string accepted because it passed through an accepting state. ~~ Accepting state se guzarne ko hi accept maan lena.]]','[[Forgetting the empty set as a dead state in subset construction. ~~ Subset construction mein khaali set wali dead state bhool jaana.]]','[[Swapping final states of an NFA to get the complement. ~~ Complement ke liye NFA ki final states ulat dena.]]']};
