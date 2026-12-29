// The weeks in reading order. A week with `ready` needs chapters/<slug>.html, .js, .quiz.js and .sheet.js. The slug week-N links it to the week wise past questions.
const review=['Review',['cheat','check']];
const W=(n,title,line,tex,groups,demos)=>({slug:'week-'+n,title:`Week ${n}: ${title}`,line,tex,ready:{desc:`Mathematics for Data Science I week ${n} in English and Hinglish: ${line}`,intro:'',groups:[...groups,review],demos,lib:['kit.js']}});
const L=[
{part:'Quiz 1: weeks 1 to 4'},
W(1,'Sets, relations and functions','Number systems, sets, counting, relations, one-one and onto.','f:A\\to B',[['Sets',['numbers','sets','venn']],['Relations and functions',['relations','functions']]],{'d-rel':'Test a relation','d-map':'One-one or onto?'}),
W(2,'Lines in the plane','Slope, forms of a line, parallel and perpendicular lines, distance and best fit.','y=mx+c',[['Points',['points','distance']],['Lines',['lines','pairs','fit']]],{'d-line':'Move two points','d-sse':'Fit a line'}),
W(3,'Quadratic functions','Parabolas, vertex, maxima and minima, roots and the discriminant.','ax^2+bx+c',[['The parabola',['shape','vertex']],['Equations',['roots','slope']]],{'d-quad':'Shape the parabola','d-mistake':'Two students, one equation'}),
W(4,'Polynomials','Building polynomials, zeros and multiplicity, turning points, end behaviour and division.','(x-1)^2(x+2)',[['Building',['poly','divide']],['Graphs',['zeros','ends']]],{'d-roots':'Zeros and multiplicity','d-div':'Long division, step by step'}),
{part:'Quiz 2: weeks 5 to 8'},
W(5,'Exponential, composite and inverse functions','Line tests, domains, composition, inverses and growth.','(f\\circ g)(x)',[['Functions',['tests','compose','inverse']],['Growth',['exponential']]],{'d-comp':'Two machines in a row','d-inv':'Mirror in the line y = x'}),
W(6,'Logarithmic functions','Laws of logarithms, domains, graphs and equations.','\\log_b x',[['Logarithms',['meaning','laws','graph']],['Equations',['equations']]],{'d-log':'Base and graph','d-check':'Which roots survive?'}),
W(7,'Sequences, limits and continuity','Limits of sequences and functions, one-sided limits and continuity.','\\lim_{n\\to\\infty}a_n',[['Sequences',['sequences','rules']],['Functions',['limits','continuity']]],{'d-seq':'Watch a sequence','d-cont':'Glue two pieces'}),
W(8,'Derivatives, maxima and minima','Differentiability, rules, tangents, approximation and critical points.',"f'(x)",[['Derivatives',['differentiable','rules']],['Using them',['tangent','extrema']]],{'d-tan':'Secant becomes tangent','d-ext':'Find the peaks and valleys'}),
{part:'End term: weeks 9 to 12'},
W(9,'Integrals and area','Riemann sums, definite integrals and the fundamental theorem.','\\int_a^b f',[['Area',['riemann','definite']],['The link',['theorem','between']]],{'d-riem':'Stack rectangles','d-acc':'Area so far'}),
W(10,'Graphs, BFS, DFS and DAGs','Graph language, adjacency matrix, search, independent sets, colouring and topological order.','G=(V,E)',[['Graphs',['graphs','matrix']],['Search and structure',['search','sets','dag']]],{'d-search':'BFS and DFS step by step','d-topo':'Order the tasks'}),
W(11,'Shortest paths and spanning trees','Dijkstra, Bellman-Ford, Floyd-Warshall, longest paths, Prim and Kruskal.','\\min\\sum w(e)',[['Paths',['dijkstra','negative','longest']],['Trees',['mst']]],{'d-dij':'Run Dijkstra','d-mst':'Grow a spanning tree'}),
W(12,'Revision','One map of the course and mixed practice.','\\Sigma',[['Looking back',['plan','traps']]],{'d-sort':'Which tool?','d-mix':'True or false'}),
];
const I={
1:['[[Data comes in collections, and rules connect one collection to another. This week gives the words: sets, relations and functions. ~~ Data collections mein aata hai, aur rules ek collection ko doosre se jodte hain. Is week mein uske shabd milenge: sets, relations aur functions.]]'],
2:['[[A straight line is the simplest model of how one quantity follows another. ~~ Seedhi line sabse saada model hai ki ek quantity doosri ke saath kaise chalti hai.]]'],
3:['[[Add a square term and the line bends into a parabola with one highest or lowest point. ~~ Square term jodo aur line mud kar parabola ban jaati hai, jisme ek sabse ooncha ya sabse neecha point hota hai.]]'],
4:['[[With higher powers a curve can turn many times. Its zeros tell most of the story. ~~ Badi powers ke saath curve kai baar mud sakta hai. Uske zeros zyada kahani bata dete hain.]]'],
5:['[[Feed one function into another, run a function backwards, and meet growth that multiplies. ~~ Ek function ka output doosre mein daalo, function ko ulta chalao, aur guna hone wali growth se milo.]]'],
6:['[[A logarithm asks: which power gives this number? ~~ Logarithm poochta hai: kaunsi power se ye number banega?]]'],
7:['[[What does a list of numbers, or a function, approach? This idea carries all of calculus. ~~ Numbers ki list ya function kis taraf badhta hai? Poora calculus isi idea par tika hai.]]'],
8:['[[The derivative is the slope at a single point. It finds peaks and valleys. ~~ Derivative ek hi point par slope hai. Isse peaks aur valleys milte hain.]]'],
9:['[[An integral adds up very many thin pieces, and it turns out to undo differentiation. ~~ Integral bahut saare patle tukdon ko jodta hai, aur ye differentiation ko ulta karta hai.]]'],
10:['[[Dots and links can describe roads, friendships and course prerequisites. ~~ Dots aur links se sadak, dosti aur course prerequisites sab bayaan ho sakte hain.]]'],
11:['[[Now the links carry costs. Find the cheapest route, and the cheapest way to connect everything. ~~ Ab links par cost hai. Sabse sasta raasta, aur sabko jodne ka sabse sasta tareeka dhoondo.]]'],
12:['[[No new theory. Choose the right tool for each question. ~~ Koi nayi theory nahi. Har sawaal ke liye sahi tool chuno.]]']};
L.filter(c=>c.ready).forEach(c=>c.ready.intro=I[c.slug.slice(5)][0]);
module.exports=L;
