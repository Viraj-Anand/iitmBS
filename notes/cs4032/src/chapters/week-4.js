(function(){
function shiftReduceDemo(){
  const box=body('d-shiftreduce'); if(!box) return;
  let stack=[]; let input=['id','+','id','$'];
  const msg=say();
  const view=el('pre',{class:'c'});
  function draw(){ view.textContent='Stack: '+stack.join(' ')+'   |   Input: '+input.join(' '); }
  function shift(){
    if(input.length<=1){ msg.textContent=L('Nothing left to shift but $.','$ ke alawa shift karne ko kuch nahi.'); return; }
    stack.push(input.shift()); draw();
    msg.textContent=L('Shifted one token onto the stack.','Ek token stack par shift hua.');
  }
  function reduce(){
    const top3=stack.slice(-3).join(' ');
    if(top3==='id + id' || top3==='E + E'){ stack.splice(-3,3,'E'); draw(); msg.textContent=L('Reduced E + E (or id) to E.','E + E (ya id) ko E mein reduce kiya.'); return; }
    if(stack[stack.length-1]==='id'){ stack.splice(-1,1,'E'); draw(); msg.textContent=L('Reduced id to E.','id ko E mein reduce kiya.'); return; }
    msg.textContent=L('Nothing on top of the stack matches a production right side.','Stack ke top par koi production ka right side match nahi karta.');
  }
  function reset(){ stack=[]; input=['id','+','id','$']; draw(); msg.textContent=L('Start: empty stack.','Shuru: khaali stack.'); }
  reset();
  box.append(view,row(btn(L('Shift','Shift'),shift),btn(L('Reduce','Reduce'),reduce),btn(L('Reset','Reset'),reset)),msg);
}
function itemsetDemo(){
  const box=body('d-itemset'); if(!box) return;
  const base = "E' \u2192 \u00b7E";
  let items=[base];
  const view=el('pre',{class:'c'});
  const msg=say();
  function draw(){ view.textContent=items.join('\n'); }
  function addClosure(){
    const additions=["E \u2192 \u00b7E + E","E \u2192 \u00b7id"].filter(x=>!items.includes(x));
    if(!additions.length){ msg.textContent=L('Closure is already complete - nothing new to add.','Closure complete hai - kuch naya jodne ko nahi.'); return; }
    items=[...items,...additions]; draw();
    msg.textContent=L('Added productions of E with the dot at the start, because the dot in our item is just before E.','E ke productions joda, dot shuru mein, kyunki hamare item mein dot E se pehle hai.');
  }
  function reset(){ items=[base]; draw(); msg.textContent=L('Start with just the one kernel item.','Sirf ek kernel item se shuru.'); }
  reset();
  box.append(view,row(btn(L('Apply closure','Closure lagao'),addClosure),btn(L('Reset','Reset'),reset)),msg);
}
shiftReduceDemo(); itemsetDemo();
})();
