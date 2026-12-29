(()=>{
  pickshow('d-graph',[['urgent mail','high'],['newsletter','low'],['ordinary mail','normal']],p=>{const node={high:'alert_owner',low:'archive',normal:'draft_reply'}[p];return{
    pre:`route(state) -> "${p}"\nmapping: {"high": "alert_owner", "low": "archive", "normal": "draft_reply"}\n\nSTART -> classify -> ${node} -> END`,note:L(`The label "${p}" sends the state to ${node}.`,`Label "${p}" state ko ${node} par bhejta hai.`)}});
  calc('d-cost',[['tool calls',0,8,1,3],['tokens in first call',100,1000,50,300],['tokens added per step',0,500,50,100]],([n,a,b])=>{const R=Array.from({length:n+1},(_,i)=>[i+1,a+b*i]),t=R.reduce((s,r)=>s+r[1],0);return{head:['reasoning step','input tokens'],rows:R,note:L(`${n+1} model calls, ${t} input tokens in total.`,`${n+1} model calls, kul ${t} input tokens.`)}});
})();
