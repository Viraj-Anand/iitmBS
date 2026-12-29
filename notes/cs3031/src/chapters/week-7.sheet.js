module.exports={mem:{dff:'[[Latch watches a level, flip-flop an edge. ~~ Latch level dekhta hai, flip-flop edge.]]',sr:'[[NOR: active high. NAND: active low. ~~ NOR active high, NAND active low.]]',jk:'[[Hold, reset, set, toggle. ~~ Hold, reset, set, toggle.]]'},
sheet:[['[[Memory elements ~~ Memory elements]]',[
['D latch','[[enable 1 ~~ enable 1]]','Q^{+}=D\\ \\text{while enabled}','dff','dlatch'],
['D flip-flop','[[at the edge ~~ edge par]]','Q^{+}=D','dff','dlatch'],
['SR with NOR','[[forbidden ~~ mana]]','S=R=1','sr','sr'],
['SR with NAND','[[forbidden ~~ mana]]','S=R=0','sr','sr'],
['JK','[[next state ~~ next state]]','Q^{+}=J\\overline{Q}+\\overline{K}Q','jk','jk']]]],
mistakes:['[[Sampling D at the falling edge for a positive edge flip-flop. ~~ Positive edge flip-flop mein D ko falling edge par lena.]]','[[Saying JK = 00 toggles. It holds. ~~ JK = 00 ko toggle kehna. Wo hold karta hai.]]','[[Calling a D latch edge triggered. ~~ D latch ko edge triggered kehna.]]']};
