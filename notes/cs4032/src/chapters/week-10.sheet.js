module.exports={mem:{liveness:'[[Walk backward: live_in = use \u222a (live_out - def); live_out of one instruction is live_in of the next. ~~ Peeche chalo: live_in = use \u222a (live_out - def); ek instruction ka live_out agle ka live_in hai.]]'},
sheet:[['[[Liveness and data flow ~~ Liveness aur data flow]]',[
['Live variable','[[read before overwrite ~~ overwrite se pehle padha jaata]]','=\\text{used again before killed}','liveness','liveness'],
['live\\_in','[[before the instruction ~~ instruction se pehle]]','=use\\cup(live\\_out-def)','liveness','liveness'],
['live\\_out','[[after the instruction ~~ instruction ke baad]]','=live\\_in\\text{ of next}','liveness','liveness'],
['Direction','[[backward ~~ peeche]]','=\\text{last instruction to first}','liveness','liveness']]]],
mistakes:['[[Computing forward instead of backward - live_out depends on what comes after, so it must be known before live_in can be derived. ~~ Aage ki taraf compute karna peeche ki jagah - live_out us par depend karta hai jo baad mein aata hai, to live_in nikaalne se pehle wo pata hona chahiye.]]']};
