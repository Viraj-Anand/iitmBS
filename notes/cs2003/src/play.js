/* Pages that run in the notes. play: edit code and see it. look: guess first, then see the page.
   look('d-x',[{n:'name',c:`html`,q:'question',o:[['answer',1,'why'],...],s:['step',...],v:[js expression, its value]}]); */
const LOG=`<script>(()=>{const s=(...a)=>parent.postMessage({mad:a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')},'*');console.log=s;addEventListener('error',e=>s(e.message))})()<\/script>`;
const page=(h,label)=>el('iframe',{title:label,sandbox:'allow-scripts allow-forms',style:'width:100%;height:190px;border:1px solid var(--rule);border-radius:8px;background:#fff',srcdoc:LOG+h});
function play(id,cases){let k=0,f;const t=el('textarea',{rows:9,spellcheck:'false','aria-label':'Code, you can change it',style:'width:100%;box-sizing:border-box;font:14px/1.5 "Plex Mono",ui-monospace,Consolas,monospace;padding:10px 12px;border:1px solid var(--rule);border-radius:8px;background:var(--bg);color:inherit;resize:vertical'}),w=el('div'),o=el('pre',{class:'out',hidden:''}),m=say();
  function run(){f=page(t.value,'The page');o.textContent='';o.hidden=true;w.replaceChildren(f)}
  addEventListener('message',e=>{if(f&&e.source===f.contentWindow&&typeof e.data?.mad==='string'){o.hidden=false;o.textContent+=e.data.mad+'\n'}});
  function draw(){t.value=cases[k].c;t.rows=Math.min(18,cases[k].c.split('\n').length+1);m.textContent=cases[k].t||'';run()}
  body(id).append(...(cases.length>1?[row(choice('Example',cases.map((c,i)=>[c.n,i]),0,i=>{k=+i;draw()}))]:[]),t,row(btn('Run',run),btn('Start again',draw,'btn quiet')),w,o,m);draw()}
function look(id,cases){let k=0;const pre=el('pre'),q=el('p',{class:'lab'}),opts=el('div',{class:'ctl'}),m=say(),w=el('div'),ol=el('ol',{class:'steps'});
  function draw(){const c=cases[k];pre.replaceChildren(el('code',{text:c.c}));q.textContent=c.q;w.replaceChildren();ol.replaceChildren();m.textContent='Decide first, then choose.';
    opts.replaceChildren(...[...c.o].sort((a,b)=>a[0]<b[0]?-1:1).map(([t,ok,why])=>{const b=btn(t,()=>{[...opts.children].forEach(x=>x.setAttribute('aria-pressed',x===b));m.textContent=(ok?'Right. ':'Not quite. ')+why;if(ok){w.replaceChildren(page(c.c,'The page'));ol.replaceChildren(...c.s.map(z=>{const l=el('li');l.innerHTML=z;return l}))}},'btn quiet');b.style.whiteSpace='pre-wrap';b.style.textAlign='left';b.setAttribute('aria-pressed','false');return b}))}
  body(id).append(...(cases.length>1?[row(choice('Example',cases.map((c,i)=>[c.n,i]),0,i=>{k=+i;draw()}))]:[]),pre,q,opts,m,w,ol);draw()}
