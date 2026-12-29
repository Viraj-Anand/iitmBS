(()=>{
  const C=[['cmd > f',['f','screen']],['cmd 2> f',['screen','f']],['cmd > f 2>&1',['f','f']],['cmd 2>&1 > f',['f','screen']],['cmd > a 2> b',['a','b']],['cmd > /dev/null 2>&1',['/dev/null','/dev/null']],['cmd | wc -l',['wc','screen']]];
  let k=0,show=false;const out=el('div');
  function draw(){out.replaceChildren(row(choice(L('Command','Command'),C.map((c,i)=>[c[0],i]),k,i=>{k=i;show=false;draw()})),row(btn(L('Show','Dikhao'),()=>{show=true;draw()})),show?tbl([L('Stream','Stream'),L('Goes to','Kahan')],[['stdout (1)',C[k][1][0]],['stderr (2)',C[k][1][1]]]):line(L('cmd writes one result line and one error line. Where does each go? Decide first.','cmd ek result aur ek error line likhta hai. Har ek kahan jaayega? Pehle socho.')))}
  body('d-redir').append(out);onLang(draw);
})();
(()=>{
  const d=['mango','apple','mango','banana','apple','mango'],box=body('d-pipe');
  const reset=stepper(box,()=>{const s=[...d].sort(),u=s.reduce((a,x)=>{const z=a.at(-1);if(z&&z[1]===x)z[0]++;else a.push([1,x]);return a},[]),r=[...u].sort((a,b)=>b[0]-a[0]);
    return[['cat f: the raw lines.','cat f: kachchi lines.',pre(d.join('\n'))],['sort: equal lines come together.','sort: barabar lines saath.',pre(s.join('\n'))],['uniq -c: count each run.','uniq -c: har run gino.',pre(u.map(z=>z.join(' ')).join('\n'))],['sort -rn: biggest count first.','sort -rn: sabse bada pehle.',pre(r.map(z=>z.join(' ')).join('\n'))],['head -n 1: the most common.','head -n 1: sabse aam.',pre(r[0].join(' '))]]})
})();
