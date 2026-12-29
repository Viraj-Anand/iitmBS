(function(){
const {genTAC}=require('../q.js');
function tacDemo(){
  const box=body('d-tac'); if(!box) return;
  const trees=[
    {label:'a + b * c', tree:['+','a',['*','b','c']]},
    {label:'(a + b) * (c - d)', tree:['*',['+','a','b'],['-','c','d']]},
    {label:'a * b + c * d', tree:['+',['*','a','b'],['*','c','d']]},
  ];
  let ti=0, step=0;
  const pre=el('pre',{class:'c'});
  const msg=say();
  function draw(){
    const {code}=genTAC(trees[ti].tree);
    pre.textContent = code.slice(0,step).join('\n') || L('(no instructions emitted yet)','(abhi tak koi instruction nahi bana)');
    msg.textContent = step===0 ? L('Expression: '+trees[ti].label,'Expression: '+trees[ti].label)
      : step>=code.length ? L('Done - all instructions emitted.','Ho gaya - saare instructions ban gaye.')
      : L('Emitted instruction '+step+' of '+code.length+'.','Instruction '+step+' / '+code.length+' bana.');
  }
  function next(){ const {code}=genTAC(trees[ti].tree); if(step<code.length){step++;draw();} }
  function pick(i){ ti=i; step=0; draw(); }
  draw();
  box.append(row(choice('expr',trees.map((t,i)=>[t.label,i]),0,pick)),pre,msg,row(btn(L('Next instruction','Agla instruction'),next),btn(L('Restart','Restart'),()=>{step=0;draw();})));
}
tacDemo();
})();
