sorter('d-class',['regular','context-free','context-sensitive'],[
 ['a^n b^m','',0,'No link between the counts.','Gintiyon mein rishta nahi.'],['a^n b^n','',1,'One stack matches the pair.','Ek stack jodi mila leta hai.'],['a^n b^n c^n','',2,'Three equal counts are beyond one stack.','Teen barabar ginti ek stack se bahar.'],['w followed by w reversed','',1,'Push w, then pop and compare.','w push karo, phir pop karke milao.'],['w w (the same word twice)','',2,'A stack gives the reverse order.','Stack ulta kram deta hai.'],['a^n b^n c^m','',1,'Only a and b must match.','Sirf a, b milne hain.']]);
(()=>{const run=w=>{const t=[...w,'_'];let h=0,q='q0';const st=[];const rec=(line,en,hi)=>st.push([line,{state:q,tape:t.map((c,i)=>i===h?'['+c+']':c).join(' ')},en,hi]);
    const D={q0:{a:['q1','X',1,0],Y:['q3','Y',1,3],_:['acc','_',1,4]},q1:{a:['q1','a',1,1],Y:['q1','Y',1,1],b:['q2','Y',-1,1]},q2:{a:['q2','a',-1,2],Y:['q2','Y',-1,2],X:['q0','X',1,2]},q3:{Y:['q3','Y',1,3],_:['acc','_',1,4]}};
    rec(0,'Start on the first cell.','Pehle cell se shuru.');
    for(let n=0;n<80&&q!=='acc';n++){const m=(D[q]||{})[t[h]];if(!m){rec(4,'No move for this symbol: reject.','Is symbol ka move nahi: reject.');break}const was=q;q=m[0];t[h]=m[1];h+=m[2];if(t[h]===undefined)t[h]='_';
      rec(m[3],`From ${was}: write ${m[1]}, move ${m[2]>0?'right':'left'}, go to ${q}.`,`${was} se: ${m[1]} likho, ${m[2]>0?'daayein':'baayein'} chalo, ${q} mein jao.`)}
    return st};
  const code=['q0: mark the leftmost a as X','q1: go right, mark the first b as Y','q2: go back to the last X','q3: check that only Y remain','halt: accept or reject'];
  tracer('d-tm',[['aabb',code,run('aabb')],['aab',code,run('aab')]])})();
