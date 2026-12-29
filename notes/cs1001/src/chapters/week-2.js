(()=>{
  const S1=[['Asha',82,'Pune'],['Ravi',91,'Delhi'],['Meena',67,'Pune'],['John',55,'Delhi'],['Sara',88,'Pune']];let op='and';const pic=el('div'),m=say();
  const f={'and':s=>s[1]>80&&s[2]==='Pune','or':s=>s[1]>80||s[2]==='Pune','not and':s=>!(s[1]>80&&s[2]==='Pune'),'not or':s=>!(s[1]>80||s[2]==='Pune')};
  function draw(){pic.replaceChildren(tab(['name','marks','city',L('chosen','chuna')],S1.map(s=>[...s.map(String),f[op](s)?'True':'False'])));m.textContent=L(`A = marks > 80, B = city is Pune. "${op}" chooses ${S1.filter(f[op]).length} of 5.`,`A = marks > 80, B = city Pune. "${op}" se 5 mein se ${S1.filter(f[op]).length}.`)}
  body('d-filter').append(choice(L('Join','Jodo'),[['A and B','and'],['A or B','or'],['not (A and B)','not and'],['not (A or B)','not or']],op,v=>{op=v;draw()}),pic,m);onLang(draw);
})();
trace('d-max',['first = 0, second = 0','for each v in the cards {','  if (v > first) {','    second = first','    first = v','  } else if (v > second) {','    second = v','  }','}'],snap=>{
  let first=0,second=0,v='none';snap(0,{v,first,second});for(const x of [40,75,60,90,80]){v=x;snap(1,{v,first,second});snap(2,{v,first,second});if(x>first){second=first;snap(3,{v,first,second});first=x;snap(4,{v,first,second})}else{snap(5,{v,first,second});if(x>second){second=x;snap(6,{v,first,second})}}}snap(8,{v,first,second})});
