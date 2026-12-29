module.exports=({group,mc})=>{
mc('role','[[Why can a user program not read the disk controller directly? ~~ User program seedhe disk controller kyun nahi padh sakta?]]',[
 ['it runs in user mode, and only kernel mode can touch hardware directly',1,'Right. User mode is restricted on purpose, so a program cannot damage hardware or another program.'],
 ['the disk controller is too slow for user programs',0,'Speed is not the reason; protection is.'],
 ['only the compiler is allowed to touch hardware',0,'The compiler has no special access at run time.'],
 ['user programs cannot make system calls',0,'A system call is exactly how a user program asks the kernel to touch hardware.']],
 '[[Think about what a system call switches. ~~ System call kya switch karta hai, socho.]]','[[It switches the CPU from user mode to kernel mode and back. ~~ Ye CPU ko user mode se kernel mode mein le jaata hai aur wapas laata hai.]]');
group('[[Kernel structure ~~ Kernel structure]]');
mc('struct','[[Which statement about monolithic kernels is correct? ~~ Monolithic kernels ke baare mein kaunsa statement sahi hai?]]',[
 ['modules inside the kernel communicate by direct procedure calls',1,'Right. That is what makes them fast, and also what lets one bad module affect the rest.'],
 ['every module runs as its own isolated user-mode server',0,'That describes a microkernel, not a monolithic one.'],
 ['a monolithic kernel cannot have device drivers',0,'Monolithic kernels usually keep drivers inside the kernel itself.'],
 ['messages, not procedure calls, connect its modules',0,'Message passing is the microkernel style.']],
 '[[What is inside versus outside the kernel in each design? ~~ Har design mein kernel ke andar aur bahar kya hai, socho.]]','[[In a monolithic kernel, everything shares one address space and calls each other directly. ~~ Monolithic kernel mein sab ek hi address space share karte hain aur seedhe ek doosre ko bulate hain.]]');
};
