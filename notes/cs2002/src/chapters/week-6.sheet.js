const mem={
 uf:'[[Relabel the smaller group. ~~ Chhote group ka naam badlo.]]',
 heap:'[[Fill level by level; parent beats children. ~~ Level by level bharo; parent bachchon se aage.]]',
 use:'[[A heap answers: what is next? ~~ Heap batata hai: agla kaun?]]',
 bst:'[[Left smaller, right larger, inorder sorted. ~~ Baayein chhota, daayein bada, inorder sorted.]]'};
module.exports={mem,sheet:[['Structures',[
 ['Union-Find','[[groups that merge ~~ judne wale group]]','=m unions cost O(m log m)','uf','unionfind'],
 ['Heap index','[[list storage ~~ list mein]]','=children 2i+1, 2i+2; parent (i−1)//2','heap','heaps'],
 ['Heap operations','[[priority queue ~~ priority queue]]','=insert, delete O(log n); heapify O(n)','heap','heaps'],
 ['Heap sort','[[sort in place ~~ in place sort]]','=O(n log n)','use','heapuse'],
 ['Search tree','[[ordered set ~~ ordered set]]','=O(h) per operation','bst','bst']]]],
mistakes:['[[Treating a heap as sorted. ~~ Heap ko sorted samajhna.]]','[[Swapping with the smaller child in a max heap. ~~ Max heap mein chhote bachche se swap.]]','[[Assuming a BST always has height log n. ~~ BST ki height hamesha log n maan lena.]]']};
