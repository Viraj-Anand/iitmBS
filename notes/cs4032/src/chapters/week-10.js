(function(){
const {liveness}=require('../q.js');
function livenessDemo(){
  const box=body('d-liveness'); if(!box) return;
  const code=['t1 = a + b','t2 = t1 * 2','c = t2'];
  const block=[{def:['t1'],use:['a','b']},{def:['t2'],use:['t1']},{def:['c'],use:['t2']}];
  const {liveIn,liveOut}=liveness(block,['c']);
  let i=block.length;
  const pre=el('pre',{class:'c'});
  const msg=say();
  function draw(){
    pre.textContent=code.map((c,k)=>{
      const shown=k>=i;
      return c+(shown?'   [live-out: {'+liveOut[k].join(',')+'}, live-in: {'+liveIn[k].join(',')+'}]':'');
    }).join('\n');
    msg.textContent = i===block.length ? L('Start: only c is live after the block.','Shuru: block ke baad sirf c live hai.')
      : i<0 ? L('Done - reached the top of the block.','Ho gaya - block ke shuru tak pahunch gaye.')
      : L('Computed line '+(i+1)+'\u2019s live-in and live-out.','Line '+(i+1)+' ka live-in aur live-out nikaala.');
  }
  function step(){ if(i>0){ i--; draw(); } }
  function reset(){ i=block.length; draw(); }
  reset();
  box.append(pre,row(btn(L('Step backward','Peeche step'),step),btn(L('Reset','Reset'),reset)),msg);
}
livenessDemo();
})();
