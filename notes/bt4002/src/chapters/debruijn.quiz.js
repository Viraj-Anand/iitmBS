const D=require('../dna.js'),A=require('../asm.js');
module.exports=({group,num,mcq,multiq,nm,mc,multi,r,tbl})=>{
nm('dbgq',[['ATGGCAT',3],['GATTACAGATT',3],['CCGTACCGTA',4],['TTAGGCTTAG',3]],(s,k)=>{const G=D.dnGraph(D.dnKmers(s,k));return{
 q:`<p>How many nodes has the de Bruijn graph of the ${k}-mers of ${s}?</p>`,a:G.V.length,tol:.01,
 w:[[s.length-k+1,'That is the number of edges, one per k-mer.'],[s.length-k+2,'Repeated (k − 1)-mers are one node.']].filter(x=>x[0]!==G.V.length),
 h:'Count the distinct (k − 1)-mers.',s:`<p>The distinct ${k-1}-mers are ${G.V.join(', ')}: ${G.V.length} nodes.</p>`}});
mc('balq','In a directed graph, node X has 3 arrows in and 2 out; node Y has 1 in and 2 out; every other node is balanced, and the graph is connected. What exists?',
[['An Eulerian path from Y to X',1,'Right. Nearly balanced: start at the extra out, end at the extra in.'],['An Eulerian cycle',0,'A cycle needs every node balanced.'],['An Eulerian path from X to Y',0,'The start needs one more out than in.'],['No Eulerian path',0,'Two nodes off by one in opposite directions is allowed.']],
'Which node has an extra arrow out?','Y has one more out than in, X one more in than out: an Eulerian path from Y to X.');

group('Compute');
num('Edges in a de Bruijn graph','edges',[['ACGTACGTTG',3],['GGCATTCAGG',4],['TTTTTTTT',3]],(s,k)=>({q:`<p>How many edges has the de Bruijn graph built from all k-mers of ${s}, with $k=${k}$, counting repeats?</p>`,a:s.length-k+1,tol:.01,w:[[D.dnGraph(D.dnKmers(s,k)).V.length,'That is the number of nodes.'],[s.length-k,'There are n − k + 1 k-mers.']].filter(x=>x[0]!==s.length-k+1),h:'One edge per k-mer.',s:`<p>$${s.length}-${k}+1=${s.length-k+1}$ edges.</p>`}));
num('Out of balance','theorem',[['ATCGATCAGTCA'],['GCATTACGGATTC'],['TTACGTACGTT']],s=>{const d=A.asBal(D.dnGraph(D.dnKmers(s,3)).E),n=Object.keys(d).filter(v=>d[v].i!==d[v].o).length;return{q:`<p>In the de Bruijn graph of the 3-mers of ${s}, how many nodes are not balanced?</p>`,a:n,tol:.01,w:[[0,'A linear sequence leaves its first and last (k − 1)-mers out of balance, unless they are the same.']].filter(x=>x[0]!==n),h:'Only the start and end can be off.',s:`<p>${Object.keys(d).filter(v=>d[v].i!==d[v].o).join(' and ')||'none'}: ${n}.</p>`}});

group('Understand');
multiq('Eulerian cycles','theorem','Which degrees are possible for every node of an undirected graph with an Eulerian cycle?',[['2',1],['4',1],['1234567890',1],['3',0],['1',0]],'Each visit enters and leaves.','A cycle enters and leaves each node the same number of times, so every degree is even.');
mcq('Why de Bruijn','idea','Why is the de Bruijn graph better than the overlap graph for short reads?',
[['Finding a path through every edge is fast; through every node is not',1,'Right. Euler paths take linear time.'],['It has more nodes',0,'It usually has fewer.'],['It removes all repeats',0,'Repeats still give several paths.'],['It needs longer reads',0,'It works with short reads.']],
'Compare the two path problems.','An Eulerian path is found in time proportional to the number of edges; no fast algorithm is known for Hamiltonian paths.');
mcq('Raising k','many','What usually happens to the number of strings that fit the reads when k is raised?',
[['It falls, because fewer (k − 1)-mers repeat',1,'Right.'],['It rises',0,'Longer words repeat less often.'],['It stays the same',0,'It depends on repeats shorter than k.'],['It becomes zero',0,'The original always fits.']],
'What makes a node branch?','Branching comes from repeated (k − 1)-mers; longer k-mers repeat less, so fewer walks fit.');
// worked problems: the same kind with a twist
const Z=require('../dna.js');
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`.replace('<p></p>',''),a,w,h,s:`<p>${s}.</p>`,...(tol?{tol}:{})});
nm('p_nodes',[['GATTGATT',3],['CCATCCA',3],['AACAACT',4]],(s,k)=>{const g=Z.dnGraph(Z.dnKmers(s,k));return pz(`Build the de Bruijn graph of ${s} with words of length $${k}$. What is its average degree, counting both directions?`,2*g.E.length/g.V.length,[[g.E.length/g.V.length,'Each edge has two ends.'],[2*g.E.length/(g.E.length+1),'Equal nodes are one node.']],'Two times the edges, divided by the nodes.',`$${g.E.length}$ edges, nodes ${g.V.join(', ')}: $${r(2*g.E.length/g.V.length)}$`,.02)});
mc('p_possible','In a connected graph every node has as many edges out as in. What follows?',[['There is a round trip over every edge, and it can start anywhere',1,'Right. An Eulerian cycle.'],['There is no walk over every edge',0,'Balance is exactly what is needed.'],['There is a walk, but only from one certain node',0,'In a cycle every node can be the start.'],['There is a path that visits every node once',0,'That is another question.']],'No node has an edge left over.','If exactly one node has one more out and one node one more in, there is a walk, but no round trip.');
mc('p_undirected','An undirected connected graph has the degrees 3, 3, 3, 3. Is there a walk over every edge?',[['No, four nodes have an odd degree',1,'Right. At most two are allowed.'],['Yes, all degrees are equal',0,'Equal is not enough. They would have to be even.'],['Yes, but only as a round trip',0,'A round trip needs even degrees.'],['Yes, starting at any node',0,'Each odd node must be a start or an end.']],'Count the odd nodes.','A node with an odd degree can only be the beginning or the end of the walk.');
mc('p_easier','Why does an assembler use de Bruijn graphs for short reads?',[['A walk over every edge can be found quickly',1,'Right.'],['Repeats disappear in them',0,'Repeats still create several solutions.'],['They need no reads',0,'They are built from the reads.'],['They have a node for every read, which is simple',0,'Nodes are parts of words. Reads do not appear at all.']],'What is the effort for each kind of graph?','The effort grows with the number of edges, and reads need not be compared with each other.');
};
