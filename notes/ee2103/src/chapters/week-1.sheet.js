const mem={hdl:"[[Describe structure, not steps. ~~ Steps nahi, dhaancha batao.]]",
proc:"[[Comb: blocking. Clocked: non-blocking. ~~ Comb: =. Clocked: &lt;=.]]",
fpga:"[[k input LUT holds 2 to the k bits. ~~ k input LUT mein 2^k bits.]]",
design:"[[Simulate first. ~~ Pehle simulate.]]"};
module.exports={mem,sheet:[["Foundations",[["Module", "[[unit ~~ unit]]", "=[[ports, signals, logic ~~ ports, signals, logic]]", "hdl", "hdl"], ["Assignment", "[[rule ~~ niyam]]", "=[[blocking for comb, non-blocking for clocked ~~ comb blocking, clocked non-blocking]]", "proc", "proc"], ["LUT", "[[size ~~ size]]", "2^k\\text{ bits}", "fpga", "fpga"], ["Testbench", "[[check ~~ jaanch]]", "=[[not synthesised ~~ synthesise nahi]]", "design", "design"]]]],mistakes:["[[Leaving a path unassigned and getting a latch. ~~ Raasta khaali chhodna aur latch banana.]]", "[[Reading Verilog as software that runs line by line. ~~ Verilog ko line by line software samajhna.]]"]};
