const mem={
 dij:'[[Fix the nearest, update the neighbours; no negative edges. ~~ Sabse paas wala pakka, padosi update; negative edge nahi.]]',
 bell:'[[Relax every edge n − 1 times. ~~ Har edge n − 1 baar relax.]]',
 floyd:'[[Allow one more stopover each round. ~~ Har round ek aur stop allow.]]',
 span:'[[n − 1 edges, no cycle, lightest edge across a cut is safe. ~~ n − 1 edges, cycle nahi, cut ka sabse halka edge safe.]]',
 prim:'[[Prim grows one tree. ~~ Prim ek tree badhata hai.]]',
 krus:'[[Kruskal merges many pieces. ~~ Kruskal kai tukde jodta hai.]]'};
module.exports={mem,sheet:[['Shortest paths',[
 ['Dijkstra','[[one source, no negatives ~~ ek source, negative nahi]]','=O(n²), or O((n+m) log n)','dij','dijkstra'],
 ['Bellman-Ford','[[negative edges ~~ negative edges]]','=O(mn)','bell','negative'],
 ['Floyd-Warshall','[[all pairs ~~ saari jodiyan]]','=O(n³)','floyd','floyd']]],
 ['Spanning trees',[
 ['Properties','[[any tree ~~ koi bhi tree]]','=n − 1 edges','span','spanning'],
 ['Prim','[[grow from a vertex ~~ ek vertex se]]','=O(n²), or O(m log n) with a heap','prim','prim'],
 ['Kruskal','[[sorted edges ~~ sorted edges]]','=O(m log n) with union-find','krus','kruskal']]]],
mistakes:['[[Using Dijkstra with negative edges. ~~ Negative edges par Dijkstra.]]','[[Using distance from the start as the key in Prim. ~~ Prim mein start se doori ko key banana.]]','[[Taking the n − 1 lightest edges without checking cycles. ~~ Bina cycle dekhe n − 1 halke edge le lena.]]']};
