sorter('d-cmd',[['ls'],['cp'],['mv'],['wc'],['man']],[
 ['Rename old.txt to new.txt','old.txt ka naam new.txt karo',2,'mv moves and renames.','mv move aur rename karta hai.'],
 ['Show hidden files too','Hidden files bhi dikhao',0,'ls -a includes dot files.','ls -a dot files bhi dikhata hai.'],
 ['Count the lines of a log','Log ki lines gino',3,'wc -l counts lines.','wc -l lines ginta hai.'],
 ['Keep a second copy of a folder','Folder ki doosri copy rakho',1,'cp -r copies a whole directory.','cp -r poori directory copy karta hai.'],
 ['Find out what the -S option of ls does','Pata karo ls ka -S option kya karta hai',4,'man ls is the manual.','man ls manual hai.']]);
(()=>{
  const on=new Set(['owner r','owner w','group r','others r']),out=el('div'),names=['owner','group','others'].flatMap(w=>['r','w','x'].map(p=>w+' '+p));
  function draw(){const s=names.map(n=>on.has(n)?n.slice(-1):'-').join('');out.replaceChildren(pre(`chmod ${A.oct(s)} file\n-${s}`),line(L(`Owner can ${s.slice(0,3)}, group ${s.slice(3,6)}, others ${s.slice(6)}.`,`Owner: ${s.slice(0,3)}, group: ${s.slice(3,6)}, others: ${s.slice(6)}.`)))}
  body('d-perm').append(chips('permissions',names,on,draw),out);onLang(draw);
})();
