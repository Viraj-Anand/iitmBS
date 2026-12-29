const mem={sync:'[[One lock per object, so ask: same object? ~~ Har object ka ek lock, to poochho: wahi object?]]',waiting:'[[wait releases the lock; loop while the condition fails. ~~ wait lock chhodta hai; shart jhooth ho to loop.]]',locks:'[[lock, try, finally unlock. ~~ lock, try, finally unlock.]]',safe:'[[Each call atomic, a pair of calls not. ~~ Har call atomic, call ka joda nahi.]]'};
module.exports={mem,sheet:[['Monitors',[
 ['synchronized','[[object lock ~~ object lock]]','=method locks this; static locks the class','sync','sync'],
 ['wait and notify','[[sleep and wake ~~ sona aur jagana]]','=while (!ok) wait(); notifyAll()','waiting','waiting'],
 ['ReentrantLock','[[explicit ~~ explicit]]','=lock(); try … finally unlock(); Condition await, signal','locks','locks']]],
 ['Library',[
 ['Collections','[[safe to share ~~ share karna safe]]','=ConcurrentHashMap, BlockingQueue put and take, synchronizedList','safe','safe']]]],
mistakes:['[[Assuming two objects share one lock. ~~ Do objects ka ek lock maanna.]]','[[Calling wait outside synchronized code. ~~ synchronized ke bahar wait.]]','[[Check then act on a concurrent map. ~~ Concurrent map par check phir act.]]']};
