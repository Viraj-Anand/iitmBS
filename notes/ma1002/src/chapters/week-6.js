sorter('d-pc',[['Arrange (permutation)','Lagana (permutation)'],['Choose (combination)','Chunna (combination)']],[
['Gold, silver and bronze among 8 runners','8 dhaavakon mein gold, silver, bronze',0,'Swapping two winners changes the result.','Do vijeta badalne se natija badalta hai.'],
['A committee of 3 from 8 people','8 logon mein se 3 ki committee',1,'A committee has no first member.','Committee mein koi pehla nahi.'],
['Seating 5 guests in 5 chairs in a row','5 kursiyon par 5 mehmaan',0,'Positions are different.','Jagahein alag hain.'],
['Picking 4 toppings for a pizza','Pizza ke 4 topping chunna',1,'The same pizza whatever the order.','Kisi bhi kram mein wahi pizza.'],
['President and secretary from a club','Club se president aur secretary',0,'The two posts differ.','Dono pad alag hain.'],
['Handshakes among 10 people','10 logon mein haath milana',1,'A with B is the same as B with A.','A-B aur B-A ek hi hai.']]);
(()=>{
  let n=5,k=2;const m=say(),pic=el('div');
  function draw(){const K=Math.min(k,n),all=fact(n),tog=fact(n-K+1)*fact(K);pic.replaceChildren(tab([L('case','case'),L('ways','tareeke')],[[L('all seatings','sab tareeke'),String(all)],[L('chosen ones together','chune hue saath'),`${n-K+1}! × ${K}! = ${tog}`],[L('not all together','sab saath nahi'),String(all-tog)]]));
    m.textContent=K===2?L(`With 2 friends, "never together" is ${all-tog}.`,`2 dost hon to "kabhi saath nahi" ${all-tog} hai.`):L(`"Not all together" still lets some of the ${K} sit side by side.`,`"Sab saath nahi" mein ${K} mein se kuch phir bhi paas baith sakte hain.`)}
  body('d-seat').append(slider(L('people','log'),3,8,1,n,v=>String(v),v=>{n=v;draw()}),slider(L('together','saath'),2,4,1,k,v=>String(v),v=>{k=v;draw()}),pic,m);onLang(draw);
})();
