/* algorithms used both by the demos (in the page) and by the questions (at build time) */
const A={
 set:s=>[...new Set(s)].sort().join(''),
 sub:(a,b)=>[...a].every(x=>b.includes(x)),
 fds:s=>s.split(',').map(f=>f.split('>')),
 closure(x,F){let c=A.set(x),more=true;const used=[];while(more){more=false;for(const[l,r]of F)if(A.sub(l,c)&&!A.sub(r,c)){c=A.set(c+r);used.push([l,r,c]);more=true}}return{c,used}},
 subsets(R){const out=[];for(let m=1;m<1<<R.length;m++)out.push([...R].filter((_,i)=>m>>i&1).join(''));return out.sort((a,b)=>a.length-b.length||a.localeCompare(b))},
 superkeys:(R,F)=>A.subsets(R).filter(s=>A.closure(s,F).c.length===R.length),
 keys(R,F){const sk=A.superkeys(R,F);return sk.filter(k=>!sk.some(o=>o!==k&&A.sub(o,k)))},
 /* every non trivial FD X > a that holds, tested against the normal forms */
 nf(R,F){const K=A.keys(R,F),prime=A.set(K.join('')),bad={2:[],3:[],b:[]};
  for(const[l,r]of F)for(const a of r){if(l.includes(a))continue;const sk=A.closure(l,F).c.length===R.length;if(sk)continue;bad.b.push(l+'>'+a);if(!prime.includes(a)){bad[3].push(l+'>'+a);if(K.some(k=>A.sub(l,k)&&l.length<k.length))bad[2].push(l+'>'+a)}}
  return{K,prime,bad,form:bad[2].length?'1NF':bad[3].length?'2NF':bad.b.length?'3NF':'BCNF'}},
 /* the projection of F on the attributes S, and whether every FD of F still follows */
 project(F,S){return A.subsets(S).map(x=>[x,[...A.closure(x,F).c].filter(a=>S.includes(a)&&!x.includes(a)).join('')]).filter(f=>f[1])},
 split(R,F,parts){const G=parts.flatMap(p=>A.project(F,p));const lost=F.filter(([l,r])=>!A.sub(r,A.closure(l,G).c));
  let lossless=null;if(parts.length===2){const c=[...parts[0]].filter(a=>parts[1].includes(a)).join('');const cl=c?A.closure(c,F).c:'';lossless=!!c&&(A.sub(parts[0],cl)||A.sub(parts[1],cl))}
  return{lost,lossless}},
 /* page replacement: policy lru, mru or fifo */
 pages(ref,n,pol){let mem=[],hits=0;const log=[],used={},born={};ref.forEach((p,t)=>{let out=null;const hit=mem.includes(p);if(hit)hits++;else{if(mem.length===n){const key=pol==='fifo'?born:used;const v=mem.reduce((a,b)=>(pol==='mru'?key[b]>key[a]:key[b]<key[a])?b:a);out=v;mem[mem.indexOf(v)]=p}else mem.push(p);born[p]=t}used[p]=t;log.push({p,hit,out,mem:[...mem]})});return{hits,miss:ref.length-hits,log}},
 /* schedules written as 'r1A w2A': edges of the precedence graph */
 ops:s=>s.trim().split(/\s+/).map(o=>({k:o[0],t:o.slice(1,-1),x:o.slice(-1)})),
 prec(s){const o=A.ops(s),E={};o.forEach((a,i)=>o.slice(i+1).forEach(b=>{if(a.t!==b.t&&a.x===b.x&&(a.k==='w'||b.k==='w'))E[a.t+'>'+b.t]=1}));const edges=Object.keys(E).map(e=>e.split('>')),T=[...new Set(o.map(a=>a.t))].sort(),left=[...T],order=[];let moved=true;
  while(moved){moved=false;for(const t of left)if(!edges.some(([a,b])=>b===t&&left.includes(a))){order.push(t);left.splice(left.indexOf(t),1);moved=true;break}}
  return{edges,T,order:left.length?null:order}},
 /* B+ tree with at most n-1 keys in a node (order n). insert keys one by one */
 bpt(keys,n){let root={leaf:true,k:[]};const ins=(node,key)=>{if(node.leaf){node.k.push(key);node.k.sort((a,b)=>a-b);if(node.k.length<n)return null;const m=Math.ceil(node.k.length/2),r={leaf:true,k:node.k.splice(m)};return[r.k[0],r]}
   let i=0;while(i<node.k.length&&key>=node.k[i])i++;const up=ins(node.c[i],key);if(!up)return null;node.k.splice(i,0,up[0]);node.c.splice(i+1,0,up[1]);if(node.c.length<=n)return null;
   const m=Math.floor(node.k.length/2),mid=node.k[m],r={leaf:false,k:node.k.splice(m+1),c:node.c.splice(m+1)};node.k.pop();return[mid,r]};
  keys.forEach(x=>{const up=ins(root,x);if(up)root={leaf:false,k:[up[0]],c:[root,up[1]]}});
  const levels=[];let L=[root];while(L.length){levels.push(L.map(z=>z.k));L=L.flatMap(z=>z.leaf?[]:z.c)}return{levels,nodes:levels.reduce((t,l)=>t+l.length,0),height:levels.length}},
 bst(keys){let root=null,h=0;const D=[];keys.forEach(v=>{let p=root,d=0,par=null;while(p){par=p;p=v<p.v?p.l:p.r;d++}const n={v};if(!par)root=n;else par[v<par.v?'l':'r']=n;(D[d]=D[d]||[]).push({v,par:par?par.v:null,side:par?(v<par.v?'L':'R'):''});h=Math.max(h,d)});return{levels:D,height:h}},
 /* disk access in ms: seek in ms, rpm, block in KB, rate in MB per second */
 disk:(seek,rpm,kb,rate)=>{const rot=60000/rpm/2,xfer=kb/1024/rate*1000;return{rot,xfer,t:seek+rot+xfer}},
 raid:(level,n,size)=>({0:n*size,1:n*size/2,5:(n-1)*size,6:(n-2)*size,10:n*size/2})[level],
 /* block nested loop join, worst case memory: outer br blocks, inner bs blocks */
 bnl:(br,bs)=>({t:br*bs+br,s:2*br}),
 nl:(nr,br,bs)=>({t:nr*bs+br,s:nr+br})
};
if(typeof module!=='undefined'&&module.exports)module.exports=A;
