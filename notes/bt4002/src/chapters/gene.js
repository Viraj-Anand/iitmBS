/* From strand to protein */
(()=>{
  const S0='ATGGCATTCGAACGTTGA';let s=S0,strand=0,frame=0;const m=say(),out=el('div',{class:'mono',style:'font-size:14px;line-height:1.9;overflow-x:auto;white-space:pre;margin:8px 0'});
  const line=(a,x,c)=>el('div',{},el('span',{style:'display:inline-block;width:9.5em;color:var(--mut)',text:a}),el('span',{style:c?'color:'+c:'',text:x}));
  const rna=()=>dnRNA(strand?dnRC(s):s);
  function draw(msg){
    const r=rna().slice(frame),cod=[];for(let i=0;i+3<=r.length;i+=3)cod.push(r.slice(i,i+3));
    const aa=cod.map(c=>dnCode[c.replace(/U/g,'T')]),stop=aa.indexOf('*'),comp=[...s].map(c=>dnComp[c]).join('');
    out.replaceChildren(line("strand I   5'",s+" 3'",strand?'var(--o)':''),line("strand II  3'",comp+" 5'",strand?'':'var(--o)'),line("mRNA       5'",rna()+" 3'",'var(--b)'),line('codons',cod.join(' ')),line('protein',cod.map((c,i)=>stop>=0&&i>stop?'   ':dnName[aa[i]].slice(0,3)).join(' ')));
    const st=cod.indexOf('AUG');
    m.textContent=(msg||'Orange is the template.')+' '+(st===0?(stop>0?`The message starts with AUG and stops after ${stop} amino acids.`:'The message starts with AUG, but no stop follows.'):st>0?`AUG comes only as codon ${st+1}.`:'There is no AUG in this frame.');
  }
  const change=f=>()=>{f()};
  body('d-gene').append(out,m,row(btn('Read the other strand',()=>{strand=1-strand;draw(strand?'Now strand I is the template.':'Strand II is the template again.')}),btn('Next frame',()=>{frame=(frame+1)%3;draw(`Reading starts at letter ${frame+1}.`)}),
    btn('Change a letter',()=>{const i=3+Math.floor(Math.random()*(s.length-6)),o='ACGT'.replace(s[i],''),c=o[Math.floor(Math.random()*3)],a=dnTranslate(s).join('');const old=s[i];s=s.slice(0,i)+c+s.slice(i+1);const b=dnTranslate(s).join('');draw(`Letter ${i+1}: ${old} became ${c}. `+(a===b?'The protein stays the same.':b.length<a.length&&b.endsWith('*')?'An early stop cuts the protein short.':'The protein has changed.'))}),
    btn('Lose a letter',()=>{if(s.length<13)return draw('The gene is short enough now. Start again.');const i=3+Math.floor(Math.random()*(s.length-9));s=s.slice(0,i)+s.slice(i+1);draw(`Letter ${i+1} is lost. All codons behind it have changed.`)}),btn('Start again',()=>{s=S0;strand=0;frame=0;draw()},'btn quiet')));
  draw();
})();
