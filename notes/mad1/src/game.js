if(typeof document!=='undefined'){
/* continue where you stopped, progress of each chapter and of all */
(()=>{let any=0;$$('.pg').forEach(p=>{let k=0;try{k=JSON.parse(localStorage.getItem('rl-solved-'+p.dataset.slug)||'[]').length}catch(e){}const n=+p.dataset.n;if(!k)return;k=Math.min(k,n);any+=k;p.hidden=false;if(k===n){p.classList.add('full');p.textContent=`All ${n} questions solved`}else p.append(el('i',{'aria-hidden':'true',style:`--p:${k/n}`}),`${k} of ${n} questions solved`)});
  const a=$('#all'),n=+a.dataset.n;if(any){a.hidden=false;a.append(el('i',{'aria-hidden':'true',style:`--p:${any/n}`}),`${any} of ${n} questions solved in all`)}
  try{const l=JSON.parse(localStorage.getItem('rl-last'));if(l){const g=$('#go');g.href=l[0]+'.html#'+l[2];g.textContent='Continue reading';const s=$('#stop');s.hidden=false;s.textContent=`You stopped in ${l[1]}${l[3]&&l[3]!==l[1]?', at “'+l[3]+'”':''}.`}}catch(e){}})();
/* search over all chapters */
(()=>{const q=$('#q'),r=$('#res'),list=$('#list'),MAX=24;
  const mark=(t,s)=>{const i=t.toLowerCase().indexOf(s);return i<0?[t]:[t.slice(0,i),el('mark',{text:t.slice(i,i+s.length)}),t.slice(i+s.length)]};
  function find(){const s=q.value.trim().toLowerCase(),on=s.length>1;list.hidden=on;r.hidden=!on;if(!on){r.replaceChildren();return}
    const H=TOPICS.flatMap(([f,c,l])=>[...(c.toLowerCase().includes(s)?[[f+'.html',c,'']]:[]),...l.filter(z=>z[1].toLowerCase().includes(s)).map(z=>[f+'.html#'+z[0],z[1],c])]);H.sort((a,b)=>!!a[2]-!!b[2]);
    /* then places where the word only stands in the text, whole words first */
    const have=new Set(H.map(h=>h[0])),W=[];TOPICS.forEach(([f,c,l])=>l.forEach(z=>{const u=f+'.html#'+z[0],i=z[2]?z[2].toLowerCase().indexOf(s):-1;if(i<0||have.has(u))return;have.add(u);const a=Math.max(0,z[2].lastIndexOf(' ',Math.max(0,i-34))+1);W.push([u,z[1],c,(a?'…':'')+z[2].slice(a,i+s.length+50)+'…',i&&/\w/.test(z[2][i-1])?1:0])}));W.sort((a,b)=>a[4]-b[4]);H.push(...W);
    r.replaceChildren(el('p',{class:'cnt',role:'status',text:H.length?`${H.length} result${H.length>1?'s':''}${H.length>MAX?`, the first ${MAX} are shown`:''}`:`Nothing found for “${q.value.trim()}”. Try a shorter word.`}),el('ul',{},...H.slice(0,MAX).map(([h,t,c,w])=>el('li',{},el('a',{href:h},el('b',{},...mark(t,s)),el('span',{text:c||'Chapter'}),...(w?[el('span',{class:'sn'},...mark(w,s))]:[]))))))}
  q.addEventListener('input',find);q.addEventListener('keydown',e=>{if(e.key==='Escape'&&q.value){e.preventDefault();q.value='';find()}else if(e.key==='Enter'){const a=$('a',r);if(a)a.click()}});find()})();
}
/* landing page: one request travels from browser to route, database and template and back. Each part can be broken; the answers are those of Flask, SQLite and Jinja2 */
if(typeof document!=='undefined')(()=>{const K=$$('.a-st'),dot=$('#adot'),line=$('#al'),w=$('#aw'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,T=[[1,'Assam',20],[2,'Masala',25],[3,'Nilgiri',30]],MORE=[['Darjeeling',35],['Ginger',22],['Lemon',18]],X=[0,0,0,0];let run=0,last='/teas';
  const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms)),pre=i=>$('pre',K[i]);
  const mv=(i,bad)=>{const o=line.getBoundingClientRect(),r=K[i].getBoundingClientRect();dot.style.left=r.left-o.left+r.width/2+'px';dot.classList.toggle('bad',!!bad)};
  const lit=(i,c)=>K.forEach((k,j)=>{k.classList.remove('on','bad');if(j===i)k.classList.add(c||'on')});
  const page=(h,...k)=>$('#ap').replaceChildren(el('h4',{text:h}),...k);
  const e404=()=>page('Not Found',el('p',{text:'The requested URL was not found on the server.'})),e500=()=>page('Internal Server Error',el('p',{text:'The server encountered an internal error.'}));
  async function go(u,post){const me=++run,ok=()=>me===run;last=u;pre(1).textContent=pre(2).textContent=pre(3).textContent='';$('#au').textContent=u;page('…');w.textContent=post?'POST /teas: the form is on its way.':`GET ${u}: the request is on its way.`;lit(0);mv(0);await wait(420);if(!ok())return;
    const back=async(f,t,bad)=>{mv(0,bad);await wait(480);if(!ok())return;lit(0,bad?'bad':'on');f();w.textContent=t};
    mv(1);await wait(480);if(!ok())return;
    if(u==='/cake'||X[1]){pre(1).textContent=u==='/cake'?'no route for /cake':'(the route is gone)';lit(1,'bad');mv(1,1);await wait(500);if(!ok())return;return back(e404,'404: no function belongs to this address. Database and template were never asked.',1)}
    pre(1).textContent=post?"@app.post('/teas')\ndef add():\n  db.session.add(tea)\n  db.session.commit()\n  return redirect('/teas')":u==='/teas'?"@app.get('/teas')\ndef teas():\n  teas = Tea.query.all()\n  return render_template(\n    'teas.html', teas=teas)":"@app.get('/teas/<int:id>')\ndef one(id):\n  tea = Tea.query\n    .get_or_404(id)\n  return render_template(\n    'tea.html', tea=tea)";lit(1);await wait(650);if(!ok())return;
    mv(2);await wait(450);if(!ok())return;const id=+u.split('/')[2],nx=MORE[(T.length-3)%3];pre(2).textContent=post?`INSERT INTO tea (name, price)\nVALUES ('${nx[0]}', ${nx[1]})`:id?`SELECT * FROM tea\nWHERE id = ${id}`:'SELECT * FROM tea';
    if(X[2]){pre(2).textContent+='\n\nOperationalError:\nno such table: tea';lit(2,'bad');mv(2,1);await wait(700);if(!ok())return;return back(e500,'500: the server log names the missing table. The visitor sees only this short page, and that is right.',1)}
    lit(2);await wait(650);if(!ok())return;
    if(post){T.push([T.length+1,...nx]);if(T.length>6)T.splice(3,3);await back(()=>page('302 Found',el('p',{text:'Location: /teas'})),'302: saved. The browser is sent on and asks again by itself.');await wait(1000);if(ok())go('/teas');return}
    const tea=T.find(t=>t[0]===id);pre(2).textContent+=id?tea?`\n\n→ 1 row`:'\n\n→ nothing':`\n\n→ ${T.length} rows`;await wait(300);if(!ok())return;
    if(id&&!tea){lit(1,'bad');mv(1,1);await wait(500);if(!ok())return;return back(e404,'404 again, for another reason: the route exists, but there is no tea with this number.',1)}
    mv(3);await wait(450);if(!ok())return;
    if(X[3]){pre(3).textContent=`TemplateNotFound:\n${id?'tea':'teas'}.html`;lit(3,'bad');mv(3,1);await wait(700);if(!ok())return;return back(e500,'500: the data were already there, only the page could not be drawn.',1)}
    pre(3).textContent=id?'<h1>{{ tea.name }}</h1>\n<p>₹{{ tea.price }}</p>':'{% for t in teas %}\n  <li>{{ t.name }}\n    ₹{{ t.price }}</li>\n{% endfor %}';lit(3);await wait(650);if(!ok())return;
    back(()=>id?page(tea[1],el('p',{text:'₹'+tea[2]})):page('Our teas',el('ul',{},...T.map(t=>el('li',{},el('span',{text:t[1]}),el('span',{text:'₹'+t[2]}))))),'200: finished HTML has arrived. The browser knows nothing of route, table or template.')}
  $('#arq').append(...[['GET /teas','/teas'],['POST /teas','/teas',1],['GET /teas/2','/teas/2'],['GET /teas/9','/teas/9'],['GET /cake','/cake']].map(([t,u,p])=>el('button',{type:'button',text:t,on:{click(){go(u,p)}}})));
  K.slice(1).forEach((k,i)=>{const b=$('button',k);b.addEventListener('click',()=>{X[i+1]^=1;b.setAttribute('aria-pressed',String(!!X[i+1]));b.textContent=X[i+1]?'Repair it':['Delete the route','Drop the table','Rename the file'][i];go(last)})});
  addEventListener('resize',()=>mv(0));mv(0);go('/teas')})();
/* chapters that are begun or solved are marked in the picture of the course */
if(typeof document!=='undefined')$$('.pic a[data-c]').forEach(a=>{const p=$(`#chapters .pg[data-slug="${a.dataset.c}"]`);if(!p||p.hidden)return;const f=p.classList.contains('full');a.classList.add(f?'done':'some');a.append(el('span',{class:'vh',text:f?' (all solved)':' (begun)'}))});
