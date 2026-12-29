// The weeks in reading order. The slug week-N links a chapter to the week wise past questions.
const review=['Review',['cheat','check']];
module.exports=[
{part:'Weeks 1 to 4'},
{slug:'week-1',title:"Week 1: Python recap and efficiency",line:"Values and references, exceptions, classes, and why the choice of method matters.",tex:"O(\\sqrt{n})",ready:{
 desc:"Python data structures and algorithms week 1: Values and references, exceptions, classes, and why the choice of method matters. Notes in English and Hinglish.",
 intro:"[[Short programs about lists and references are the usual traps. ~~ Lists aur references wale chhote programs aam phande hain.]]",
 groups:[['Ideas',["python","copy","errors","oop","efficiency"]],review],
 demos:{"d-alias":"Who else changes?","d-gcd":"Count the steps"},lib:['kit.js','algo.js']}},
{slug:'week-2',title:"Week 2: Analysis, searching and sorting",line:"Big O, binary search, selection, insertion and merge sort, recurrences.",tex:"O(n\\log n)",ready:{
 desc:"Python data structures and algorithms week 2: Big O, binary search, selection, insertion and merge sort, recurrences. Notes in English and Hinglish.",
 intro:"[[The yardstick for the whole course, and the first sorting methods. ~~ Poore course ka paimana, aur pehle sorting tareeke.]]",
 groups:[['Ideas',["analysis","search","selection","insertion","merge","recurrence"]],review],
 demos:{"d-growth":"Which grows faster?","d-bin":"Step through binary search","d-sort":"Watch a sort"},lib:['kit.js','algo.js']}},
{slug:'week-3',title:"Week 3: Quicksort, lists, dictionaries, stacks and queues",line:"Partitioning, stable sorts, linked lists, hashing, stack and queue.",tex:"T(n)=2T(n/2)+n",ready:{
 desc:"Python data structures and algorithms week 3: Partitioning, stable sorts, linked lists, hashing, stack and queue. Notes in English and Hinglish.",
 intro:"[[How the containers you use every day work inside. ~~ Roz use hone wale containers andar se kaise chalte hain.]]",
 groups:[['Ideas',["quick","compare","lists","dicts","stacks"]],review],
 demos:{"d-partition":"Partition around a pivot","d-hash":"Fill a hash table"},lib:['kit.js','algo.js']}},
{slug:'week-4',title:"Week 4: Graphs, BFS, DFS and DAGs",line:"Representations, two ways to explore, topological order and longest path.",tex:"O(n+m)",ready:{
 desc:"Python data structures and algorithms week 4: Representations, two ways to explore, topological order and longest path. Notes in English and Hinglish.",
 intro:"[[Dots and lines that model maps, friendships and prerequisites. ~~ Dots aur lines: map, dosti aur prerequisite ka model.]]",
 groups:[['Ideas',["graphs","bfs","dfs","apps","dag"]],review],
 demos:{"d-search":"BFS against DFS","d-topo":"Order the tasks"},lib:['kit.js','algo.js']}},
{part:'Weeks 5 to 8'},
{slug:'week-5',title:"Week 5: Shortest paths and spanning trees",line:"Dijkstra, Bellman-Ford, Floyd-Warshall, Prim and Kruskal.",tex:"d(v)\\le d(u)+w",ready:{
 desc:"Python data structures and algorithms week 5: Dijkstra, Bellman-Ford, Floyd-Warshall, Prim and Kruskal. Notes in English and Hinglish.",
 intro:"[[The cheapest route and the cheapest network are different questions. ~~ Sabse sasta raasta aur sabse sasta network alag sawaal hain.]]",
 groups:[['Ideas',["dijkstra","negative","floyd","spanning","prim","kruskal"]],review],
 demos:{"d-dij":"Run Dijkstra","d-mst":"Build the cheapest network"},lib:['kit.js','algo.js']}},
{slug:'week-6',title:"Week 6: Union-Find, heaps and search trees",line:"Keeping track of groups, taking the best item first, and searching a tree.",tex:"\\lfloor (i-1)/2\\rfloor",ready:{
 desc:"Python data structures and algorithms week 6: Keeping track of groups, taking the best item first, and searching a tree. Notes in English and Hinglish.",
 intro:"[[These structures make the graph algorithms fast. ~~ Yahi structures graph algorithms ko tez banate hain.]]",
 groups:[['Ideas',["unionfind","heaps","heapuse","bst"]],review],
 demos:{"d-heap":"Work a heap","d-bst":"Build a search tree"},lib:['kit.js','algo.js']}},
{slug:'week-7',title:"Week 7: Balanced trees and greedy algorithms",line:"AVL rotations, interval scheduling, lateness and Huffman codes.",tex:"h=O(\\log n)",ready:{
 desc:"Python data structures and algorithms week 7: AVL rotations, interval scheduling, lateness and Huffman codes. Notes in English and Hinglish.",
 intro:"[[Keep a tree short, and learn when grabbing the best now is safe. ~~ Tree ko chhota rakho, aur seekho ki abhi ka best lena kab safe hai.]]",
 groups:[['Ideas',["avl","interval","lateness","huffman"]],review],
 demos:{"d-avl":"Grow an AVL tree","d-greedy":"Which greedy rule works?","d-huff":"Build a Huffman code"},lib:['kit.js','algo.js']}},
{slug:'week-8',title:"Week 8: Divide and conquer",line:"Inversions, closest pair, fast multiplication, recursion trees and selection.",tex:"T(n)=aT(n/b)+f(n)",ready:{
 desc:"Python data structures and algorithms week 8: Inversions, closest pair, fast multiplication, recursion trees and selection. Notes in English and Hinglish.",
 intro:"[[Cut the problem, solve the parts, combine them cleverly. ~~ Problem kaato, hisse hal karo, hoshiyari se jodo.]]",
 groups:[['Ideas',["inversions","closest","multiply","trees","select"]],review],
 demos:{"d-inv":"Count while merging","d-tree":"Add up a recursion tree"},lib:['kit.js','algo.js']}},
{part:'Weeks 9 to 12'},
{slug:'week-9',title:"Week 9: Dynamic programming",line:"Memoisation, grid paths, subsequences, edit distance and matrix chains.",tex:"P_{i,j}=P_{i-1,j}+P_{i,j-1}",ready:{
 desc:"Python data structures and algorithms week 9: Memoisation, grid paths, subsequences, edit distance and matrix chains. Notes in English and Hinglish.",
 intro:"[[Never solve the same small problem twice. ~~ Wahi chhota problem do baar mat hal karo.]]",
 groups:[['Ideas',["memo","grid","subseq","edit","chain"]],review],
 demos:{"d-grid":"Count paths around holes","d-dp":"Fill the table"},lib:['kit.js','algo.js']}},
{slug:'week-10',title:"Week 10: String matching",line:"Boyer-Moore, Rabin-Karp, Knuth-Morris-Pratt, automata and regular expressions.",tex:"O(n+m)",ready:{
 desc:"Python data structures and algorithms week 10: Boyer-Moore, Rabin-Karp, Knuth-Morris-Pratt, automata and regular expressions. Notes in English and Hinglish.",
 intro:"[[Find a word in a long text without starting over each time. ~~ Lambe text mein shabd dhoondo, har baar shuru se nahi.]]",
 groups:[['Ideas',["naive","boyer","rabin","kmp","automata"]],review],
 demos:{"d-bm":"Jump with Boyer-Moore","d-kmp":"Slide with KMP"},lib:['kit.js','algo.js']}},
{slug:'week-11',title:"Week 11: Linear programming, flows and hard problems",line:"Corner points, augmenting paths, cuts, reductions, P and NP.",tex:"\\max\\ c^{T}x",ready:{
 desc:"Python data structures and algorithms week 11: Corner points, augmenting paths, cuts, reductions, P and NP. Notes in English and Hinglish.",
 intro:"[[Two general machines that solve many problems, and the problems that resist. ~~ Do aam machine jo kai problems hal karti hain, aur jo problems adi rehti hain.]]",
 groups:[['Ideas',["lp","flows","reductions","np"]],review],
 demos:{"d-lp":"Move the objective","d-flow":"Push flow to the sink"},lib:['kit.js','algo.js']}},
{slug:'week-12',title:"Week 12: Course summary",line:"How to choose a method, the costs side by side, and the usual traps.",tex:"O(1)\\subset O(\\log n)\\subset O(n)",ready:{
 desc:"Python data structures and algorithms week 12: How to choose a method, the costs side by side, and the usual traps. Notes in English and Hinglish.",
 intro:"[[One pass over everything, arranged by the question you face. ~~ Sab par ek nazar, sawaal ke hisaab se.]]",
 groups:[['Ideas',["choose","costs","traps"]],review],
 demos:{"d-pick":"Which method?","d-cost":"What does it cost?"},lib:['kit.js','algo.js']}}];
