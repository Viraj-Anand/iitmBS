module.exports={mem:{mmap:'[[last address = base + size minus 1. ~~ last address = base + size minus 1.]]',pcb:'[[One PCB per process, so the kernel can pause and resume it exactly. ~~ Har process ke liye ek PCB, taaki kernel use theek waheen roke aur chalaaye.]]',state:'[[Only one process per core can be running. ~~ Har core par ek hi process running ho sakta hai.]]',trap:'[[a7 holds the system call number, a0 to a5 hold the arguments. ~~ a7 mein syscall number, a0 se a5 mein arguments.]]'},
sheet:[['[[Memory and processes ~~ Memory aur processes]]',[
['Device range','[[last address ~~ aakhri address]]','=\\text{base}+\\text{size}-1','mmap','mmap'],
['PCB','[[struct proc in xv6 ~~ xv6 mein struct proc]]','=\\text{pid, state, regs, page table}','pcb','pcb'],
['States','[[four of them ~~ chaar states]]','=\\text{running, ready, waiting, zombie}','state','state'],
['Syscall number','[[register ~~ register]]','=a7','trap','trap']]]],
mistakes:['[[Forgetting the minus 1 when finding the last address of a range. ~~ Range ka aakhri address nikalte waqt minus 1 bhool jaana.]]','[[Sending a process that lost the CPU to sleeping instead of ready. ~~ CPU kho dene wale process ko sleeping bhej dena, ready ki jagah.]]','[[Mixing up a7 (the syscall number) with a0 (the first argument). ~~ a7 (syscall number) aur a0 (pehla argument) ko ulatna.]]']};
