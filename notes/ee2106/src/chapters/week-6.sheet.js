const mem={adder:"[[Small and slow: one bit a cycle. ~~ Chhota, dheema: ek bit per cycle.]]",
regfile:"[[Read two, write one. ~~ Do padho, ek likho.]]",
opcode:"[[k bits, 2 to the k operations. ~~ k bits, 2^k operations.]]",
timing:"[[Add every delay on the longest path. ~~ Lambe path ke saare delay jodo.]]"};
module.exports={mem,sheet:[["Datapath",[["Serial adder", "[[cycles]]", "n", "adder", "adder"], ["Register file", "[[ports]]", "=[[2 read, 1 write ~~ 2 read, 1 write]]", "regfile", "regfile"], ["Opcode bits", "[[count]]", "\\lceil\\log_2 N\\rceil", "opcode", "opcode"], ["Clock period", "[[path]]", "t_{cq}+t_{read}+t_{ALU}+t_{su}", "timing", "timing"]]]],mistakes:["[[Writing back before the edge in a timing diagram. ~~ Timing diagram mein edge se pehle write dikhana.]]", "[[Ignoring multiplexer delay. ~~ Mux delay chhodna.]]"]};
