(()=>{
  let c='none';const out=el('div'),m=say();
  const T={none:['A','B','E','F'],arith:['A','C','E','F'],index:['A','D','E','F'],other:['A','E']};
  function draw(){out.replaceChildren(row(choice(L('what the middle line throws','beech ki line kya phenke'),[[L('nothing','kuch nahi'),'none'],['ArithmeticException','arith'],['ArrayIndexOutOfBoundsException','index'],['NullPointerException','other']],c,v=>{c=v;draw()})),pre(`try {\n  print("A"); risky(); print("B");\n} catch (ArithmeticException e) { print("C"); }\n  catch (IndexOutOfBoundsException e) { print("D"); }\n  finally { print("E"); }\nprint("F");`),tbl([L('printed','print hua')],[[T[c].join(' ')]]));
    m.textContent=c==='other'?L('No catch matches: finally runs, then the exception leaves the method and F is skipped.','Koi catch match nahi: finally chalta hai, exception bahar jaata hai, F chhoot jaata hai.'):c==='none'?L('No exception: no catch runs.','Exception nahi: koi catch nahi.'):L('B is skipped, one catch runs, then the code goes on.','B chhoot gaya, ek catch chala, phir code aage.')}
  body('d-flow').append(out,m);onLang(draw);
})();
(()=>{
  const lv=['SEVERE','WARNING','INFO','CONFIG','FINE','FINER','FINEST'];let k=2;const out=el('div'),m=say();
  function draw(){out.replaceChildren(row(choice('logger.setLevel',lv.map((x,i)=>[x,i]),k,v=>{k=v;draw()})),tbl(['message','printed'],lv.map((x,i)=>[`log.${x.toLowerCase()}("m${i+1}")`,i<=k?L('yes','haan'):L('no','nahi')]),i=>i<=k));
    m.textContent=L(`${k+1} of 7 get past the logger. (A handler has its own level too.)`,`7 mein se ${k+1} logger se nikalte hain. (Handler ka apna level bhi hota hai.)`)}
  body('d-log').append(out,m);onLang(draw);
})();
