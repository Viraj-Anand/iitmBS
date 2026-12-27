/* Sixty-four threads */
(()=>{
  const m=say(),g=el('div',{style:'display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:3px;max-width:520px;margin:12px 0','aria-hidden':'true'}),c=Array.from({length:64},()=>el('span',{style:'height:26px;border-radius:3px;border:1px solid var(--rule)'}));g.append(...c);
  let goal,left,n,way='',done;const paint=()=>c.forEach((s,i)=>{s.style.background=done&&i===goal?'var(--g)':left.includes(i)?'var(--mut)':'transparent'});
  const start=()=>{goal=Math.floor(Math.random()*64);left=Array.from({length:64},(_,i)=>i);n=0;done=false;way='';paint();m.textContent='The filled fields are the threads that are still possible.'};
  const end=()=>{done=true;paint();m.textContent=`Found after ${n} trial${n===1?'':'s'}. `+(way==='h'?'Halving always needs 6.':way==='o'?'One after the other needs 32 to 33 on average.':'You mixed both ways.')};
  const one=()=>{if(done)start();way=way&&way!=='o'?'x':'o';const k=left[Math.floor(Math.random()*left.length)];n++;if(k===goal){left=[k];return end()}left=left.filter(x=>x!==k);paint();m.textContent=`Trial ${n}: thread ${k+1} burned out. ${left.length} are left.`};
  const half=()=>{if(done)start();if(left.length===1){n++;return end()}way=way&&way!=='h'?'x':'h';const a=left.slice(0,Math.ceil(left.length/2)),b=left.slice(a.length);n++;left=a.includes(goal)?a:b;if(left.length===1)return end();paint();m.textContent=`Trial ${n}: it must be in the ${left===a?'first':'second'} half. ${left.length} are left.`};
  body('d-half').append(g,row(btn('Test one thread',one),btn('Compare two halves',half),btn('New threads',start,'btn quiet')),m);start();
})();
/* Luck, trial or method? */
vQuiz('d-kind',[
 ['A chemist wants a very strong glue and gets a very weak one. Years later a colleague needs bookmarks that do not fall out.',['Luck that somebody recognised','Trial and error','A method'],0,'The weak glue was not wanted. Its use was seen later. This is how sticky notes came about.'],
 ['A cook changes only the amount of salt and tastes twelve pots one after the other.',['Luck that somebody recognised','Trial and error','A method'],1,'Twelve cheap trials, one after the other.'],
 ['A team writes: the case must be large for the hand and small for the pocket. It looks through a list of principles and chooses "nested doll".',['Luck that somebody recognised','Trial and error','A method'],2,'Contradiction, principle, solution: this can be repeated.'],
 ['An engineer has a walk with his dog and wonders why burrs stick so well to its coat.',['Luck that somebody recognised','Trial and error','A method'],0,'Nobody was looking for a fastener on this walk. He took a burr home and examined it.'],
 ['A baker keeps a table: flour, water, time, result. After 40 loaves she has the right bread.',['Luck that somebody recognised','Trial and error','A method'],1,'She tries and writes it down.'],
 ['A hospital wants shorter waiting times. It visits an airport, compares the steps, and carries three of them over.',['Luck that somebody recognised','Trial and error','A method'],2,'A goal, and a planned look into another field.'],
 ['A power line of a new length is planned from the example of a shorter one, with a contract signed before the building starts.',['Luck that somebody recognised','Trial and error','A method'],2,'Goal, model, plan, contract.']],
 'Was there a goal? Was there a plan?','Ask what came first: the event, the many attempts, or the plan.');
