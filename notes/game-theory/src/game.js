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
/* ten days next to a stranger with a fixed rule: 0 = high price, 1 = low price */
if(typeof document!=='undefined'){(()=>{
const U=[[4,0],[6,1]],D=10,R=[['Copies what you did the day before',(m,o,d)=>d?o[d-1]:0],['High until you go low once, then low for ever',(m,o)=>o.includes(1)?1:0],['Always low',()=>1],['Always high',()=>0],['Tests you: low on day 2, and again if you let it pass',(m,o,d)=>d===1?1:d<2?0:d===2?0:o[d-1]===1?1:d%2&&!o.slice(2).includes(1)?1:0]];
let who,me,he,over,best;const top=f=>{let b=0;for(let k=0;k<1<<D;k++){const a=[],h=[];let s=0;for(let d=0;d<D;d++){const y=f(h,a,d),x=k>>d&1;a.push(x);h.push(y);s+=U[x][y]}b=Math.max(b,s)}return b};
const sum=(a,b)=>a.reduce((s,x,i)=>s+U[x][b[i]],0);
function coins(g,n,x0,s){g.replaceChildren(...Array.from({length:n},(_,i)=>S('ellipse',{class:'coin',cx:x0+s*Math.floor(i/10)*27,cy:164-(i%10)*6,rx:11,ry:5})))}
function draw(t){const d=me.length,l=d-1;$('#g1').textContent=d?(me[l]?'Low':'High'):'?';$('#g2').textContent=d?(he[l]?'Low':'High'):'?';coins($('#gc1'),sum(me,he),340,1);coins($('#gc2'),sum(he,me),562,-1);
  const o=[];for(let i=0;i<D;i++){const x=318+i*29;o.push(S('text',{class:'hd',x:x+2,y:262},i+1));[[me,196],[he,218]].forEach(([a,y])=>{y+=0;o.push(i<a.length?S('circle',{cx:x+2,cy:y,r:a[i]?6.5:8,class:a[i]?'dlo':'dhi'}):S('circle',{cx:x+2,cy:y,r:2.5,class:'no'}))})}$('#gh').replaceChildren(...o);
  $('#ghi').disabled=$('#glo').disabled=over||d>=D;$$('#gg button').forEach(b=>b.disabled=over||d<2);if(over){$('#ghi').disabled=false;$('#ghi').textContent='Another stranger';$('#glo').hidden=true}else{$('#ghi').textContent='High price';$('#glo').hidden=false}
  $('#gw').textContent=t||(d<D?`Day ${d+1}. You have ${sum(me,he)}, the stranger ${sum(he,me)}.${d>1?' Guess whenever you are sure.':''}`:`Ten days are over: you ${sum(me,he)}, the stranger ${sum(he,me)}. Now guess the rule.`)}
function start(){who=Math.floor(Math.random()*R.length);me=[];he=[];over=false;best=top(R[who][1]);$('#gg').replaceChildren(...R.map(([n],i)=>btn(n,e=>{over=true;const ok=i===who;e.currentTarget.className=ok?'ok':'bad';const d=me.length;$$('#gg button')[who].className='ok';draw(ok?`Right, after ${d} days. With this neighbour ${best} would be possible in ten days${d===D?`, you have ${sum(me,he)}`:''}.`:`No. The rule was: ${R[who][0].toLowerCase()}.`)},'')));draw('Choose your first price. Then watch how the stranger answers.')}
const play=x=>{if(over){start();return}const d=me.length;if(d>=D)return;const y=R[who][1](he,me,d);me.push(x);he.push(y);draw()};
$('#ghi').addEventListener('click',()=>play(0));$('#glo').addEventListener('click',()=>play(1));start()})()}
/* chapters that are begun or solved are marked in the picture of the course */
if(typeof document!=='undefined')$$('.pic a[data-c]').forEach(a=>{const p=$(`#chapters .pg[data-slug="${a.dataset.c}"]`);if(!p||p.hidden)return;const f=p.classList.contains('full');a.classList.add(f?'done':'some');a.append(el('span',{class:'vh',text:f?' (all solved)':' (begun)'}))});
