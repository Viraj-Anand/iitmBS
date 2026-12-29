(function(){
function scopeDemo(){
  const box=body('d-scope'); if(!box) return;
  const code=[
    'int x = 1;          // outer x',
    'if (cond) {',
    '  int x = 2;        // inner x, shadows outer',
    '  print(x);         // which x?',
    '}',
    'print(x);            // which x?',
  ];
  const pre=el('pre',{class:'c'}); pre.textContent=code.join('\n');
  const msg=say();
  function check(which,ans){
    const correct = which==='inner' ? (ans==='2') : (ans==='1');
    msg.textContent = correct
      ? L('Right.','Sahi.') + (which==='inner' ? L(' Inside the if-block, the inner x (value 2) shadows the outer one.',' If-block ke andar, inner x (value 2) outer ko shadow karta hai.') : L(' Outside the if-block, the inner x no longer exists; only the outer x (value 1) is visible.',' If-block ke bahar, inner x ab exist nahi karta; sirf outer x (value 1) dikhta hai.'))
      : L('Not quite - think about which scope is innermost at that print statement.','Bilkul nahi - socho us print statement par sabse andar wala scope kaunsa hai.');
  }
  box.append(pre,
    row(el('span',{},L('First print(x) prints: ','Pehla print(x) prints: ')),btn('1',()=>check('inner','1')),btn('2',()=>check('inner','2'))),
    row(el('span',{},L('Second print(x) prints: ','Doosra print(x) prints: ')),btn('1',()=>check('outer','1')),btn('2',()=>check('outer','2'))),
    msg);
}
function framesDemo(){
  const box=body('d-frames'); if(!box) return;
  let depth=0;
  const stack=el('div',{style:'display:flex;flex-direction:column-reverse;gap:3px;margin:10px 0;max-width:260px'});
  const msg=say();
  function draw(){
    stack.replaceChildren(...Array.from({length:depth},(_,i)=>el('div',{style:'border:2px solid #5a7;border-radius:6px;padding:6px 10px;background:#eef9f0'},L('Frame for call #'+(i+1)+' (n='+(depth-i)+')','Call #'+(i+1)+' ka frame (n='+(depth-i)+')'))));
    msg.textContent = depth===0 ? L('No calls yet.','Abhi tak koi call nahi.') : L(depth+' activation record(s) on the stack - one per active call, each with its own copy of n.',depth+' activation record(s) stack par - har active call ka apna, apne n ki alag copy ke saath.');
  }
  draw();
  box.append(stack,msg,row(btn(L('Call factorial(n) again','factorial(n) ko dobara call karo'),()=>{depth++;draw();}),btn(L('Return (pop top frame)','Return (top frame pop karo)'),()=>{if(depth>0)depth--;draw();}),btn(L('Reset','Reset'),()=>{depth=0;draw();})));
}
scopeDemo(); framesDemo();
})();
