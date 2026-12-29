// shared by the quiz files: numbers are computed here, never typed
const bin=(n,w)=>(((n%(1<<w))+(1<<w))%(1<<w)).toString(2).padStart(w,'0');
// minimum sum of products by brute force: returns {terms,literals}
function minSop(n,ones,dc=[]){const imps=[],ok=new Set([...ones,...dc]);
  for(let mask=0;mask<1<<n;mask++)for(let val=0;val<1<<n;val++){if(val&~mask)continue;const cov=[];for(let x=0;x<1<<n;x++)if((x&mask)===val)cov.push(x);
    if(cov.every(x=>ok.has(x))&&cov.some(x=>ones.includes(x)))imps.push({lit:mask.toString(2).split('1').length-1,cov})}
  let best=null;const go=(need,used,lit)=>{if(best&&(used>best.terms||used===best.terms&&lit>=best.literals))return;if(!need.length){best={terms:used,literals:lit};return}
    for(const p of imps)if(p.cov.includes(need[0]))go(need.filter(x=>!p.cov.includes(x)),used+1,lit+p.lit)};
  go(ones,0,0);return best||{terms:0,literals:0}}
module.exports={bin,minSop};
