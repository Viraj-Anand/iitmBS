tracer('d-trap',[['timer interrupt during a process',
 ['process P runs an ordinary instruction','timer fires','CPU: save PC and switch to supervisor mode','trampoline saves P\u2019s registers into its trapframe','usertrap(): read scause, see it is a timer interrupt','kernel calls yield(): P goes from running to ready','scheduler picks the next ready process','eventually P is picked again: registers restored, resume P'],
 [[0,{who:'P',mode:'user'},'P is simply running, unaware anything is about to happen.'],
  [1,{who:'P',mode:'user'},'The hardware timer fires on its own schedule, with no help from P.'],
  [2,{who:'P',mode:'supervisor'},'The CPU itself switches modes and jumps to a fixed trap address.'],
  [3,{who:'P',mode:'supervisor',saved:'yes'},'Every register P was using is written to its own trapframe, so nothing is lost.'],
  [4,{who:'P',mode:'supervisor',scause:'timer'},'The handler reads scause to learn this was a timer interrupt, not a system call.'],
  [5,{who:'P',state:'ready'},'Since a process should not hog the CPU, the kernel gives P\u2019s turn to someone else.'],
  [6,{who:'scheduler'},'The scheduler loop looks over all ready processes for one to run next.'],
  [7,{who:'P',mode:'user',state:'running'},'When P\u2019s turn comes again, its trapframe is restored and it resumes mid-instruction, never knowing it was paused.']]]]);
sorter('d-scause',['Timer interrupt','ecall from user mode','Illegal instruction','Page fault'],[
 ['A process executes an instruction the CPU does not recognise.','',2,'An undefined opcode is a synchronous exception caused by that very instruction.'],
 ['A process calls a library function that wraps a system call.','',1,'That function eventually issues ecall, trapping into the kernel on purpose.'],
 ['The hardware clock reaches zero and fires, regardless of what any process is doing.','',0,'This is asynchronous: it does not depend on the instruction being executed.'],
 ['A process touches a valid virtual address whose page has not been loaded into memory yet.','',3,'The hardware cannot complete the access and traps so the kernel can bring the page in.']
]);
