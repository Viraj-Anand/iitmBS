// one's complement 16-bit checksum, shared by week-6's demo and quiz
function onesComplementSum(words){let sum=0;words.forEach(w=>{sum+=w;if(sum>0xFFFF)sum=(sum&0xFFFF)+1});return sum&0xFFFF}
function checksum(words){return (~onesComplementSum(words))&0xFFFF}
// IPv4 subnetting helpers, shared by week-10's demo and quiz
function ipToInt(ip){return ip.split('.').reduce((a,o)=>((a<<8)>>>0)+parseInt(o,10),0)>>>0}
function intToIp(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join('.')}
function maskFromPrefix(p){return p===0?0:(0xFFFFFFFF<<(32-p))>>>0}
function networkOf(ip,prefix){const m=maskFromPrefix(prefix);return (ipToInt(ip)&m)>>>0}
function broadcastOf(ip,prefix){const m=maskFromPrefix(prefix);return (networkOf(ip,prefix)|(~m>>>0))>>>0}
function sameSubnet(ipA,ipB,prefix){return networkOf(ipA,prefix)===networkOf(ipB,prefix)}
module.exports={onesComplementSum,checksum,ipToInt,intToIp,maskFromPrefix,networkOf,broadcastOf,sameSubnet};

// Dijkstra shortest paths, shared by week-11's demo and quiz
function dijkstra(nodes,edges,src){
  const dist={}; nodes.forEach(n=>dist[n]=Infinity); dist[src]=0;
  const done=new Set();
  const adj={}; nodes.forEach(n=>adj[n]=[]);
  edges.forEach(([u,v,w])=>{adj[u].push([v,w]);adj[v].push([u,w]);});
  while(done.size<nodes.length){
    let best=null,bestD=Infinity;
    nodes.forEach(n=>{if(!done.has(n)&&dist[n]<bestD){bestD=dist[n];best=n;}});
    if(best===null) break;
    done.add(best);
    adj[best].forEach(([v,w])=>{ if(dist[best]+w<dist[v]) dist[v]=dist[best]+w; });
  }
  return dist;
}
module.exports.dijkstra=dijkstra;
