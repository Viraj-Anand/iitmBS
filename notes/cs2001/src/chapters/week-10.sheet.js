const mem={
 acid:'[[All or nothing, correct to correct, no peeking, stays done. ~~ Sab ya kuch nahi, sahi se sahi, jhaankna nahi, tik jaata hai.]]',
 prec:'[[Conflicts make edges, a cycle makes it fail. ~~ Conflict se edge, cycle se fail.]]',
 recover:'[[Writer commits first. ~~ Likhne wala pehle commit kare.]]',
 lock:'[[Grow, then shrink. Wait-die: old waits. Wound-wait: old wounds. ~~ Pehle badho, phir ghato. Wait-die: bada ruke. Wound-wait: bada ghaayal kare.]]'};
module.exports={mem,sheet:[['Transactions',[
 ['ACID','[[properties ~~ properties]]','=atomicity, consistency, isolation, durability','acid','acid'],
 ['Precedence graph','[[serializable? ~~ serializable?]]','=serializable iff no cycle','prec','serial'],
 ['Recoverable','[[commit order ~~ commit kram]]','=writer commits before reader commits','recover','recover'],
 ['Cascadeless','[[no dirty read ~~ dirty read nahi]]','=read only committed data','[[Stronger than recoverable. ~~ Recoverable se zyada sakht.]]','recover']]],
 ['Locking',[
 ['2PL','[[serializability ~~ serializability]]','=no lock after first unlock','lock','lock'],
 ['Strict 2PL','[[cascadeless ~~ cascadeless]]','=hold X locks till commit','[[Deadlock still possible. ~~ Deadlock ab bhi mumkin.]]','lock']]]],
mistakes:['[[Adding an edge for two reads. ~~ Do reads ke liye edge bana dena.]]','[[Thinking 2PL prevents deadlock. ~~ Samajhna ki 2PL deadlock rokta hai.]]','[[Swapping wait-die with wound-wait. ~~ wait-die aur wound-wait ulta karna.]]']};
