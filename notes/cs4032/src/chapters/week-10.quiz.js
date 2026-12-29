const {liveness}=require('../q.js');
module.exports=({group,num,mc})=>{
mc('liveness','[[Liveness analysis walks a basic block... ~~ Liveness analysis basic block ko kaise chalta hai...]]',[
 ['backward, from the last instruction to the first',1,'Right: live-out of an instruction is the live-in of the one after it, which must already be known.'],
 ['forward, from the first instruction to the last',0,'Forward would need live-out before it is computed - liveness must go backward.'],
 ['in any order, since it does not matter',0,'Order matters a lot here: live-in depends on live-out, which comes from the instruction after it.'],
 ['only at the very last instruction',0,'Liveness is computed at every instruction, not just the last one.']],
 '[[Why backward? ~~ Peeche ki taraf kyun?]]','[[Because an instruction\'s live-in depends on its live-out, which is just the next instruction\'s live-in - already known once you have processed that one. ~~ Kyunki ek instruction ka live-in uske live-out par depend karta hai, jo agle instruction ka live-in hai hi - jo pehle hi pata hota hai agar wo process ho chuka ho.]]');
group('[[Computing live sets ~~ Live sets nikaalna]]');
num('Live-in set size','liveness',[[[{def:['t1'],use:['a','b']},{def:['t2'],use:['t1']},{def:['c'],use:['t2']}],['c'],0],[[{def:['t1'],use:['x','y']},{def:['z'],use:['t1','y']}],['z'],1]],(block,liveOutFinal,idx)=>{
  const {liveIn}=liveness(block,liveOutFinal);
  const names=block.map(b=>b.def[0]+' = '+b.use.join(' op '));
  return{q:`[[For the block [${names.join('; ')}], with ${liveOutFinal.join(',')} live after the last instruction, how many variables are in the live-in set of instruction ${idx+1} (counting from 1)? ~~ Block [${names.join('; ')}] ke liye, jisme last instruction ke baad ${liveOutFinal.join(',')} live hai, instruction ${idx+1} (1 se ginte hue) ke live-in set mein kitne variables hain?]]`,a:liveIn[idx].length,
  w:[],h:'[[live_in = use \u222a (live_out - def); work backward from the last instruction. ~~ live_in = use \u222a (live_out - def); last instruction se peeche chalo.]]',s:`<p>live-in of instruction ${idx+1} = {${liveIn[idx].join(',')}}.</p>`};
});
};
