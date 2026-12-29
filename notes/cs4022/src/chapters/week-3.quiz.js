module.exports=({group,num,mcq,mc})=>{
num('Last address of a device','mmap',[[0x20001000,2048],[0x30001000,256],[0x40001000,8192]],(base,size)=>{const a=base+size-1;return{q:`[[A device's memory map starts at offset 0x${base.toString(16)} and has a size of ${size} bytes, in a 32-bit addressing scheme. What is the last address in the range? Answer in decimal. ~~ Device ka memory map 0x${base.toString(16)} se shuru hota hai aur size ${size} bytes hai. Range ka aakhri address kya hai? Decimal mein jawab do.]]`,a,
 w:[[base+size,'Subtract 1: the base address itself is already the first byte.']],h:'[[last = base + size - 1. ~~ last = base + size - 1.]]',s:`<p>0x${base.toString(16)} + ${size} - 1 = ${a} (0x${a.toString(16)}).</p>`}});
group('[[Processes ~~ Processes]]');
mc('state','[[A process is running and a timer interrupt occurs. What is its next state? ~~ Process chal raha hai aur timer interrupt aata hai. Uski agli state kya hai?]]',[
 ['ready',1,'Right. It still wants the CPU, it has just lost its turn to someone else.'],
 ['sleeping',0,'Sleeping is for processes blocked on an event or I/O, not a plain timer interrupt.'],
 ['zombie',0,'A zombie has already exited; a timer interrupt does not end a process.'],
 ['it stays running',0,'A timer interrupt is exactly how the scheduler takes the CPU away.']],
 '[[Does the process still want to run, or is it done? ~~ Kya process ab bhi chalna chahta hai, ya khatam ho gaya?]]','[[It still wants the CPU, so it only loses its turn. ~~ Use abhi bhi CPU chahiye, sirf baari gayi.]]');
group('System calls');
mc('trap','[[In xv6 on RISC-V, which register holds the system call number when a user process traps into the kernel? ~~ xv6 RISC-V par, jab user process kernel mein trap karta hai to system call number kaunsa register rakhta hai?]]',[
 ['a7',1,'Right. a7 holds the syscall number; a0 to a5 hold its arguments.'],
 ['a0',0,'a0 holds the first argument, and later the return value, not the syscall number.'],
 ['sp',0,'sp is the stack pointer, unrelated to which system call is being made.'],
 ['ra',0,'ra is the return address register, used for ordinary function calls.']],
 '[[Where do the arguments go, and what is left for the number itself? ~~ Arguments kahan jaate hain, aur number ke liye kya bachta hai?]]','[[a0 to a5 are taken by the arguments, so the number needs one more register: a7. ~~ a0 se a5 arguments ke liye hain, isliye number ke liye ek aur register: a7.]]');
};
