(()=>{
  const items=[
   [L('Deciding whether int("7") + 3 is 10 or an error','int("7") + 3, 10 hai ya error'),'week-1'],
   [L('Tracing an if-elif-else chain with marks','marks ke saath if-elif-else chain chalaana'),'week-2'],
   [L('Counting how many times a loop body runs with range()','range() ke saath loop body kitni baar chalti hai'),'week-3'],
   [L('Reading a value out of a list of lists, M[i][j]','list ki list se value padhna, M[i][j]'),'week-4'],
   [L('Using .get() so a missing dictionary key does not crash the program','.get() se missing dictionary key program crash na kare'),'week-5'],
   [L('Unwinding a recursive call down to its base case','recursive call ko base case tak kholna'),'week-9'],
   [L('Catching a ValueError around int(input())','int(input()) ke around ValueError pakadna'),'week-10'],
  ];
  let i=0,right=0;const pic=el('div'),m=say();
  const weeks=[['week-1','Week 1'],['week-2','Week 2'],['week-3','Week 3'],['week-4','Week 4'],['week-5','Week 5'],['week-9','Week 9'],['week-10','Week 10']];
  function draw(){const it=items[i];
    if(!it){pic.replaceChildren(el('p',{text:L(`You matched ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group'},...weeks.map(([v,n])=>btn(n,()=>{const ok=v===it[1];if(first&&ok)right++;first=false;m.textContent=ok?L('Right.','Sahi.'):L('Not this one.','Ye nahi.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    pic.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:it[0]}),r,m,row(nx))}
  body('d-sort').append(pic);onLang(draw)
})();
