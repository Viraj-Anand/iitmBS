const mem={
 graphbasics:'[[Every edge has two ends. ~~ Har edge ke do sire.]]',
 special:'[[No odd cycle: two colours are enough. ~~ Odd cycle nahi: do rang kaafi.]]',
 iso:'[[One difference refutes, only a bijection proves. ~~ Ek fark khaarij karta hai, bijection hi prove.]]',
 paths:'[[Matrix to the k: walks of length k. ~~ Matrix ki power k: length k ke walks.]]'};
module.exports={mem,sheet:[['[[Graphs ~~ Graphs]]',[
 ['Handshaking','[[any graph ~~ koi bhi graph]]','\\sum\\deg(v)=2|E|','graphbasics','graphbasics'],
 ['Complete','K_n','n(n-1)/2','special','special'],
 ['Wheel','W_n','2n','special','special'],
 ['Cube','Q_n','n\\,2^{n-1}','special','special'],
 ['Hall','[[left side ~~ left side]]','|N(A)|\\ge|A|','special','special'],
 ['Walks','[[length k ~~ length k]]','(A^k)_{ij}','paths','paths']]]],
mistakes:['[[Forgetting to halve the sum of the degrees. ~~ Degrees ke jod ko aadha na karna.]]','[[Taking equal degrees as a proof of isomorphism. ~~ Same degrees ko isomorphism ka proof maanna.]]','[[Giving W_n only n vertices. ~~ W_n ko sirf n vertices dena.]]']};
