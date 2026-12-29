(()=>{const CASES=[
 {name:'P1 holds R1, wants R2; P2 holds R2, wants R1',edges:[['P1','holds','R1'],['P1','wants','R2'],['P2','holds','R2'],['P2','wants','R1']],cycle:true,who:'P1 and P2'},
 {name:'P1 holds R1, wants R2; P2 holds R2, wants nothing',edges:[['P1','holds','R1'],['P1','wants','R2'],['P2','holds','R2']],cycle:false},
 {name:'P1 holds R1, wants R2; P2 holds R2, wants R3; P3 holds R3, wants R1',edges:[['P1','holds','R1'],['P1','wants','R2'],['P2','holds','R2'],['P2','wants','R3'],['P3','holds','R3'],['P3','wants','R1']],cycle:true,who:'P1, P2 and P3'}];
 let k=0;const BOX=body('d-rag'),m=say();
 const ask=c=>{m.textContent=c.cycle?L(`Yes: following the edges makes a cycle through ${c.who}, each waiting on the next.`,`Haan: edges follow karne se ${c.who} ka cycle banta hai, har ek agle ka intezaar karta hua.`):L('No: there is no cycle, so someone will eventually get what they need.','Nahi: koi cycle nahi hai, isliye kisi na kisi ko wo mil jaayega jiski zaroorat hai.')};
 const draw=()=>{const c=CASES[k],list=el('ul',{},...c.edges.map(([a,r,b])=>el('li',{text:`${a} ${r==='holds'?L('holds','ke paas hai'):L('wants','maang raha hai')} ${b}`})));
   const ctl=row(btn(L('Is there a deadlock?','Deadlock hai kya?'),()=>ask(c)));
   BOX.replaceChildren(CASES.length>1?row(choice('case',CASES.map((x,i)=>['Case '+(i+1),i]),k,v=>{k=v;draw()})):'',list,ctl,m)};
 draw();onLang(draw);
})();
sorter('d-philosophers',['Everyone eats eventually','Deadlock, no one eats'],[
 ['All five philosophers pick up their left fork at the same instant, then wait for their right.','',1,'Every fork is now held by someone waiting for another fork: a perfect circular wait.'],
 ['Four of the five pick up their left fork; the fifth picks up their right fork first.','',0,'The asymmetry breaks the cycle: the fifth philosopher can get both forks and eat, freeing a fork for a neighbour.'],
 ['Only four philosophers are allowed to even try picking up forks at once, out of five.','',0,'With one seat empty, at least one of the four trying can always get both forks.'],
 ['All five pick up a fork, decide it is not enough, put it down, and all pick it back up at the same instant, forever.','',1,'This is a live, repeating circular wait: no one ever progresses, even though no one is strictly blocked forever on one fork.']
]);
