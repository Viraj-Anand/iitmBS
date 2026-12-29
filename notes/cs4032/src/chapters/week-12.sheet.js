module.exports={mem:{advanced:'[[Mark-and-sweep: mark everything reachable from the roots, sweep (reclaim) everything else. JIT optimizes only hot code. ~~ Mark-and-sweep: roots se reachable sab mark karo, baaki sab sweep (reclaim) karo. JIT sirf hot code optimize karta hai.]]'},
sheet:[['[[Beyond this course ~~ Is course se aage]]',[
['Garbage collection','[[automatic reclaim ~~ automatic reclaim]]','=\\text{no manual free()}','advanced','advanced'],
['Mark-and-sweep','[[mark reachable, sweep rest ~~ reachable mark, baaki sweep]]','=\\text{reachability from roots}','advanced','advanced'],
['JIT compilation','[[compile at runtime ~~ runtime par compile]]','=\\text{optimize only hot code}','advanced','advanced'],
['Parallelization/GPUs','[[beyond one core ~~ ek core se aage]]','=\\text{active research areas}','advanced','advanced']]]],
mistakes:['[[Thinking garbage collection is about an object\'s size or age rather than whether it is still reachable from the roots. ~~ Ye sochna ki garbage collection object ke size ya age ke baare mein hai, na ki wo roots se abhi bhi reachable hai ya nahi.]]']};
