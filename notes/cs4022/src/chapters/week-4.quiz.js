module.exports=({group,mcq,multiq,mc})=>{
mc('fork','[[What does fork() return to the parent process? ~~ fork() parent process ko kya return karta hai?]]',[
 ['the new child\u2019s process id',1,'Right. The parent gets a positive pid so it can identify or wait for that child.'],
 ['0',0,'0 is what the child sees, not the parent.'],
 ['a pointer to the child\u2019s memory',0,'fork() returns an integer, not a pointer; parent and child have separate memory.'],
 ['the parent\u2019s own pid',0,'A process already knows its own pid; fork would not need to return that.']],
 '[[Which value lets a process tell whether it is the parent or the child? ~~ Kaunsa value process ko batata hai wo parent hai ya child?]]','[[The parent sees the child\u2019s pid (never 0), the child sees exactly 0. ~~ Parent child ka pid dekhta hai (kabhi 0 nahi), child theek 0 dekhta hai.]]');
multiq('Possible outputs','fork','[[A program forks once and each of the two processes prints one line, "A" from the parent and "B" from the child. Which outputs are possible? ~~ Program ek baar fork karta hai, har process ek line print karta hai, parent se "A" aur child se "B". Kaunse outputs mumkin hain?]]',[
 ['A then B',1],['B then A',1],['A and B interleaved character by character on a system with no line buffering',1],['Only A, B is never printed',0]],
 '[[Does the kernel promise an order between two independent processes? ~~ Kya kernel do alag processes ke beech order ka promise deta hai?]]','[[No, the scheduler can run either process first, so both orders, and even interleaving, are possible. ~~ Nahi, scheduler kisi ko bhi pehle chala sakta hai, isliye dono order aur interleaving bhi mumkin hai.]]');
group('[[exit and wait ~~ exit aur wait]]');
mc('exitwait','[[A parent process exits while its child is still running. What happens to the child? ~~ Parent process exit ho jaata hai jab uska bachcha abhi chal raha hai. Bachche ka kya hota hai?]]',[
 ['it becomes an orphan and is reparented to init',1,'Right. init adopts it and will later call wait() on it when it exits.'],
 ['it is killed immediately',0,'The child keeps running; only its parent is gone.'],
 ['it becomes a zombie right away',0,'A zombie is a process that has itself exited, not one whose parent exited.'],
 ['nothing changes, it keeps its old parent',0,'Its old parent no longer exists, so it must get a new one.']],
 '[[Who is the one process guaranteed to always exist and clean up? ~~ Kaunsi ek process hamesha maujood rehti hai aur safayi karti hai?]]','[[init, the very first process, adopts every orphan. ~~ init, sabse pehli process, har orphan ko apna leta hai.]]');
};
