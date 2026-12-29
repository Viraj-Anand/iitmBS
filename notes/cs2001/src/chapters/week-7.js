(()=>{
  const box=body('d-cursor');const R=['Asha','Ravi','Meena','Kiran'];
  const S=[['cur.execute("SELECT name FROM student")','The query runs. Nothing has reached your program yet.','Query chali. Abhi program ko kuch nahi mila.',0,[]],
   ['a = cur.fetchone()','fetchone gives the first row as a tuple.','fetchone pehli row tuple mein deta hai.',1,[R[0]]],
   ['b = cur.fetchmany(2)','fetchmany(2) continues from where the cursor stands.','fetchmany(2) wahin se aage padhta hai.',3,[R[1],R[2]]],
   ['c = cur.fetchall()','fetchall returns only the rows not yet fetched.','fetchall sirf bachi hui rows deta hai.',4,[R[3]]],
   ['d = cur.fetchone()','Nothing is left, so fetchone returns None.','Kuch nahi bacha, to fetchone None deta hai.',4,['None']]];
  stepper(box,()=>S.map(([code,en,hi,pos,got])=>[en,hi,el('div',{},pre(code),line(L('returned: ','mila: ')+(got.length?got.join(', '):'-')),tbl(['name',L('already read','padh li')],R.map((n,i)=>[n,i<pos?'✓':''])))]));
})();
(()=>{
  const IN=[['abc123'],["' OR '1'='1"],["x' OR 1=1 --"]];let k=0,safe=false;const out=el('div'),m=say();
  function draw(){const v=IN[k][0];
    out.replaceChildren(row(choice(L('typed password','type kiya password'),IN.map((x,i)=>[x[0],i]),k,i=>{k=i;draw()})),row(choice(L('program style','program ka tareeka'),[[L('glue strings','string jodo'),false],[L('parameter','parameter'),true]],safe,x=>{safe=x;draw()})),
      pre(safe?`cur.execute("SELECT * FROM users\n  WHERE name = %s AND pw = %s", ("ravi", ${JSON.stringify(v)}))`:`SELECT * FROM users\nWHERE name = 'ravi' AND pw = '${v}'`));
    m.textContent=safe?L('The value is compared as plain text. Only the real password matches.','Value sirf text ki tarah compare hoti hai. Sirf asli password match karega.'):k===0?L('Harmless input gives the intended query.','Seedha input sahi query banata hai.'):L('The quote closes the string and OR adds a condition that is always true: the login is bypassed.','Quote string band kar deta hai aur OR hamesha true condition jodta hai: login toot gaya.')}
  body('d-inject').append(out,m);onLang(draw);
})();
