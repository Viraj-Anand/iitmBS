(()=>{
  const items=[
   ['counts = {}\nfor x in [1, 2, 2, 3, 3, 3]:\n    counts[x] = counts.get(x, 0) + 1\nprint(counts[3])','3','ok',L('Correct: 3 appears three times, and get(x, 0) safely starts each new key at 0.','Sahi: 3 teen baar aata hai, aur get(x, 0) har nayi key ko 0 se shuru karta hai.')],
   ['counts = {}\nfor x in [1, 2, 2, 3]:\n    counts[x] = counts[x] + 1\nprint(counts)','KeyError','en',L('counts[x] fails the first time x is seen, since the key does not exist yet; it needed .get(x, 0).','counts[x] pehli baar x dikhte hi fail ho jaata hai, kyunki key abhi hai hi nahi; isko .get(x, 0) chahiye tha.')],
   ['d = {"a": [1, 2], "b": [3]}\ntotal = sum(len(v) for v in d.values())\nprint(total)','3','ok',L('Correct: the lengths of the two lists, 2 and 1, add up to 3.','Sahi: dono lists ki lengths, 2 aur 1, mila kar 3 hoti hai.')],
  ];
  let i=0;const pic=el('div'),m=say();
  function draw(){const[code,,kind,note]=items[i];
    pic.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('pre',{text:code}),
      row(btn(L('Has a bug','Bug hai'),()=>check('bug')),btn(L('Correct as is','Sahi hai'),()=>check('ok'),'btn quiet')));
    function check(guess){m.textContent=(guess==='bug')===(kind==='en')?L('Right. ','Sahi. ')+note:L('Not quite. ','Thoda galat. ')+note}
    pic.append(m,row(btn(L('Next','Aage'),()=>{i=(i+1)%items.length;m.textContent='';draw()})))}
  body('d-mix2').append(pic);onLang(draw)
})();
