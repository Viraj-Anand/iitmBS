module.exports={mem:{saw:'[[Stop-and-wait utilisation = transmission time / (transmission time + RTT). ~~ Stop-and-wait utilisation = transmission time / (transmission time + RTT).]]',window:'[[Selective Repeat resends only the lost packet; Go-Back-N resends everything after it. ~~ Selective Repeat sirf lost packet dobara bhejta hai; Go-Back-N uske baad sab kuch.]]'},
sheet:[['[[Reliable transfer ~~ Reliable transfer]]',[
['Stop-and-wait utilisation','[[one frame at a time ~~ ek baar mein ek frame]]','U=\\dfrac{T_{trans}}{T_{trans}+2T_{prop}}','saw','saw'],
['Window needed to fill the pipe','[[bandwidth-delay product ~~ bandwidth-delay product]]','\\ge\\dfrac{\\text{RTT}}{T_{trans}}','window','window'],
['Selective Repeat','[[on a loss ~~ loss par]]','=\\text{resend only that packet}','window','window'],
['Go-Back-N','[[on a loss ~~ loss par]]','=\\text{resend it and everything after}','window','window']]]],
mistakes:['[[Using one-way propagation delay instead of the full RTT in the utilisation formula. ~~ Utilisation formula mein poori RTT ki jagah ek-taraf propagation delay use karna.]]','[[Confusing Selective Repeat\u2019s single resend with Go-Back-N\u2019s resend-everything-after behaviour. ~~ Selective Repeat ke ek resend ko Go-Back-N ke sab-kuch-baad-resend se ulatna.]]']};
