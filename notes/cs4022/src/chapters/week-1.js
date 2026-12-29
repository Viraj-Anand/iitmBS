sorter('d-kernel',['Monolithic','Microkernel'],[
 ['Modules such as the file system and the scheduler call each other directly, by an ordinary procedure call.','',0,'Direct procedure calls between modules inside one kernel are the monolithic style.'],
 ['File systems and drivers run as separate user-mode processes called servers.','',1,'Servers outside the kernel, talking by messages, are the microkernel style.'],
 ['A bug in one device driver can crash the entire kernel.','',0,'Everything shares one address space in a monolithic kernel, so one bad module can bring all of it down.'],
 ['A crashed server can often be restarted without rebooting the machine.','',1,'Isolated servers are the point of a microkernel.'],
 ['xv6 and Linux are both built this way.','',0,'Both keep the scheduler, file system and drivers inside the kernel.'],
 ['Every call between two services crosses a protection boundary and costs extra time.','',1,'That is the main price a microkernel pays for isolation.']
]);
