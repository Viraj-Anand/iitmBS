sorter('d-error',[['Correct','Sahi'],['Wrong','Galat']],[
['Let us discuss about it.','Let us discuss about it.',1,'Say: discuss it.','Kaho: discuss it.'],['She is senior to me.','She is senior to me.',0,'senior takes to.','senior ke saath to.'],['One of my friend is here.','One of my friend is here.',1,'Say: one of my friends.','Kaho: one of my friends.'],['The dog wagged its tail.','The dog wagged its tail.',0,'Possessive its.','Adhikaar wala its.'],['This is more better.','This is more better.',1,'better is already comparative.','better pehle se comparative.'],['Please return the book.','Please return the book.',0,'No back needed.','back ki zarurat nahi.']]);
(()=>{
  let a=20,b=45;const pic=el('div'),m=say();
  function draw(){const g=svg(200,120,'two bars');g.style.cssText='display:block;width:100%;max-width:260px';[[a,40,'2023'],[b,120,'2024']].forEach(([v,x,y])=>g.append(S('rect',{x,y:100-v,width:40,height:v,style:'fill:var(--a)'}),S('text',{x:x+20,y:115,'text-anchor':'middle',style:'font:11px sans-serif;fill:var(--ink)'},y)));pic.replaceChildren(g);
    const d=b-a,how=Math.abs(d)>=20?'sharply':Math.abs(d)>=8?'steadily':'slightly';m.textContent=d===0?`Sales remained stable at ${a} units.`:`Sales ${d>0?'rose':'fell'} ${how} by ${Math.abs(d)} units, from ${a} to ${b}.`}
  body('d-chart').append(slider('2023',0,90,5,a,v=>String(v),v=>{a=v;draw()}),slider('2024',0,90,5,b,v=>String(v),v=>{b=v;draw()}),pic,m);onLang(draw);
})();
