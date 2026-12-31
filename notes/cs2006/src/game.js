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
/* landing page: a small reactive app. Each expression notes which values it reads while it runs, so a change wakes only its readers. The code can be edited */
if(typeof document!=='undefined')(()=>{const D={price:'20',cups:'2',name:"'Asha'"},X={sum:'price * cups',total:'sum > 50 ? sum - 10 : sum',hello:"'Hello ' + name",line:"cups + ' cups'",pay:"'To pay ₹' + total"},V={},U={},R={},I={},N={hello:0,line:0,pay:0},OUT=['hello','line','pay'],w=$('#vw');let now=[];
  const isC=k=>k in X&&!OUT.includes(k),raw=k=>Function('"use strict";return('+D[k]+')')();
  function ev(k,path=[]){if(path.includes(k))throw Error('this goes in a circle');const seen=new Set,box=new Proxy({},{has:(_,n)=>typeof n==='string'&&(n in D||isC(n)),get:(_,n)=>{if(typeof n!=='string')return;seen.add(n);if(isC(n)&&path.concat(k).includes(n))throw Error('this goes in a circle');return V[n]}});
    now.push(k);try{const r=Function('p','with(p){return('+X[k]+')}')(box);U[k]=seen;if(typeof r==='function'||r===undefined||typeof r==='object'&&r!==null)throw Error('this is not a value to show');return r}catch(e){if(seen.size)U[k]=seen;throw e}}
  const loop=(k,to,s=new Set)=>[...(U[k]||[])].some(d=>d===to||isC(d)&&!s.has(d)&&(s.add(d),loop(d,to,s)));
  /* wake k (an expression) or the readers of a value */
  function wake(start,first){now=[];const q=[...start],did=[],err=[];let n=0;while(q.length&&n++<40){q.sort((a,b)=>dep(a,b));const k=q.shift(),o=V[k];let v;try{v=ev(k);if(isC(k)&&loop(k,k))throw Error('this goes in a circle');R[k].classList.remove('bad')}catch(e){err.push([k,e.message]);R[k].classList.add('bad');continue}V[k]=v;if(!Object.is(o,v)){did.push(k);for(const z in X)if(U[z]&&U[z].has(k)&&!q.includes(z))q.push(z)}}
    if(first)return;const ran=[...new Set(now)];$$('.ran,.up').forEach(z=>z.classList.remove('ran','up'));void w.offsetWidth;ran.forEach(k=>R[k].classList.add('ran'));did.filter(k=>OUT.includes(k)).forEach(k=>{N[k]++;show(k);P[k][0].classList.add('up')});setTimeout(()=>$$('.ran,.up').forEach(z=>z.classList.remove('ran','up')),900);
    return{ran,did,err}}
  const dep=(a,b)=>loop(b,a)?-1:loop(a,b)?1:0,P={},T={sum:'sum',total:'total',hello:'the greeting',line:'the cups line',pay:'the bill'};
  const show=k=>{P[k][1].textContent=String(V[k]);P[k][2].textContent=N[k]===0?'not changed yet':`changed ${N[k]}×`};
  function tell(r,what){if(r.err.length){const[k,m]=r.err[0];w.textContent=`${T[k][0].toUpperCase()+T[k].slice(1)} cannot be calculated: ${m}. The page keeps its last value.`;return}
    const up=r.did.filter(k=>OUT.includes(k)).map(k=>T[k]),sl=OUT.map(k=>T[k]).filter(k=>!up.includes(k)),c=r.ran.filter(isC),j=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
    w.textContent=!r.ran.length?`Nobody reads ${what}. Nothing had to be done.`:`${c.length?`Calculated again: ${j(c)}. `:''}${up.length?`Changed on the page: ${j(up)}.`:'Same result as before, so the page stays as it is.'}${up.length&&sl.length?` ${j(sl)[0].toUpperCase()+j(sl).slice(1)} slept on.`:''}`}
  function setD(k,src,from){let v;const old=D[k];D[k]=src;try{v=raw(k)}catch(e){D[k]=old;R[k].classList.add('bad');w.textContent=`${k}: this is not a value yet.`;return}R[k].classList.remove('bad');if(from!==I[k])I[k].value=src;if(k==='name'&&from!==nm)nm.value=v;if(Object.is(V[k],v))return;V[k]=v;const l=Object.keys(X).filter(z=>U[z]&&U[z].has(k));tell(wake(l),k)}
  function setX(k,src){X[k]=src;I[k].value=src;tell(wake([k]),k)}
  const row=(k,a,b,wide)=>{const r=el('div',{class:'cl'});if(k){const src=()=>k in D?D[k]:X[k],i=I[k]=el('input',{type:'text','aria-label':k in D?`Value of ${k}`:`Code of ${T[k]}`,spellcheck:'false',autocomplete:'off',autocapitalize:'off',maxlength:'60'});i.value=src();if(wide)i.className='wide';else i.size=8;i.addEventListener('input',()=>k in D?setD(k,i.value,i):setX(k,i.value));R[k]=r;r.append(a,i,b||'')}else r.append(el('span',{class:b||'',text:a}));return r};
  const nm=el('input',{type:'text','aria-label':'Name',maxlength:'12',autocomplete:'off'});
  $('#vc').append(row(0,'data','cm'),row('price','  price: '),row('cups','  cups:  '),row('name','  name:  '),row(0,'computed','cm'),row('sum','  sum:   ','',1),row('total','  total: ','',1),row(0,'template','cm'),row('hello','  {{ ',' }}',1),row('line','  {{ ',' }}',1),row('pay','  {{ ',' }}',1));
  OUT.forEach(k=>{const b=el('b'),i=el('i'),d=el('div',{class:'v-pt'},b,i);P[k]=[d,b,i];if(k==='hello')d.append(el('div',{class:'kn'},nm));if(k==='line')d.append(el('div',{class:'kn'},...[['−',-1,'One cup less'],['+',1,'One cup more']].map(([t,n,l])=>el('button',{type:'button',class:'btn quiet','aria-label':l,text:t,on:{click(){const v=Number(V.cups);if(v+n>=0)setD('cups',String(v+n))}}}))));$('#vp').append(d)});
  nm.addEventListener('input',()=>setD('name',"'"+nm.value.replace(/[\\']/g,'')+"'",nm));
  for(const k in D)V[k]=raw(k);nm.value=V.name;['sum','total',...OUT].forEach(k=>wake([k],1));OUT.forEach(show);
  $('#vt').append(...[['No discount',()=>setX('total','sum')],['Greeting counts cups',()=>setX('hello',"name + ', ' + cups + ' cups?'")],['Bill ignores the price',()=>setX('sum','cups * 15')]].map(([t,f])=>el('button',{type:'button',class:'btn quiet',text:t,on:{click:f}})));
  w.textContent='Type in any field, or use the page. Tinted lines have just run.'})();
/* chapters that are begun or solved are marked in the picture of the course */
if(typeof document!=='undefined')$$('.pic a[data-c]').forEach(a=>{const p=$(`#chapters .pg[data-slug="${a.dataset.c}"]`);if(!p||p.hidden)return;const f=p.classList.contains('full');a.classList.add(f?'done':'some');a.append(el('span',{class:'vh',text:f?' (all solved)':' (begun)'}))});
