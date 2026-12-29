module.exports={mem:{interrupt:'[[Synchronous: caused by the instruction (ecall). Asynchronous: caused from outside (timer). ~~ Synchronous: instruction se (ecall). Asynchronous: bahar se (timer).]]',ctxsw:'[[Every process has its own kernel stack, so their kernel-mode work never collides. ~~ Har process ka apna kernel stack hai, isliye unka kernel-mode kaam kabhi takrata nahi.]]'},
sheet:[['[[Traps ~~ Traps]]',[
['scause','[[what trapped ~~ trap ka kaaran]]','=\\text{timer, ecall, fault, ...}','interrupt','interrupt'],
['Synchronous','[[from the instruction ~~ instruction se]]','=\\text{ecall, illegal instr, page fault}','interrupt','interrupt'],
['Asynchronous','[[from outside ~~ bahar se]]','=\\text{timer, device}','interrupt','interrupt'],
['swtch','[[context switch ~~ context switch]]','=\\text{save callee-saved regs, load the next}','ctxsw','ctxsw']]]],
mistakes:['[[Calling a timer interrupt synchronous because it happens during an instruction. ~~ Timer interrupt ko synchronous keh dena kyunki wo kisi instruction ke beech hota hai.]]','[[Thinking the trapframe and swtch save the same registers; the trap handler saves the rest first. ~~ Ye sochna ki trapframe aur swtch ek hi registers bachate hain; trap handler pehle hi baaki bacha chuka hota hai.]]']};
