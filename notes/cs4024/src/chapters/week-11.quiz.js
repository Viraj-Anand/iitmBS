const {dijkstra}=require('../q.js');
module.exports=({group,num,mc})=>{
mc('dijkstra','[[Dijkstra\'s algorithm, at each step, picks... ~~ Dijkstra ka algorithm, har step par, chunta hai...]]',[
 ['the not-yet-final node with the smallest tentative distance',1,'Right: that node\u2019s distance is now guaranteed final, since all weights are non-negative.'],
 ['any unvisited node at random',0,'It specifically picks the minimum-distance one, not a random one.'],
 ['the node with the most edges',0,'Degree does not matter here, only tentative distance does.'],
 ['the source node again',0,'The source is finalized first, with distance 0, then the algorithm moves on.']],
 '[[Why does the minimum-distance pick guarantee correctness? ~~ Minimum-distance pick kyun correctness guarantee karta hai?]]','[[Because weights are non-negative, no shorter path through an unfinished node could beat it. ~~ Kyunki weights non-negative hain, kisi unfinished node se koi chhota path isse behtar nahi ho sakta.]]');
group('[[Running Dijkstra ~~ Dijkstra chalana]]');
num('Shortest distance from the source','dijkstra',[['D'],['E'],['B']],target=>{
  const nodes=['A','B','C','D','E'];
  const edges=[['A','B',4],['A','C',2],['C','B',1],['B','D',5],['C','D',8],['D','E',3],['C','E',10]];
  const dist=dijkstra(nodes,edges,'A');
  return{q:`[[In the graph from the demo above (A-B:4, A-C:2, C-B:1, B-D:5, C-D:8, D-E:3, C-E:10), what is the shortest distance from A to ${target}? ~~ Upar wale demo ke graph mein (A-B:4, A-C:2, C-B:1, B-D:5, C-D:8, D-E:3, C-E:10), A se ${target} tak shortest distance kya hai?]]`,a:dist[target],
  w:[],h:'[[Run Dijkstra from A, or try a few paths by hand and take the minimum. ~~ A se Dijkstra chalao, ya haath se kuch paths try karke minimum lo.]]',s:`<p>Shortest distance A to ${target} = ${dist[target]}.</p>`};
});
mc('nat','[[NAT lets many private hosts share one public IP mainly because... ~~ NAT kayi private hosts ko ek public IP share karne deta hai mukhya roop se kyunki...]]',[
 ['the translation table keys mappings by port as well as address',1,'Right: this is why NAT is also called port address translation (PAT).'],
 ['private addresses are automatically unique on the internet',0,'Private addresses like 192.168.x.x are reused by countless networks; they only need to be unique locally.'],
 ['every host gets its own public IP temporarily',0,'That is not how basic NAT/PAT works - one public IP is shared, distinguished by port.'],
 ['it encrypts all outgoing traffic',0,'NAT is about address/port translation, not encryption.']],
 '[[What makes each mapping unique? ~~ Har mapping ko unique kya banata hai?]]','[[The combination of a fresh public port per connection, not the shared public IP alone. ~~ Har connection ke liye naya public port, sirf shared public IP nahi.]]');
};
