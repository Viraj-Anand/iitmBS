const mem={
 choose:'[[The words of the question name the method. ~~ Sawaal ke shabd tareeka batate hain.]]',
 costs:'[[Halving gives log n, two loops give n squared. ~~ Aadha karna log n, do loop n square.]]',
 traps:'[[No proof, no greedy. No negative edge, then Dijkstra. ~~ Proof nahi to greedy nahi. Negative edge nahi tab Dijkstra.]]'};
module.exports={mem,sheet:[['[[Costs to know ~~ Yaad rakhne wale kharch]]',[
 ['Binary search','sorted','O(\\log n)','costs','costs'],
 ['Merge sort, heap sort','worst case','O(n\\log n)','costs','costs'],
 ['BFS, DFS','adjacency list','O(V+E)','costs','costs'],
 ['Dijkstra','heap, no negative edge','O((V+E)\\log V)','costs','costs'],
 ['Bellman-Ford','negative edges','O(VE)','costs','costs'],
 ['Floyd-Warshall','all pairs','O(V^3)','costs','costs'],
 ['LCS, edit distance','lengths m, n','O(mn)','costs','costs'],
 ['KMP','text n, pattern m','O(m+n)','costs','costs']]]],
mistakes:['[[Using BFS when edges have weights. ~~ Weight wali edges par BFS lagana.]]','[[Reading NP as not polynomial. ~~ NP ko not polynomial padhna.]]','[[Reducing in the wrong direction. ~~ Galat disha mein reduction.]]']};
