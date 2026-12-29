module.exports=({group,num,mc})=>{
mc('codegen','[[Two temporaries can safely share the same register when... ~~ Do temporaries ek hi register safely share kar sakte hain jab...]]',[
 ['they are never simultaneously live',1,'Right: if their live ranges never overlap, one\'s value can be gone before the other needs the register.'],
 ['they have the same name',0,'Names are arbitrary; what matters is whether their live ranges overlap in time.'],
 ['they are both used in the same basic block',0,'Being in the same block does not prevent overlap - it is about whether their live ranges actually intersect.'],
 ['the compiler always has enough registers for every value',0,'Registers are limited; some values will have to share or be spilled.']],
 '[[What happens if they ARE simultaneously live? ~~ Agar wo ek saath live HAIN to kya hota hai?]]','[[They must go in different registers - putting them in the same one would corrupt one of them. ~~ Unhe alag registers mein jaana padega - ek hi register mein dalne se ek corrupt ho jaayega.]]');
group('[[Working with an interference graph ~~ Interference graph ke saath kaam]]');
num('Minimum registers needed','codegen',[[[[0,1],[0,2],[1,3],[2,3]]],[[[0,2],[0,2],[0,2]]],[[[0,1],[1,2],[2,3]]]],ranges=>{
  function overlap(a,b){return a[0]<b[1]&&b[0]<a[1];}
  const n=ranges.length;
  const adj=Array.from({length:n},()=>new Set());
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(overlap(ranges[i],ranges[j])){adj[i].add(j);adj[j].add(i);}
  // greedy coloring, then report chromatic-ish count found (sufficient for these simple graphs)
  const color=new Array(n).fill(-1);
  for(let i=0;i<n;i++){const used=new Set([...adj[i]].map(j=>color[j]).filter(c=>c!==undefined&&c>=0));let c=0;while(used.has(c))c++;color[i]=c;}
  const regs=Math.max(...color)+1;
  return{q:`[[${n} temporaries have these live ranges (as [start,end)): ${ranges.map(r=>'['+r[0]+','+r[1]+')').join(', ')}. What is the minimum number of registers needed (no two simultaneously-live temporaries sharing one)? ~~ ${n} temporaries ki live ranges hain ([start,end) ke roop mein): ${ranges.map(r=>'['+r[0]+','+r[1]+')').join(', ')}. Kam se kam kitne registers chahiye (koi do ek-saath-live temporaries ek register share na karein)?]]`,a:regs,
  w:[],h:'[[Draw the interference graph (an edge between any two overlapping ranges) and try to color it with as few colors as possible. ~~ Interference graph banao (do overlapping ranges ke beech edge) aur jitne kam colors se ho sake use color karo.]]',s:`<p>${regs} register(s) suffice here.</p>`};
});
};
