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
/* landing page: three steps of preparation, two models. The scores were computed with scikit-learn: 400 invented customers to learn from, 1000 new ones, mean of 30 runs. Key: model, gaps filled, scaled, cities as columns */
if(typeof document!=='undefined')(()=>{const SC={k000:54,l000:64,k001:54,l001:77,k010:60,l010:64,k011:75,l011:77,k100:54,l100:67,k101:54,l101:87,k110:64,l110:67,k111:84,l111:87},
  CT=['Agra','Delhi','Kochi','Patna','Pune','Surat'],R=[[34,2,52000,7,1],[61,0,null,3,1],[27,5,38500,null,0],[45,3,61000,6,0],[null,4,47500,9,1],[52,1,29000,4,0]],MED=[44,0,48000,5],SD=[15.3,1,14000,2.2],
  st={m:'k',f:0,s:0,e:0},t=$('#mt'),D=Array.from({length:100},()=>el('i'));$('#md').append(...D);
  const B=[['f','Fill the gaps'],['s','Scale the numbers'],['e','A column for each city']].map(([k,n])=>{const b=el('button',{type:'button','aria-pressed':'false',text:n,on:{click(){st[k]^=1;b.setAttribute('aria-pressed',String(!!st[k]));draw()}}});return b});$('#msw').append(...B);
  const M=[['k','Neighbours'],['l','Line']].map(([k,n])=>el('button',{type:'button','aria-pressed':String(k==='k'),text:n,on:{click(){st.m=k;M.forEach((b,i)=>b.setAttribute('aria-pressed',String('kl'[i]===k)));draw()}}}));$('#mmo').append(...M);
  const num=(v,j)=>{const g=v==null;if(g&&!st.f)return el('td',{class:'gap',text:'?'});const x=g?MED[j]:v;return el('td',g?{class:'new'}:{},st.s?((x-[44,0,48000,5][j])/SD[j]).toFixed(1).replace('-','−').replace('−0.0','0.0'):x.toLocaleString('en-IN'))};
  function draw(){const v=SC[st.m+st.f+st.s+st.e];
    t.replaceChildren(el('thead',{},el('tr',{},...['Age','City','Income','Visits','Came back'].map(h=>el('th',{scope:'col',text:h})))),el('tbody',{},...R.map(r=>{const c=st.e?el('td',{},el('span',{class:'hot','aria-hidden':'true'},...CT.map((_,i)=>el('i',i===r[1]?{class:'on'}:{}))),el('span',{class:'cn',text:CT[r[1]]})):el('td',{text:`${CT[r[1]]} ${r[1]}`});
      return el('tr',!st.f&&r.includes(null)?{class:'out'}:{},num(r[0],0),c,num(r[2],2),num(r[3],3),el('td',{text:r[4]?'yes':'no'}))})));
    $('#mn').textContent=st.f?'Gaps now hold the middle value of their column.':'Rows with a gap are thrown away. About a third of all rows.';
    $('#ms').textContent=v;D.forEach((d,i)=>d.className=i<v?'on':'');
    $('#mw').textContent=st.m==='k'?(!st.s?'Income has the largest numbers, so income alone decides who is a neighbour. Age, city and visits hardly count.':!st.e?'Now all columns count. But Agra 0 and Delhi 1 look like close relatives, and that is only the alphabet.':!st.f?'Good neighbours at last. But every new customer with a gap gets the same guess.':'Each step has paid off. Same model, same customers, a very different result.')
      :(!st.e?'The line takes the number of a city for an amount: Surat 5 counts as more than Agra 0. No line can repair that.':!st.f?'Each city has its own weight now. But every new customer with a gap gets the same guess.':st.s?'The best result. Take scaling away: this line does not need it.':'The best result, even without scaling. The weights of a line adapt to large numbers.')}
  draw()})();
/* chapters that are begun or solved are marked in the picture of the course */
if(typeof document!=='undefined')$$('.pic a[data-c]').forEach(a=>{const p=$(`#chapters .pg[data-slug="${a.dataset.c}"]`);if(!p||p.hidden)return;const f=p.classList.contains('full');a.classList.add(f?'done':'some');a.append(el('span',{class:'vh',text:f?' (all solved)':' (begun)'}))});
