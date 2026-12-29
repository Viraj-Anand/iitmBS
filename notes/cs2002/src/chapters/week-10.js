(()=>{const two=(t,p,i,j)=>pre(t+'\n'+' '.repeat(i)+p+'\n'+' '.repeat(j)+'^');
  const demo=(id,t0,p0,make)=>{let t=t0,p=p0;const box=body(id),top=el('div'),hold=el('div');let restart;box.append(top,hold);
    restart=stepper(hold,()=>make(t,p,two));
    const input=(label,v,max,f)=>{const n='s'+(++sid),i=el('input',{id:n,type:'text',size:26,maxlength:max,value:v,on:{change:()=>{if(i.value)f(i.value);else i.value=v}}});return el('div',{class:'ctl'},el('label',{for:n,text:label}),i)};
    onLang(()=>top.replaceChildren(input(L('Text','Text'),t,30,v=>{t=v;restart()}),input('Pattern',p,8,v=>{p=v;restart()})))};
  demo('d-bm','which finally halts at that point','that',(t,p,two)=>{const r=A.boyer(t,p);if(!r.log.length)return[['The pattern is longer than the text.','Pattern text se lamba hai.']];
    return r.log.map(x=>[x.hit?`Match at position ${x.i}.`:`Mismatch: text letter "${t[x.i+x.j]}" against pattern position ${x.j}. Shift by ${x.shift}.`,x.hit?`Position ${x.i} par match.`:`Mismatch: text ka "${t[x.i+x.j]}", pattern position ${x.j}. ${x.shift} khiskao.`,two(t,p,x.i,x.i+Math.max(0,x.j))])});
  demo('d-kmp','abababacabab','ababac',(t,p,two)=>{const r=A.kmp(t,p);return[[`fail for "${p}" is ${r.f.join(' ')}.`,`"${p}" ka fail: ${r.f.join(' ')}.`],...r.log.map(x=>[`Text position ${x.j}, ${x.k} letters already matched: ${x.ok?'letters agree.':'mismatch.'}`+(x.ok&&x.k+1===p.length?' Full match.':''),`Text position ${x.j}, ${x.k} akshar mil chuke: ${x.ok?'akshar mile.':'mismatch.'}`+(x.ok&&x.k+1===p.length?' Poora match.':''),two(t,p,x.j-x.k,x.j)])]})})();
