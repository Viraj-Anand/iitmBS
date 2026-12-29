const mem={
 avl:'[[Slope within one; rotate at the lowest broken node. ~~ Slope ek ke andar; sabse neeche wale bigde node par rotate.]]',
 int:'[[Earliest finish wins. ~~ Sabse pehle khatam wala jeetta hai.]]',
 late:'[[Earliest deadline first. ~~ Sabse pehli deadline pehle.]]',
 huff:'[[Merge the two smallest. ~~ Do sabse chhote merge karo.]]'};
module.exports={mem,sheet:[['Trees',[
 ['AVL balance','[[every node ~~ har node]]','=height(left) − height(right) in −1, 0, 1','avl','avl'],
 ['AVL size','[[fewest nodes ~~ kam se kam nodes]]','=S(h) = S(h−1) + S(h−2) + 1','avl','avl']]],
 ['Greedy',[
 ['Interval scheduling','[[most bookings ~~ zyada booking]]','=sort by finish, O(n log n)','int','interval'],
 ['Lateness','[[deadlines ~~ deadline]]','=sort by deadline','late','lateness'],
 ['Huffman','[[short codes ~~ chhote code]]','=cost = sum of f × depth, O(k log k)','huff','huffman']]]],
mistakes:['[[Rotating the wrong way in a zig zag case. ~~ Zig zag case mein ulta rotate karna.]]','[[Sorting jobs by length to reduce lateness. ~~ Lateness ke liye length se sort.]]','[[Giving a frequent letter the longest code. ~~ Frequent akshar ko lamba code dena.]]']};
