const mem={
 repr:'[[Sparse graph: list. Dense graph: matrix. ~~ Sparse graph: list. Dense: matrix.]]',
 bfs:'[[Queue, rings, fewest edges. ~~ Queue, ghere, sabse kam edges.]]',
 dfs:'[[Stack, deep first, a back edge means a cycle. ~~ Stack, pehle gehra, back edge matlab cycle.]]',
 apps:'[[One search per component. ~~ Har component ki ek search.]]',
 dag:'[[Remove indegree 0, one by one. ~~ Indegree 0 wale ek ek hatao.]]'};
module.exports={mem,sheet:[['Graph basics',[
 ['Degree sum','[[undirected ~~ undirected]]','=sum of degrees = 2m','repr','graphs'],
 ['Adjacency list','[[sparse graphs ~~ sparse graph]]','=space O(n+m)','repr','graphs']]],
 ['Search',[
 ['BFS','[[fewest edges ~~ kam edges]]','=O(n+m), queue','bfs','bfs'],
 ['DFS','[[cycles, structure ~~ cycle, structure]]','=O(n+m), pre and post','dfs','dfs'],
 ['Components','[[how many pieces ~~ kitne tukde]]','=restart from unvisited','apps','apps'],
 ['Topological order','[[prerequisites ~~ prerequisite]]','=DAG only, O(n+m)','dag','dag'],
 ['Longest path in a DAG','[[minimum time ~~ kam se kam waqt]]','=1 + max over in-neighbours','dag','dag']]]],
mistakes:['[[Forgetting to divide the degree sum by 2. ~~ Degree sum ko 2 se bhaag bhoolna.]]','[[Using BFS for weighted shortest paths. ~~ Weighted shortest path ke liye BFS.]]','[[Looking for a topological order in a graph with a cycle. ~~ Cycle wale graph mein topological order dhoondna.]]']};
