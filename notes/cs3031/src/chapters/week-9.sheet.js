module.exports={mem:{counter:'[[Add the clocks, then take mod N. ~~ Clocks jodo, phir mod N.]]',ring:'[[Ring n, Johnson 2n. ~~ Ring n, Johnson 2n.]]',register:'[[Load or hold. ~~ Load ya hold.]]'},
sheet:[['[[Counters and registers ~~ Counters aur registers]]',[
['Up counter','[[after k clocks ~~ k clocks baad]]','(s+k)\\bmod N','counter','counters'],
['Down counter','[[after k clocks ~~ k clocks baad]]','(s-k)\\bmod N','counter','counters'],
['Flip-flops','[[N states ~~ N states]]','\\lceil\\log_2 N\\rceil','counter','counters'],
['Ring','[[n flip-flops ~~ n flip-flops]]','n\\ \\text{states}','ring','rings'],
['Johnson','[[n flip-flops ~~ n flip-flops]]','2n\\ \\text{states}','ring','rings'],
['Shift register','[[one place per clock ~~ ek jagah per clock]]','=serial to parallel','register','registers']]]],
mistakes:['[[Taking k mod N and forgetting the starting state. ~~ Sirf k mod N lena, starting state bhoolna.]]','[[Giving a Johnson counter 2 to the power n states. ~~ Johnson counter ko 2^n states dena.]]','[[Calling a ripple counter synchronous. ~~ Ripple counter ko synchronous kehna.]]']};
