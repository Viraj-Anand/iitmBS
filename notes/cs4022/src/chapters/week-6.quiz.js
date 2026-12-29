module.exports=({group,mcq,mc})=>{
mc('interrupt','[[Which of these is a synchronous exception rather than an asynchronous interrupt? ~~ Inme se kaunsa synchronous exception hai, asynchronous interrupt nahi?]]',[
 ['an ecall instruction executed by the running program',1,'Right: the trap is caused by the instruction the program itself just ran.'],
 ['the hardware timer reaching zero',0,'The timer fires on its own schedule, independent of the program: asynchronous.'],
 ['a disk controller finishing a read it was asked to do earlier',0,'This comes from outside the currently running program: asynchronous.'],
 ['a keystroke arriving at the keyboard',0,'This too comes from outside the running program.']],
 '[[Does the cause come from the instruction itself, or from outside the program? ~~ Kaaran instruction se aaya ya program ke bahar se?]]','[[ecall is literally an instruction the program chose to run. ~~ ecall khud wo instruction hai jo program ne chalaya.]]');
group('[[Context switching ~~ Context switching]]');
mcq('What a context switch needs','ctxsw','[[Why does every process need its own kernel stack, not a shared one? ~~ Har process ko apna kernel stack kyun chahiye, ek shared nahi?]]',[
 ['so one process\u2019s trap handling cannot corrupt another\u2019s saved state',1,'Right, each process\u2019s own kernel-mode work stays isolated.'],
 ['because user-mode stacks are too small',0,'This is about kernel-mode work, not the size of the user stack.'],
 ['so the scheduler can tell processes apart by their stack address',0,'Processes are told apart by their pid and PCB, not their stack location.'],
 ['it is only a performance optimisation with no correctness reason',0,'It is a correctness requirement: a shared kernel stack could corrupt another process\u2019s state.']],
 '[[What happens if two processes are both doing kernel work with one shared stack? ~~ Do processes ek hi shared stack se kernel kaam karein to kya hoga?]]','[[One would overwrite the other\u2019s saved values on that stack. ~~ Ek doosre ke saved values ko overwrite kar dega.]]');
};
