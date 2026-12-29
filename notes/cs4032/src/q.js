// three-address code generation for an expression tree, shared by week-7's demo and quiz
// tree: a leaf string (variable/number), or ['op', left, right]
function genTAC(tree){
  let n=0;
  const code=[];
  function walk(t){
    if(typeof t==='string') return t;
    const [op,l,r]=t;
    const lp=walk(l), rp=walk(r);
    const t_=`t${++n}`;
    code.push(`${t_} = ${lp} ${op} ${rp}`);
    return t_;
  }
  const place=walk(tree);
  return {code,place};
}
module.exports={genTAC};

function showTree(t){
  if(typeof t==='string') return t;
  const [op,l,r]=t;
  return '('+showTree(l)+' '+op+' '+showTree(r)+')';
}
module.exports.showTree=showTree;

// liveness analysis over a basic block, shared by week-10's demo and quiz
// block: [{def:[v,...], use:[v,...]}, ...] in program order; liveOutFinal: Set-like array live after the last instruction
function liveness(block,liveOutFinal){
  const n=block.length;
  const liveOut=new Array(n), liveIn=new Array(n);
  let out=new Set(liveOutFinal);
  for(let i=n-1;i>=0;i--){
    liveOut[i]=new Set(out);
    const def=new Set(block[i].def), use=block[i].use;
    const in_=new Set(use);
    out.forEach(v=>{ if(!def.has(v)) in_.add(v); });
    liveIn[i]=in_;
    out=in_;
  }
  return {liveIn:liveIn.map(s=>[...s].sort()),liveOut:liveOut.map(s=>[...s].sort())};
}
module.exports.liveness=liveness;
