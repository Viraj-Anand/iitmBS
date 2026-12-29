tracer('d-fork',[['parent\u2019s path',
 ['r = fork();','if (r == 0)','  printf("child\\n");','else','  printf("parent, child pid=%d\\n", r);'],
 [[0,{process:'parent',r:'(child pid, say 23)'},'fork() returns the new child\u2019s pid to the parent.'],
  [1,{process:'parent',r:23},'r is not 0, so the parent takes the else branch.'],
  [4,{process:'parent',r:23,printed:'parent, child pid=23'},'The parent prints its own line, naming the child it just created.']]],
 ['child\u2019s path',
 ['r = fork();','if (r == 0)','  printf("child\\n");','else','  printf("parent, child pid=%d\\n", r);'],
 [[0,{process:'child',r:0},'The same fork() call returns 0 inside the new child process.'],
  [1,{process:'child',r:0},'r is 0, so the child takes the if branch.'],
  [2,{process:'child',r:0,printed:'child'},'The child prints its line. Nothing fixes whether this happens before or after the parent\u2019s line.']]]]);
sorter('d-zombie',['True','False'],[
 ['A zombie process is still using its CPU time slice.','',1,'A zombie has already finished; it holds almost no resources, just a small record of its exit status.'],
 ['wait() is what finally removes a zombie\u2019s entry.','',0,'Right, this is true: wait() lets the parent collect the status and the entry is cleared.'],
 ['An orphan is reparented to the very first process, init.','',0,'True: init adopts orphans and calls wait() on them so they do not pile up.'],
 ['A daemon becomes an orphan by accident, the same way any orphan does.','',1,'False: a daemon detaches itself on purpose, often by forking and letting the first child run alone.'],
 ['If a parent never calls wait(), its exited children can remain zombies indefinitely.','',0,'True, this is exactly the risk of forgetting to wait().']
]);
