module.exports=({group,mcq,multiq,mc})=>{
mc('conditions','[[Breaking which condition is the idea behind letting a process grab all the resources it will ever need before it starts running? ~~ Process ko shuru hone se pehle hi uski saari zaroorat ke resources de dena, kis condition ko todne ka tareeka hai?]]',[
 ['hold and wait',1,'Right: the process never holds some resources while waiting for more, since it got everything up front.'],
 ['mutual exclusion',0,'The resources can still be held by only one process at a time; that has not changed.'],
 ['no preemption',0,'Nothing is being taken away from anyone here.'],
 ['circular wait',0,'This trick does not order resources or processes in any particular cycle-breaking way.']],
 '[[What exactly does hold and wait describe? ~~ Hold and wait theek theek kya batata hai?]]','[[Keeping what you have while asking for more. Getting everything at once removes that. ~~ Jo hai use rakhte hue aur maangte rehna. Sab ek saath lena isse hata deta hai.]]');
mc('rag','[[P1 holds R1 and requests R2. P2 holds R2 but is requesting nothing. Is there a deadlock, assuming one instance of each resource? ~~ P1 ke paas R1 hai aur R2 maang raha hai. P2 ke paas R2 hai par kuch maang nahi raha. Deadlock hai, maan lo har resource ka ek instance hai?]]',[
 ['no, since there is no cycle: P2 is not waiting on anyone',1,'Right. P1 is waiting, but P2 is not stuck on anything, so P2 will eventually finish and release R2.'],
 ['yes, since P1 is waiting',0,'Waiting alone is not a deadlock; P1 will get R2 once P2 is done with it.'],
 ['yes, since both resources are in use',0,'Resources being in use is completely normal and not itself a deadlock.'],
 ['it cannot be decided from this information',0,'With single-instance resources, the graph alone decides it: no cycle here.']],
 '[[Follow the edges: does the chain ever lead back to P1? ~~ Edges follow karo: kya chain kabhi wapas P1 tak jaati hai?]]','[[It stops at P2, which is not waiting on anyone, so there is no cycle. ~~ Ye P2 par ruk jaati hai, jo kisi ka intezaar nahi kar raha, isliye koi cycle nahi.]]');
group('[[Avoiding it ~~ Bachna]]');
multiq('A standard fix','threads','[[Which of these is a standard way to make dining philosophers deadlock-free? ~~ Dining philosophers ko deadlock-free banane ka standard tareeka kaunsa hai?]]',[
 ['allow at most n minus 1 of the n philosophers to attempt picking up forks at the same time',1],['make at least one philosopher pick up their forks in the opposite order from the others',1],['give every philosopher their own private pair of forks that no one else can touch',0],['let philosophers grab forks in any order they like, with no rule at all',0]],
 '[[Which changes break the circular-wait or hold-and-wait condition, and which just avoid the problem differently? ~~ Kaunse badlaav circular-wait ya hold-and-wait todte hain, aur kaunsa alag hi tarah se problem hata deta hai?]]','[[Both leaving one seat empty and breaking the symmetry are well-known, examined fixes; private forks changes the problem into something else entirely. ~~ Ek seat khaali rakhna aur symmetry todna dono jaane-maane fixes hain; private forks poora problem hi badal deta hai.]]');
};
