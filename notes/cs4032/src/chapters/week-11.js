(function(){
function regallocDemo(){
  const box=body('d-regalloc'); if(!box) return;
  const vars=['t1','t2','t3','t4'];
  const liveRanges={t1:[0,1],t2:[0,2],t3:[1,3],t4:[2,3]};
  function overlap(a,b){ return a[0]<b[1] && b[0]<a[1]; }
  let assign={};
  const msg=say();
  const view=el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;margin:10px 0'});
  function draw(){
    view.replaceChildren(...vars.map(v=>el('div',{style:'border:2px solid #888;border-radius:6px;padding:6px 10px'},
      el('div',{style:'font-weight:bold'},v),
      el('div',{},assign[v]?('R'+assign[v]):L('unassigned','unassigned')))));
  }
  function assignReg(v,r){
    for(const other in assign){ if(assign[other]===r && overlap(liveRanges[v],liveRanges[other])){
      msg.textContent=L(v+' and '+other+' are simultaneously live - they cannot share R'+r+'.',v+' aur '+other+' ek saath live hain - ye R'+r+' share nahi kar sakte.');
      return;
    }}
    assign[v]=r; draw();
    msg.textContent=L(v+' assigned to R'+r+'.',v+' ko R'+r+' assign kiya.');
  }
  function reset(){ assign={}; draw(); msg.textContent=L('t1 lives [0,1), t2 lives [0,2), t3 lives [1,3), t4 lives [2,3). Try to use only 2 registers.','t1 [0,1) mein live, t2 [0,2) mein, t3 [1,3) mein, t4 [2,3) mein. Sirf 2 registers se try karo.'); }
  reset();
  box.append(view,msg,...vars.map(v=>row(el('span',{},v+': '),btn('R1',()=>assignReg(v,1)),btn('R2',()=>assignReg(v,2)))),row(btn(L('Reset','Reset'),reset)));
}
regallocDemo();
})();
