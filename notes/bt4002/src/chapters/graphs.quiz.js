const N=require('../net.js');
module.exports=({group,num,mcq,multiq,nm,mc,multi,r,tbl})=>{

mc('dirq','A gene regulatory network is drawn with arrows from regulator to target. Which kind of graph is it?',
[['Directed, because switching on is not mutual',1,'Right. Each edge has a direction.'],
 ['Undirected, because genes interact',0,'Interaction between proteins is mutual; regulation is not.'],
 ['Bipartite, because there are regulators and targets',0,'A regulator can itself be a target, so the nodes are not two separate kinds.'],
 ['Weighted, because some regulation is strong',0,'It may be weighted as well, but the arrows make it directed.']],
'Does an edge from A to B imply an edge from B to A?',
'Regulation goes one way, so the edges are directed, and every gene has an in-degree (its regulators) and an out-degree (its targets).');

nm('matq',[[[[0,1,1,0],[0,0,1,1],[0,0,0,1],[1,0,0,0]],2],[[[0,1,0,1],[1,0,1,1],[0,0,0,1],[0,0,1,0]],3],[[[0,0,1,1],[1,0,1,0],[0,1,0,1],[0,0,1,0]],2]],(A,j)=>{
 const ind=A.reduce((s,row)=>s+row[j],0),outd=A[j].reduce((s,x)=>s+x,0);return{
 q:`<p>A directed graph has this adjacency matrix, with $a_{ij}=1$ for an edge from row $i$ to column $j$.</p>${tbl(['','N1','N2','N3','N4'],A.map((row,i)=>['N'+(i+1),...row]))}<p>What is the in-degree of N${j+1}?</p>`,
 a:ind,tol:.1,
 w:[[outd,'That is the row sum, the out-degree.'],[ind+outd,'That is the total degree.'],[A.length,'That counts all nodes.']],
 h:'Edges into a node arrive in its column.',
 s:`<p>The column of N${j+1} holds ${A.map(row=>row[j]).join(', ')}, so the in-degree is ${ind}. Its row sums to ${outd}, the out-degree.</p>`}});

nm('clusq',[[5,4],[4,2],[6,9],[3,3]],(k,e)=>({
 q:`<p>A node has ${k} neighbours, and ${e} of the pairs among them are joined by an edge. What is its clustering coefficient? Give three decimal places.</p>`,
 a:+(e/(k*(k-1)/2)).toFixed(3),tol:.002,
 w:[[+(e/(k*(k-1))).toFixed(3),'Each pair is counted once: divide by k(k−1)/2.'],[+(e/k).toFixed(3),'Divide by the number of possible pairs, not the number of neighbours.'],[+(2*e/(k*k)).toFixed(3),'The possible pairs are k(k−1)/2, not k²/2.']],
 h:'How many pairs can be formed from the neighbours?',
 s:`<p>${k} neighbours form $${k}\\cdot${k-1}/2=${k*(k-1)/2}$ pairs, and $${e}/${k*(k-1)/2}=${r(e/(k*(k-1)/2),3)}$.</p>`}));

nm('pathq',[[[[0,1],[1,2],[2,3],[3,4]],'a path of five nodes'],[[[0,1],[0,2],[0,3],[0,4]],'a star of five nodes'],[[[0,1],[1,2],[2,3],[3,0]],'a ring of four nodes']],(E,nm2)=>{
 const g=N.ngBuild(E.map(e=>[''+e[0],''+e[1]])),L=N.ngCPL(g),d=N.ngDiameter(g);return{
 q:`<p>What is the characteristic path length of ${nm2}? Give three decimal places.</p>`,
 a:+L.toFixed(3),tol:.002,
 w:[[d,'That is the diameter, the longest of the distances.'],[+(L*2).toFixed(3),'Each pair is counted once, not twice.'],[+N.ngAvgDeg(g).toFixed(3),'That is the average degree.']],
 h:'List the distance for every pair, then average.',
 s:`<p>There are ${g.n*(g.n-1)/2} pairs, and their distances average to ${r(L,3)}. The diameter is ${d}.</p>`}});

group('Compute');
num('Average degree and density','degree',[[8,10],[20,19],[100,250],[15,105]],(n,m)=>({
 q:`<p>An undirected graph has ${n} nodes and ${m} edges. What is its density? Give four decimal places.</p>`,
 a:+(2*m/(n*(n-1))).toFixed(4),tol:.0006,
 w:[[+(m/(n*(n-1))).toFixed(4),'Each edge joins a pair: use 2m over n(n−1).'],[+(2*m/n).toFixed(4),'That is the average degree.'],[+(m/(n*n)).toFixed(4),'There are n(n−1)/2 possible pairs, not n².']],
 h:'Edges present over pairs possible.',
 s:`<p>$\\tfrac{2\\cdot${m}}{${n}\\cdot${n-1}}=${r(2*m/(n*(n-1)),4)}$.</p>`}));

num('A star','degree',[[1000],[50],[201]],n=>({
 q:`<p>A star has one hub joined to every other node and no other edges. With ${n} nodes, what is its average degree? Give three decimal places.</p>`,
 a:+(2*(n-1)/n).toFixed(3),tol:.002,
 w:[[n-1,'That is the hub alone.'],[1,'Leaves have degree 1, but the hub raises the average.'],[+((n-1)/n).toFixed(3),'Each edge counts at both ends.']],
 h:'How many edges does the star have?',
 s:`<p>${n-1} edges, so $\\langle k\\rangle=2\\cdot${n-1}/${n}=${r(2*(n-1)/n,3)}$.</p>`}));

num('Matrix size','cost',[[20000,8],[5000,4],[60000,1]],(n,b)=>({
 q:`<p>A dense adjacency matrix for ${n.toLocaleString('en-GB')} nodes stores ${b} byte${b>1?'s':''} per cell. How many gigabytes is that? One gigabyte is $10^9$ bytes.</p>`,
 a:+(n*n*b/1e9).toFixed(3),tol:.02,
 w:[[+(n*b/1e9).toFixed(3),'A matrix has n² cells, not n.'],[+(n*(n-1)/2*b/1e9).toFixed(3),'A dense matrix stores every cell, both triangles.'],[+(n*n/1e9).toFixed(3),'You left out the bytes per cell.']],
 h:'n rows times n columns times the bytes for each cell.',
 s:`<p>$${n}^2\\cdot${b}/10^9=${r(n*n*b/1e9,2)}$ gigabytes.</p>`}));

group('Understand');
multiq('Node or network','which','Which of these are properties of a single node?',
[['Clustering coefficient',1],['Betweenness centrality',1],['Degree',1],['Degree distribution',0],['Characteristic path length',0],['Density',0]],
'Does it give one number per node, or one number for the whole graph?',
'Degree, clustering and the centralities are one number per node. Distribution, path length and density describe the whole network.');

mcq('Upper triangle','forms','For which networks does the upper triangle of the adjacency matrix hold all the information?',
[['Undirected ones, weighted or not',1,'Right. The matrix is symmetric.'],
 ['Directed ones, because rows hold the outgoing edges',0,'For a directed graph the lower triangle holds different edges.'],
 ['Only unweighted ones',0,'Weights are symmetric too in an undirected graph.'],
 ['None: both triangles are always needed',0,'Symmetry makes one triangle redundant.']],
'When is $a_{ij}$ guaranteed to equal $a_{ji}$?',
'In an undirected graph $a_{ij}=a_{ji}$, so one triangle repeats the other. This holds for weighted and bipartite undirected graphs alike.');

mcq('A complete graph','clus','What is the average clustering coefficient of a complete graph on 15 nodes?',
[['1',1,'Right. Every pair of neighbours is joined.'],['0',0,'That would be a star or a tree.'],['0.15',0,'Clustering does not depend on the number of nodes here.'],['0.5',0,'Every possible edge is present, not half.']],
'In a complete graph, is any pair of nodes left unjoined?',
'Every node is joined to every other, so every pair of neighbours is joined and each coefficient is 1.');

mcq('A library quirk','real','In NetworkX, G = nx.Graph() then G.add_edges_from([(1,2),(2,1),(1,1),(2,2)]). Which edges does G hold?',
[['(1,2), (1,1) and (2,2)',1,'Right. The duplicate merges; self-loops are kept.'],
 ['(1,2) only',0,'Self-loops are allowed in a Graph.'],
 ['All four',0,'In an undirected graph (1,2) and (2,1) are the same edge.'],
 ['(1,2) and (2,1)',0,'Those are one edge, and the loops are kept.']],
'Is (2,1) a different edge from (1,2) in an undirected graph?',
'An undirected graph stores one edge per pair, so (2,1) adds nothing. Self-loops are kept, and they count twice towards the degree of their node.');
// worked problems: the same kind with a twist
const Z=require('../net.js');
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`.replace('<p></p>',''),a,w,h,s:`<p>${s}.</p>`,...(tol?{tol}:{})});
nm('p_basic',[[9,12],[14,30],[25,40]],(n,m)=>pz(`An undirected network has $${n}$ nodes and $${m}$ edges. How many edges are missing until it is complete?`,n*(n-1)/2-m,[[n*(n-1)-m,'Each pair has only one edge.'],[n*(n-1)/2,'Take off the edges that exist.']],'All pairs minus the edges.',`$${n}\\cdot${n-1}/2-${m}=${n*(n-1)/2-m}$`,.1));
nm('p_cluster',[[6,1,3],[5,1,4],[4,1,2]],(k,a,c)=>{const e=c*(c-1)/2;return pz(`A node has $${k}$ neighbours. $${c}$ of them are all linked to each other, the others have no links among the neighbours. What is its clustering coefficient?`,e/(k*(k-1)/2),[[e/(k*(k-1)),'There are k(k−1)/2 possible edges.'],[c/k,'Count edges, not nodes.']],'Edges among the neighbours, divided by the possible ones.',`$${e}/${k*(k-1)/2}=${r(e/(k*(k-1)/2))}$`,.006)});
nm('p_far',[[4],[5],[6]],n=>{const g=Z.ngBuild(Array.from({length:n-1},(_,i)=>[i,i+1]));return pz(`$${n}$ nodes stand in a row, each linked to the next. What is the characteristic path length?`,Z.ngCPL(g),[[n-1,'That is the diameter.'],[(n-1)/2,'Average over all pairs, not only from the end.']],'Add the distances of all pairs.',`The sum is $${n*(n*n-1)/6}$ over $${n*(n-1)/2}$ pairs: $${r(Z.ngCPL(g),2)}$`,.01)});
nm('p_less',[[15,45,7,5],[12,30,6,6],[30,80,10,4]],(n,m,a,b)=>{const v=2*(m-a-b+1)/(n-2);return pz(`A network has $${n}$ nodes and $${m}$ edges. Two linked nodes with degrees $${a}$ and $${b}$ are removed. What is the new average degree?`,v,[[2*(m-a-b)/(n-2),'The edge between them goes only once.'],[2*(m-a-b+1)/n,'There are two nodes fewer.']],'New edges, new nodes.',`$2\\cdot${m-a-b+1}/${n-2}=${r(v,2)}$`,.01)});
nm('p_two',[[5,8,20],[10,30,60],[4,4,12]],(a,b,m)=>pz(`A bipartite network has groups of $${a}$ and $${b}$ nodes and $${m}$ edges. What share of all edges that are <em>possible in a bipartite network</em> exists?`,m/(a*b),[[2*m/((a+b)*(a+b-1)),'Edges inside a group are not possible.']],'Each node of one group with each of the other.',`$${m}/(${a}\\cdot${b})=${r(m/(a*b))}$`,.006));
nm('p_paths',[[5],[8],[10]],n=>pz(`How many triangles does a complete network of $${n}$ nodes contain?`,n*(n-1)*(n-2)/6,[[n*(n-1)*(n-2),'The order of the three nodes does not matter.'],[n*(n-1)/2,'That is the number of edges.']],'Choose three nodes.',`$\\tbinom{${n}}3=${n*(n-1)*(n-2)/6}$`,.1));
};
