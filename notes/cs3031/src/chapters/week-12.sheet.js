module.exports={mem:{micro:'[[Opcode and T state in, control word out. ~~ Opcode aur T state andar, control word bahar.]]',impl:'[[Immediate: the number is in the instruction. ~~ Immediate: number instruction mein hi.]]',summary:'[[Logic decides, flip-flops remember. ~~ Logic tay karta hai, flip-flops yaad rakhte hain.]]'},
sheet:[['[[Microprogram and execution ~~ Microprogram aur execution]]',[
['Control memory','[[words ~~ words]]','2^{\\,b_{op}+b_T}','micro','micro'],
['Size','[[c signals ~~ c signals]]','2^{\\,b_{op}+b_T}\\cdot c','micro','micro'],
['Fetch','T1, T2','=MAR ← PC; IR ← M[MAR], PC ← PC + 1','impl','impl'],
['LDI','T3','=register ← constant in IR','impl','impl'],
['Conditional jump','T3','=if flag: PC ← address','impl','impl']]]],
mistakes:['[[Counting T states and opcodes by adding instead of multiplying. ~~ T states aur opcodes ko guna ki jagah jodna.]]','[[Forgetting that PC already points to the next instruction. ~~ Bhoolna ki PC pehle hi agli par hai.]]','[[Calling a decoder or multiplexer a memory. ~~ Decoder ya multiplexer ko memory kehna.]]']};
