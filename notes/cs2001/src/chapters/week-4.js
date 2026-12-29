sorter('d-er',[['1 : 1'],['1 : N'],['M : N']],[
 ['A person has one passport and a passport belongs to one person.','Ek person ka ek passport, aur ek passport ek hi ka.',0,'One partner on both sides.','Dono taraf ek hi saathi.'],
 ['A department has many employees, each employee works in one department.','Department mein kai employees, har employee ek department mein.',1,'One on the department side, many on the employee side.','Department ek, employees kai.'],
 ['A student takes many courses and a course has many students.','Student kai course leta hai aur course mein kai students.',2,'Many on both sides, so a separate table is needed.','Dono taraf kai, to alag table chahiye.'],
 ['A customer places many orders, every order has exactly one customer.','Customer kai order deta hai, har order ka ek customer.',1,'The order side holds the foreign key.','Foreign key order side mein.'],
 ['A doctor treats many patients and a patient may see many doctors.','Doctor kai patients dekhta hai aur patient kai doctors.',2,'Both sides repeat.','Dono taraf dohraav.']]);
(()=>{
  let c='mn',multi=false,weak=false;const out=el('div'),m=say();
  function draw(){const t=[c==='mn'?'student(roll, name)':c==='n1'?'student(roll, name, cid)':'student(roll, name, cid)   -- cid UNIQUE','club(cid, title)'];
    if(c==='mn')t.push('joins(roll, cid)   -- key (roll, cid)');
    if(multi)t.push('student_phone(roll, phone)   -- key (roll, phone)');
    if(weak)t.push('dependent(roll, dname, age)   -- key (roll, dname)');
    out.replaceChildren(row(choice(L('student to club','student se club'),[['M : N','mn'],['N : 1','n1'],['1 : 1','11']],c,v=>{c=v;draw()})),row(btn((multi?'✓ ':'')+'multivalued phone',()=>{multi=!multi;draw()},'btn quiet'),btn((weak?'✓ ':'')+'weak entity dependent',()=>{weak=!weak;draw()},'btn quiet')),pre(t.join('\n')));
    m.textContent=L(`${t.length} tables. `,`${t.length} tables. `)+(c==='mn'?L('M:N always needs its own table.','M:N ko hamesha apni table chahiye.'):L('The relationship is folded into student.','Relationship student ke andar aa gaya.'))}
  body('d-map').append(out,m);onLang(draw);
})();
(()=>{
  const R=[['Asha','DBMS'],['Asha','Java'],['Ravi','DBMS'],['Meena','Java'],['Meena','DBMS']],C=['DBMS','Java'],all=()=>[...new Set(R.map(r=>r[0]))];
  let k='sel';const out=el('div'),m=say();
  const E={sel:["σ course='Java' (takes)",['name','course'],()=>R.filter(r=>r[1]==='Java')],proj:['π name (takes)',['name'],()=>all().map(x=>[x])],
   both:["π name (σ course='DBMS' (takes))",['name'],()=>R.filter(r=>r[1]==='DBMS').map(r=>[r[0]])],div:['takes ÷ {DBMS, Java}',['name'],()=>all().filter(n=>C.every(c=>R.some(r=>r[0]===n&&r[1]===c))).map(x=>[x])],
   diff:["π name (takes) − π name (σ course='Java' (takes))",['name'],()=>all().filter(n=>!R.some(r=>r[0]===n&&r[1]==='Java')).map(x=>[x])]};
  function draw(){const[e,h,f]=E[k],res=f();out.replaceChildren(line('takes(name, course)'),tbl(['name','course'],R),row(choice('expression',[['σ','sel'],['π','proj'],['π of σ','both'],['÷','div'],['−','diff']],k,v=>{k=v;draw()})),pre(e),tbl(h,res));
    m.textContent=L(`${res.length} rows.`,`${res.length} rows.`)}
  body('d-ra').append(out,m);onLang(draw);
})();
