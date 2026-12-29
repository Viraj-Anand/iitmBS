// shared by week-7's quiz: simple schedulers, all processes arriving at time 0, so numbers are computed and never typed by hand
function simFCFS(bursts){let t=0;const wait=[],comp=[];bursts.forEach(b=>{wait.push(t);t+=b;comp.push(t)});return{wait,comp}}
function simSJF(bursts){const order=bursts.map((b,i)=>i).sort((a,b)=>bursts[a]-bursts[b]);let t=0;const wait=new Array(bursts.length),comp=new Array(bursts.length);
  order.forEach(i=>{wait[i]=t;t+=bursts[i];comp[i]=t});return{wait,comp}}
function simRR(bursts,q){const n=bursts.length,rem=bursts.slice(),comp=new Array(n).fill(0);let t=0,queue=bursts.map((b,i)=>i),left=n;
  while(left){const i=queue.shift(),run=Math.min(q,rem[i]);t+=run;rem[i]-=run;if(rem[i]>0)queue.push(i);else{comp[i]=t;left--}}
  const wait=comp.map((c,i)=>c-bursts[i]);return{wait,comp}}
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
module.exports={simFCFS,simSJF,simRR,avg};
// disk scheduling: total head movement, shared by week-10's quiz
function diskFCFS(start,reqs){let t=start,total=0;reqs.forEach(r=>{total+=Math.abs(r-t);t=r});return total}
function diskSSTF(start,reqs){let t=start,total=0,left=reqs.slice();while(left.length){let bi=0;left.forEach((r,i)=>{if(Math.abs(r-t)<Math.abs(left[bi]-t))bi=i});total+=Math.abs(left[bi]-t);t=left[bi];left.splice(bi,1)}return total}
function diskSCAN(start,reqs,max){const up=reqs.filter(r=>r>=start).sort((a,b)=>a-b),down=reqs.filter(r=>r<start).sort((a,b)=>b-a);
  let total=0,t=start;up.forEach(r=>{total+=Math.abs(r-t);t=r});if(down.length){total+=Math.abs(max-t);t=max;down.forEach(r=>{total+=Math.abs(r-t);t=r})}return total}
module.exports.diskFCFS=diskFCFS;module.exports.diskSSTF=diskSSTF;module.exports.diskSCAN=diskSCAN;
