module.exports={mem:{tokens:'[[Maximal munch: always extend the current token as far as possible. ~~ Maximal munch: current token ko jitna ho sake lamba badhao.]]',dfa:'[[DFA: one transition per (state,symbol); no move means stuck, back up to last accept. ~~ DFA: har (state,symbol) ke liye ek transition; move na ho to phanso, last accept tak wapas jao.]]'},
sheet:[['[[Lexical analysis ~~ Lexical analysis]]',[
['Token','[[classified chunk ~~ classified hissa]]','=\\text{keyword, id, number, ...}','tokens','tokens'],
['Maximal munch','[[longest match wins ~~ sabse lamba match jeetta hai]]','=\\text{extend while possible}','tokens','tokens'],
['DFA','[[deterministic ~~ deterministic]]','=\\text{1 transition per (state,symbol)}','dfa','dfa'],
['Regex to DFA','[[via NFA ~~ NFA se]]','=\\text{Thompson, then determinize}','dfa','dfa']]]],
mistakes:['[[Assuming a scanner stops at the shortest valid token instead of the longest. ~~ Ye maan lena ki scanner sabse chhote valid token par ruk jaata hai, sabse lambe par nahi.]]']};
