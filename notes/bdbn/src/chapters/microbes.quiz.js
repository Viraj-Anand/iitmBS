const Q=require('../mq.js');
module.exports=({group,num,mcq,multiq,nm,mc,multi,r,tbl})=>{
mc('fireq','A reaction needs glucose and ATP. The pool holds glucose but not ATP. In the guided search, what happens?',
[['It waits until ATP is in the pool',1,'Right. All reactants must be present.'],
 ['It fires, because one reactant is present',0,'That is a plain breadth-first search, not chemistry.'],
 ['It is removed from the network',0,'It stays, and may fire later.'],
 ['It fires at half rate',0,'The search has no rates, only reachability.']],
'How many of its reactants must be available?',
'A reaction fires only when every reactant is in the pool. If ATP arrives later it fires then; if never, it is stuck.');

nm('msiq',[[38,28],[38,29],[20,5],[12,12],[40,6]],(a,t)=>({
 q:`<p>Organism A has ${a} stuck reactions when grown alone and ${t} when grown with B. What is A's metabolic support index from B? Give three decimal places.</p>`,
 a:+(1-t/a).toFixed(3),tol:.0015,
 w:[[+(t/a).toFixed(3),'That is the share still stuck; subtract it from 1.'],[+((a-t)/t).toFixed(3),'Divide by the stuck reactions alone, not together.']].filter(x=>Math.abs(x[0]-(1-t/a))>.002),
 h:'1 minus stuck together over stuck alone.',
 s:`<p>$1-${t}/${a}=${r(1-t/a,3)}$.</p>`}));

group('Compute');
num('Index both ways','index',[[10,4,6,6],[8,2,15,12],[5,1,8,2]],(a,ta,b,tb)=>({
 q:`<p>A has ${a} stuck reactions alone and ${ta} with B. B has ${b} alone and ${tb} with A. By how much does A's index exceed B's? Give three decimal places.</p>`,
 a:+((1-ta/a)-(1-tb/b)).toFixed(3),tol:.0015,
 w:[[+((1-tb/b)-(1-ta/a)).toFixed(3),'Check the order: A minus B.'],[+((a-ta)-(b-tb)).toFixed(3),'Use the indices, not the counts.']].filter(x=>Math.abs(x[0]-((1-ta/a)-(1-tb/b)))>.002),
 h:'Compute each index, then subtract.',
 s:`<p>$(1-${ta}/${a})-(1-${tb}/${b})=${r(1-ta/a,3)}-${r(1-tb/b,3)}=${r((1-ta/a)-(1-tb/b),3)}$.</p>`}));

num('Scope size','bfs',[[0],[1],[2]],k=>{const A=[['A1',['sugar'],['x'],'A'],['A2',['x'],['acetate'],'A'],['A3',['lactate'],['y'],'A'],['A4',['y','x'],['bio'],'A']],
 B=[['B1',['acetate'],['z'],'B'],['B2',['z'],['lactate'],'B'],['B3',['H2'],['w'],'B']],R=[A,B,A.concat(B)][k],sc=Q.mqScope(R,['sugar']),n=Object.keys(sc.have).length;
 const L=R.map(r=>r[0]+': '+r[1].join(' + ')+' → '+r[2].join(' + ')).join('; ');return{
 q:`<p>Seeds: sugar only. Reactions: ${L}. How many metabolites are in the scope, seeds included?</p>`,
 a:n,tol:.01,w:[[n+1,'Do not count metabolites that are never made.'],[n-1,'Include the seed.']].filter(x=>x[0]>0&&x[0]!==n),
 h:'Fire everything that can fire, then count the pool.',
 s:`<p>The pool ends as ${Object.keys(sc.have).join(', ')}: ${n} metabolites.</p>`}});

group('Understand');
multiq('Graph models of communities','choice','Which are reasons to model a community with graphs rather than flux balance?',
[['No community objective is needed',1],['Draft models with uncurated stoichiometry are enough',1],['It scales to many species',1],['It predicts the flux through each reaction',0],['It needs no seed metabolites',0]],
'What does each method need as input, and what does it give?',
'Graph methods ask what is reachable from the seeds, so they need seeds but no objective and no curated stoichiometry. They do not give fluxes.');

mcq('Asymmetry','index','B unlocks many of A\u2019s stuck reactions, but A unlocks almost none of B\u2019s. What do the two indices say?',
[['A\u2019s index is high and B\u2019s is low',1,'Right. The index is directional.'],
 ['Both are equal, since they share a medium',0,'The index is not symmetric.'],
 ['B\u2019s index is high',0,'B receives little help.'],
 ['Neither can be computed',0,'Each needs only its own stuck counts.']],
'Whose stuck reactions does each index count?',
'MSI of A given B counts A\u2019s reactions that B unlocks; the reverse counts B\u2019s. They differ in general.');
// worked problems: the same kind with a twist
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`.replace('<p></p>',''),a,w,h,s:`<p>${s}.</p>`,...(tol?{tol}:{})});
nm('p_index',[[27,15],[50,40],[36,9]],(a,b)=>pz(`A microbe has $${a}$ stuck reactions alone and $${b}$ with a partner. What is its support index?`,1-b/a,[[b/a,'That is the share that is still stuck.'],[a-b,'Divide by the number alone.']],'1 minus the share that is left.',`$1-${b}/${a}=${r(1-b/a)}$`,.006));
nm('p_both',[[29,.4],[40,.35],[60,.75]].map(([a,m])=>[Math.round(a/5)*5,m]),(a,m)=>pz(`Alone, a microbe has $${a}$ stuck reactions. With a partner its index is $${m}$. How many reactions are still stuck?`,a*(1-m),[[a*m,'Those are the ones that were relieved.']],'What is left is 1 minus the index.',`$${a}\\cdot(1-${m})=${r(a*(1-m))}$`,.1));
mc('p_zero','A has a support index of 0 with B, and B has 0.6 with A. What does this describe?',[['B profits from A, but A does not profit from B',1,'Right. The help goes one way.'],['Both profit equally',0,'The two values differ.'],['A dies without B',0,'A gets nothing from B.'],['They compete for the same food',0,'The index does not measure competition.']],'Read each value in its own direction.','The index of B with A says how much A helps B.');
nm('p_fire',[[[['s'],['a']],[['a','x'],['b']],[['a'],['c']],[['c'],['d']]],[[['s'],['a']],[['a'],['b']],[['b','y'],['c']],[['c'],['d']]],[[['x'],['a']],[['s'],['b']],[['b'],['c']],[['b','c'],['d']]]].map(R=>[R]),R=>{const have=new Set(['s']);let n=0,ch=true,on=new Set();while(ch){ch=false;R.forEach((q,i)=>{if(!on.has(i)&&q[0].every(z=>have.has(z))){on.add(i);q[1].forEach(z=>have.add(z));ch=true}})}n=R.length-on.size;return pz(`Only s is in the medium. The reactions are ${R.map((q,i)=>(i+1)+': '+q[0].join(' + ')+' → '+q[1].join(' + ')).join('; ')}. How many are stuck?`,n,[[R.length-n===n?-1:R.length-n,'Those are the ones that fire.'],[n+1,'Go round once more. New metabolites can start more reactions.']],'Go round until nothing new appears.',`${[...on].map(i=>i+1).sort().join(', ')} fire, $${n}$ stay stuck`,.1)});
};
