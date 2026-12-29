(function(){
function phaseDemo(){
  const box=body('d-phase'); if(!box) return;
  const cases=[
    {code:'int x = 5 @ 3;', phase:'lexical', why:L('@ is not a valid character in this language at all - the scanner itself cannot form a token from it.','@ is language mein ek valid character hi nahi hai - scanner khud isse token nahi bana sakta.')},
    {code:'if (x > 5 { y = 1; }', phase:'syntax', why:L('Every token here is valid, but the missing ) makes the token sequence not match the grammar for an if-statement.','Har token yahan valid hai, par missing ) ki wajah se token sequence if-statement ki grammar se match nahi karti.')},
    {code:'int x = "hi" + 5;', phase:'semantic', why:L('The tokens and the expression shape are both fine; the problem is that a string and an int cannot be added - a type mismatch.','Tokens aur expression ka shape dono theek hain; problem ye hai ki string aur int jode nahi ja sakte - ek type mismatch.')},
    {code:'y = z + 1;  // z never declared', phase:'semantic', why:L('This parses fine syntactically; the error is that z was never declared before use.','Ye syntax ke hisaab se theek hai; error ye hai ki z use se pehle kabhi declare hi nahi hua.')},
  ];
  let i=0;
  const pre=el('pre',{class:'c'}); const msg=say();
  function draw(){ pre.textContent=cases[i].code; msg.textContent=''; }
  function check(ph){
    const c=cases[i];
    msg.textContent = (ph===c.phase) ? L('Right - '+c.why,'Sahi - '+c.why) : L('Not quite. '+c.why,'Bilkul nahi. '+c.why);
  }
  draw();
  box.append(pre,row(btn(L('Lexical analysis','Lexical analysis'),()=>check('lexical')),btn(L('Syntax analysis','Syntax analysis'),()=>check('syntax')),btn(L('Semantic analysis','Semantic analysis'),()=>check('semantic'))),msg,
    row(btn(L('Next snippet','Agla snippet'),()=>{i=(i+1)%cases.length;draw();})));
}
function irDemo(){
  const box=body('d-ir'); if(!box) return;
  let M=3,N=3;
  const msg=say();
  function draw(){
    msg.textContent=L('Direct translation needs up to '+(M*N)+' backends ('+M+'\u00d7'+N+'). Going through an IR needs only '+(M+N)+' pieces of work ('+M+' front ends + '+N+' back ends).',
      'Direct translation ko '+(M*N)+' tak backends chahiye ('+M+'\u00d7'+N+'). IR ke zariye sirf '+(M+N)+' kaam chahiye ('+M+' front ends + '+N+' back ends).');
  }
  const mSl=slider(L('Source languages (M)','Source languages (M)'),1,8,1,M,v=>v,v=>{M=v;draw();});
  const nSl=slider(L('Target machines (N)','Target machines (N)'),1,8,1,N,v=>v,v=>{N=v;draw();});
  draw();
  box.append(row(mSl),row(nSl),msg);
}
phaseDemo(); irDemo();
})();
