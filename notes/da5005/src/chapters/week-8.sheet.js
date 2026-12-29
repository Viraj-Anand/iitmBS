const mem={
 instruct:'[[Instruction and response pairs, supervised. ~~ Instruction-response jodiyan, supervised.]]',
 lora:'[[Trainable r times (m + n). ~~ Trainable r guna (m + n).]]',
 qlora:'[[Bytes = parameters x bits / 8. ~~ Bytes = parameters x bits / 8.]]',
 align:'[[RLHF: reward model and PPO. DPO: pairs directly. ~~ RLHF: reward model aur PPO. DPO: seedha jodiyan.]]'};
module.exports={mem,sheet:[['Tuning',[
 ['Instruction tuning','[[follow instructions ~~ instruction maanna]]','=supervised','instruct','instruct'],
 ['LoRA','[[adapters ~~ adapters]]','W+BA,\\ r(m+n)','lora','lora'],
 ['Memory','[[quantisation ~~ quantisation]]','p\\cdot b/8','qlora','qlora'],
 ['Alignment','[[preferences ~~ preferences]]','=RLHF, DPO','align','align']]]],
mistakes:['[[Calling instruction tuning reinforcement learning. ~~ Instruction tuning ko RL kehna.]]','[[Forgetting to divide bits by 8. ~~ Bits ko 8 se bhaag bhoolna.]]','[[Multiplying m and n in the LoRA count. ~~ LoRA ginti mein m guna n.]]']};
