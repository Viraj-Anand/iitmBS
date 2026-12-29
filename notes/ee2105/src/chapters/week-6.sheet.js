const mem={faults:"[[Open, short, wrong part. ~~ Open, short, galat part.]]",
debug:"[[Look, shorts, power, clock, reset, signals. ~~ Dekho, short, power, clock, reset, signal.]]",
inspect:"[[AOI for visible, X-ray for hidden. ~~ Dikhne ko AOI, chhupe ko X-ray.]]",
jtag:"[[TCK, TMS, TDI, TDO. ~~ TCK, TMS, TDI, TDO.]]",
emc:"[[Small loops, good ground. ~~ Chhote loop, achha ground.]]"};
module.exports={mem,sheet:[["Boards",[["Board faults", "[[kinds ~~ kism]]", "=[[open, short, cold joint, wrong part ~~ open, short, thanda joint, galat part]]", "faults", "faults"], ["Debug order", "[[steps ~~ steps]]", "=[[power off checks first ~~ pehle power band checks]]", "debug", "debug"], ["Inspection", "[[choice ~~ chunav]]", "=[[AOI, X-ray, in-circuit ~~ AOI, X-ray, in-circuit]]", "inspect", "inspect"], ["Counting sequence", "[[patterns]]", "\\lceil\\log_2(N+2)\\rceil", "jtag", "jtag"], ["EMC", "[[design ~~ design]]", "=[[ground, decoupling, shield ~~ ground, decoupling, shield]]", "emc", "emc"]]]],mistakes:["[[Probing for shorts with power on. ~~ Power on karke short jaanchna.]]", "[[Expecting boundary scan to test analog parts. ~~ Boundary scan se analog test ki ummeed.]]"]};
