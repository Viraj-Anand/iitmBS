/* Read the code, say what it prints, then follow the steps. trace('d-x',[{n:'name',c:`code`,q:'question',o:[['answer',1,'why'],['wrong',0,'what went wrong']],s:['step',...]}]) */
function trace(id,cases){let k=0,shown=0;const pre=el('pre'),q=el('p',{class:'lab'}),opts=el('div',{class:'ctl'}),m=say(),ol=el('ol',{class:'steps'}),more=btn('Show the first step',()=>{shown++;steps()},'btn quiet');
  const pick=choice('Example',cases.map((c,i)=>[c.n,i]),0,i=>{k=i;draw()});
  function steps(){const s=cases[k].s;ol.replaceChildren(...s.slice(0,shown).map(t=>(()=>{const l=el('li');l.innerHTML=t;return l})()));more.disabled=shown>=s.length;more.textContent=shown?shown>=s.length?'That was the last step':'Next step':'Show the first step'}
  function draw(){const c=cases[k];shown=0;pre.replaceChildren(el('code',{text:c.c}));q.textContent=c.q||'What does it print?';m.textContent='Work it out first, then choose.';
    opts.replaceChildren(...[...c.o].sort((a,b)=>a[0]<b[0]?-1:1).map(([t,ok,why])=>{const b=btn(t,()=>{[...opts.children].forEach(x=>x.setAttribute('aria-pressed',x===b));m.textContent=(ok?'Right. ':'Not quite. ')+why},'btn quiet');b.style.whiteSpace='pre-wrap';b.style.textAlign='left';b.style.fontFamily='"Plex Mono",ui-monospace,monospace';b.setAttribute('aria-pressed','false');return b}));steps()}
  body(id).append(row(pick),pre,q,opts,m,ol,row(more));draw()}
