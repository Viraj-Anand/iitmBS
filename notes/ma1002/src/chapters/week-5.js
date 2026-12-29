(()=>{
  let s=3,t=2;const pic=el('div'),m=say();
  function draw(){const rows=Array.from({length:s},(_,i)=>['S'+(i+1),...Array.from({length:t},(_,j)=>`S${i+1}+T${j+1}`)]);pic.replaceChildren(tab([L('shirt','shirt'),...Array.from({length:t},(_,j)=>'T'+(j+1))],rows));
    m.textContent=L(`Shirt and trouser together: ${s} × ${t} = ${s*t} outfits. Picking just one garment: ${s} + ${t} = ${s+t} choices.`,`Shirt aur pant saath: ${s} × ${t} = ${s*t} outfit. Sirf ek kapda chunna: ${s} + ${t} = ${s+t} choice.`)}
  body('d-menu').append(slider(L('shirts','shirt'),1,5,1,s,v=>String(v),v=>{s=v;draw()}),slider(L('trousers','pant'),1,4,1,t,v=>String(v),v=>{t=v;draw()}),pic,m);onLang(draw);
})();
sorter('d-rule',[['Add','Jodo'],['Multiply','Guna']],[
['Go to Pune by one of 3 trains or one of 2 buses','3 train ya 2 bus mein se ek se Pune jaana',0,'You use only one of them.','Sirf ek hi use hoga.'],
['Set a 4 digit PIN','4 ank ka PIN banana',1,'All four positions must be filled.','Chaaron jagah bharni hain.'],
['Go from A to B (3 roads) and then B to C (4 roads)','A se B (3 raaste), phir B se C (4 raaste)',1,'One step and then another.','Ek step phir doosra.'],
['Pick one book from 5 maths or 6 physics books','5 maths ya 6 physics mein se ek kitaab',0,'One book, from non overlapping groups.','Ek kitaab, alag alag samooh se.'],
['Toss a coin and roll a die','Sikka uchhaalo aur paasa phenko',1,'Both happen: 2 × 6.','Dono hote hain: 2 × 6.'],
['Choose a password that has length 2 or length 3','Password ki lambai 2 ya 3',0,'Count each length separately, then add.','Har lambai alag gino, phir jodo.']]);
