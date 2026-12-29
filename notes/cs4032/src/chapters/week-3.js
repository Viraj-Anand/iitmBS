(function(){
function deriveDemo(){
  const box=body('d-derive'); if(!box) return;
  const target=['id','+','id','+','id'];
  let form=['E'];
  const pre=el('pre',{class:'c'}); const msg=say();
  function leftmostNT(){ return form.findIndex(s=>s==='E'); }
  function draw(){ pre.textContent=form.join(' '); }
  function expand(prod){
    const i=leftmostNT();
    if(i<0){ msg.textContent=L('No non-terminal left - derivation is complete.','Koi non-terminal nahi bacha - derivation complete.'); return; }
    const repl = prod==='E+E' ? ['E','+','E'] : ['id'];
    form = [...form.slice(0,i), ...repl, ...form.slice(i+1)];
    draw();
    const done = form.join(' ')===target.join(' ');
    msg.textContent = done ? L('Done - this matches id + id + id.','Ho gaya - ye id + id + id se match karta hai.') : L('Keep expanding the leftmost E.','Sabse left wale E ko expand karte raho.');
  }
  function reset(){ form=['E']; draw(); msg.textContent=L('Start: just E.','Shuru: sirf E.'); }
  reset();
  box.append(pre,row(btn(L('Apply E \u2192 E + E','E \u2192 E + E lagao'),()=>expand('E+E')),btn(L('Apply E \u2192 id','E \u2192 id lagao'),()=>expand('id')),btn(L('Reset','Reset'),reset)),msg);
}
function firstFollowDemo(){
  sorter('d-firstfollow',
    [L('FIRST','FIRST'),L('FOLLOW','FOLLOW')],
    [
      ['"id can be the first token of what T derives"','"id, T jo derive karta hai uska pehla token ho sakta hai"',0,'This is about what can START a derivation from T - that is FIRST(T).'],
      ['"a + can appear immediately after whatever E derives"','"E jo derive karta hai uske turant baad + aa sakta hai"',1,'This is about what can come AFTER E - that is FOLLOW(E).'],
      ['"$ (end of input) can follow the start symbol"','"$ (end of input) start symbol ke baad aa sakta hai"',1,'End-of-input is always in FOLLOW of the start symbol.'],
      ['"( can be the first token of a factor"','"(, factor ka pehla token ho sakta hai"',0,'This describes what a factor can start with - FIRST(factor).'],
    ]);
}
deriveDemo(); firstFollowDemo();
})();
