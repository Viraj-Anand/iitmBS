const mem={threads:'[[start makes a thread, run is just a method. ~~ start thread banata hai, run bas method hai.]]',race:'[[count++ is three steps. ~~ count++ teen kadam hai.]]',mutex:'[[Peterson: I want in, but you first. ~~ Peterson: mujhe aana hai, par pehle aap.]]',monitor:'[[Wake up, then check again. ~~ Jaago, phir dobara jaancho.]]'};
module.exports={mem,sheet:[['Threads',[
 ['Creating','[[two ways ~~ do tarike]]','=extends Thread, or new Thread(runnable); start, join','threads','threads'],
 ['Race','[[timing bug ~~ timing ka bug]]','=load, add, store; critical section','race','race']]],
 ['Exclusion',[
 ['Protocols','[[in software ~~ software se]]','=turn, flags, Peterson, bakery, test-and-set','mutex','mutex'],
 ['Semaphore and monitor','[[higher tools ~~ unche auzaar]]','=P and V; monitor with wait and notify','monitor','monitor']]]],
mistakes:['[[Calling run instead of start. ~~ start ki jagah run bulana.]]','[[Assuming a fixed output order for threads. ~~ Threads ke output ka kram pakka maanna.]]','[[Using if instead of while around wait. ~~ wait ke aas paas while ki jagah if.]]']};
