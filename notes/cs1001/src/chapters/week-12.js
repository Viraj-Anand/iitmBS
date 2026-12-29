sorter('d-which',[['One loop','Ek loop'],['Dictionary','Dictionary'],['Nested loop','Nested loop'],['Recursion or DFS','Recursion ya DFS']],[
['Total sales of the whole shop','Poori dukaan ki kul bikri',0,'A single accumulator.','Ek hi accumulator.'],
['Total sales for every city','Har shehar ki kul bikri',1,'One entry per city.','Har shehar ki ek entry.'],
['Two students with the same birthday','Same birthday wale do students',2,'It is about pairs.','Ye jodiyon ka sawaal hai.'],
['All people reachable through friends of friends','Dost ke doston tak sab log',3,'Follow connections to any depth.','Kisi bhi gehraai tak jod.'],
['Highest mark in physics','Physics ke sabse zyada marks',0,'Keep the maximum.','Maximum rakho.']]);
trace('d-final',['best = 0, name = ""','for each s in students {','  if (s.city == "Pune" and s.marks > best) {','    best = s.marks; name = s.name','  }','}'],snap=>{
  let best=0,name='';snap(0,{best,name});for(const [n,c,m] of [['Asha','Pune',72],['Ravi','Agra',95],['Meena','Pune',88],['John','Pune',80]]){const s=`${n}, ${c}, ${m}`;snap(1,{s,best,name});snap(2,{s,best,name});if(c==='Pune'&&m>best){best=m;name=n;snap(3,{s,best,name})}}snap(5,{best,name})});
