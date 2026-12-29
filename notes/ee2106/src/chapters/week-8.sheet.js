const mem={datapath:"[[Separate instruction and data memory. ~~ Alag instruction aur data memory.]]",
control:"[[Opcode to signals, no state. ~~ Opcode se signal, state nahi.]]",
exec:"[[Load touches every part. ~~ Load har hisse ko chhuta.]]",
perf:"[[CPI 1, long clock. ~~ CPI 1, lamba clock.]]"};
module.exports={mem,sheet:[["Single cycle",[["Datapath", "[[parts ~~ hisse]]", "=[[PC, IMem, registers, ALU, DMem ~~ PC, IMem, register, ALU, DMem]]", "datapath", "datapath"], ["Control", "[[type]]", "=[[combinational from opcode ~~ opcode se combinational]]", "control", "control"], ["Critical instruction", "[[timing]]", "=[[load ~~ load]]", "exec", "exec"], ["CPU time", "[[formula]]", "N\\cdot CPI\\cdot T_{clk}", "perf", "perf"]]]],mistakes:["[[Taking the largest single block delay as the single cycle period. ~~ Sabse bade block delay ko period maanna.]]", "[[Turning RegWrite on for a store. ~~ Store mein RegWrite on karna.]]"]};
