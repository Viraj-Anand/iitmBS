(()=>{
  const lines=['cat','cart','cut','caaat','ct','concat','scatter','a.out','21f1001234'],P=['cat','^cat$','c.t','ca*t','ca+t','ca?t','c[au]t','^c.*t$','[0-9]{4}','\\.'];
  let p=P[0],v=false;const out=el('div');
  function draw(){const hit=A.grep(lines,p,{v});out.replaceChildren(row(choice(L('Pattern','Pattern'),P.map(x=>[x,x]),p,x=>{p=x;draw()})),row(choice('-v',[[L('matching lines','match wali'),false],[L('the others (-v)','baaki (-v)'),true]],v,x=>{v=x;draw()})),pre(`grep -E${v?' -v':''} '${p}' words.txt`),tbl([L('line','line'),L('printed?','chhapi?')],lines.map(l=>[l,hit.includes(l)?L('yes','haan'):'-']),i=>hit.includes(lines[i])),line(L(`${hit.length} of ${lines.length} lines.`,`${lines.length} mein se ${hit.length} lines.`)))}
  body('d-grep').append(out);onLang(draw);
})();
explore('d-find',[
 ['-name','. holds: a.sh  b.txt  sub/c.sh  sub/  old.SH\n\nfind . -name "*.sh"\n./a.sh\n./sub/c.sh','find looks in sub-folders too, and -name is case sensitive.','find andar ke folders bhi dekhta hai, aur -name case sensitive hai.'],
 ['-iname','find . -iname "*.sh"\n./a.sh\n./sub/c.sh\n./old.SH','-iname ignores case.','-iname case nahi dekhta.'],
 ['-type d','find . -type d\n.\n./sub','Only directories, including the start point itself.','Sirf directories, shuruaati jagah bhi.'],
 ['-maxdepth 1','find . -maxdepth 1 -name "*.sh"\n./a.sh','Depth 1 means do not go into sub.','Depth 1 matlab sub ke andar mat jao.']]);
