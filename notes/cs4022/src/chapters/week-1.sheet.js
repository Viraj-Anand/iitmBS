module.exports={mem:{role:'[[A system call is the only door from user mode to kernel mode. ~~ System call hi user mode se kernel mode ka ek darwaza hai.]]',struct:'[[Monolithic: one address space, direct calls. Micro: servers, message passing. ~~ Monolithic: ek address space, seedha call. Micro: servers, message passing.]]'},
sheet:[['[[Operating system basics ~~ OS ki buniyaadi baatein]]',[
['User mode','[[restricted ~~ restricted]]','=ordinary instructions only','role','role'],
['Kernel mode','[[privileged ~~ privileged]]','=any instruction, any memory','role','role'],
['Monolithic kernel','[[one piece ~~ ek tukda]]','=modules call each other directly','struct','struct'],
['Microkernel','[[servers ~~ servers]]','=modules talk by messages','struct','struct']]]],
mistakes:['[[Thinking a system call is optional for touching hardware; it is the only legal path from user mode. ~~ Ye sochna ki hardware chhoone ke liye system call zaroori nahi; ye hi ek kaanooni raasta hai.]]','[[Mixing up which design keeps modules inside one address space. ~~ Kaunsa design modules ko ek address space mein rakhta hai, ye ghalti se ulta samajhna.]]']};
