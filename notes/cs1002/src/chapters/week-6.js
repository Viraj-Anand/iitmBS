(()=>{
  const items=[
   ['def add_all(L):\n    total = 0\n    for x in L:\n        total = total + x\n        return total\nadd_all([1, 2, 3])','1','en',L('The return is indented inside the loop, so the function stops after the first item instead of adding them all.','return loop ke andar indent hai, isliye function pehle item ke baad hi ruk jaata hai, sab jodta nahi.')],
   ['def square_list(L):\n    return [x * x for x in L]\nsquare_list([2, 3, 4])','[4, 9, 16]','ok',L('This one is correct: the comprehension squares every item and returns a new list.','Ye sahi hai: comprehension har item ko square karta hai aur nayi list deta hai.')],
   ['count = 0\nfor word in ["a", "bb", "ccc"]:\n    if len(word) > 1:\n        count += 1\nprint(count)','2','ok',L('Correct: only "bb" and "ccc" have length greater than 1.','Sahi: sirf "bb" aur "ccc" ki length 1 se zyada hai.')],
  ];
  let i=0;const pic=el('div'),m=say();
  function draw(){const[code,,kind,note]=items[i];
    pic.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('pre',{text:code}),
      row(btn(L('Has a bug','Bug hai'),()=>check('bug')),btn(L('Correct as is','Sahi hai'),()=>check('ok'),'btn quiet')));
    function check(guess){m.textContent=(guess==='bug')===(kind==='en')?L('Right. ','Sahi. ')+note:L('Not quite. ','Thoda galat. ')+note}
    pic.append(m,row(btn(L('Next','Aage'),()=>{i=(i+1)%items.length;m.textContent='';draw()})))}
  body('d-mix1').append(pic);onLang(draw)
})();
