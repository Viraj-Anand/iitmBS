module.exports={mem:{race:'[[counter++ is really read, add, write; a switch between them can lose an update. ~~ counter++ asal mein read, add, write hai; beech mein switch se update kho sakta hai.]]',locks:'[[A correct solution needs mutual exclusion, progress and bounded waiting. ~~ Sahi solution ko mutual exclusion, progress aur bounded waiting chahiye.]]'},
sheet:[['[[Synchronization ~~ Synchronization]]',[
['Race condition','[[result depends on timing ~~ result timing par nirbhar]]','=\\text{shared data, no protection}','race','race'],
['Critical section','[[the dangerous part ~~ khatarnak hissa]]','=\\text{one thread at a time}','locks','locks'],
['Mutual exclusion','[[required ~~ zaroori]]','=\\text{never two threads together}','locks','locks'],
['Progress + bounded waiting','[[required ~~ zaroori]]','=\\text{no needless delay, no starving}','locks','locks']]]],
mistakes:['[[Treating counter++ as one atomic step. ~~ counter++ ko ek hi atomic step maan lena.]]','[[Thinking strict turn-taking is required by definition, rather than one possible (and limited) solution. ~~ Ye sochna ki sakht baari-baari definition se zaroori hai, jabki ye bas ek (seemit) solution hai.]]']};
