const mem={multi:"[[Short cycles, shared hardware, FSM control. ~~ Chhote cycle, shared hardware, FSM.]]",
pipe:"[[IF ID EX MEM WB; n + k - 1 cycles. ~~ n + k - 1 cycles.]]",
path:"[[Signals travel with their instruction. ~~ Signal instruction ke saath.]]",
trade:"[[Slowest stage sets the clock. ~~ Dheema stage clock tay karta.]]"};
module.exports={mem,sheet:[["Multicycle",[["Multicycle CPI", "[[average]]", "\\sum f_i c_i", "multi", "multi"], ["Pipeline cycles", "[[no hazards ~~ hazard nahi]]", "n+k-1", "pipe", "pipe"], ["Control", "[[pipelined]]", "=[[made in ID, carried forward ~~ ID mein bane, aage chale]]", "path", "path"], ["Pipeline period", "[[clock]]", "\\max t_{stage}+t_{reg}", "trade", "trade"]]]],mistakes:["[[Saying pipelining makes one instruction finish sooner. ~~ Pipelining se ek instruction jaldi khatam kehna.]]", "[[Using the sum of stages as the pipeline clock. ~~ Stages ka jod pipeline clock maanna.]]"]};
