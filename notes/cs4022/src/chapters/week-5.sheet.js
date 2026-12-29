module.exports={mem:{elf:'[[ELF files start with 0x7F, E, L, F. ~~ ELF files 0x7F, E, L, F se shuru hoti hain.]]',exec:'[[exec keeps the process id, replaces code, data and stack. ~~ exec process id rakhta hai, code, data aur stack badalta hai.]]'},
sheet:[['[[Loading a program ~~ Program load karna]]',[
['ELF magic','[[first 4 bytes ~~ pehle 4 bytes]]','=\\text{0x7F 45 4C 46}','elf','elf'],
['exec()','[[replaces ~~ badalta hai]]','=\\text{code, data, stack}','exec','exec'],
['exec()','[[keeps ~~ rakhta hai]]','=\\text{process id}','exec','exec'],
['Shell pattern','[[run a command ~~ command chalana]]','=\\text{fork() then exec() in the child}','exec','exec']]]],
mistakes:['[[Thinking exec creates a new process; it reuses the same one. ~~ Ye sochna ki exec naya process banata hai; ye wahi process use karta hai.]]','[[Forgetting that argv always ends with a NULL pointer. ~~ Ye bhool jaana ki argv hamesha NULL pointer par khatam hota hai.]]']};
