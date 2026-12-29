(()=>{
  const N=['A','B','C','D'],P=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],on=[true,true,false,true,false,false],pos=[[40,30],[180,30],[180,130],[40,130]];const pic=el('div'),m=say();
  function draw(){const g=svg(220,160,'graph');g.style.cssText='display:block;width:100%;max-width:300px';const d=[0,0,0,0];P.forEach(([a,b],i)=>{if(on[i]){d[a]++;d[b]++;g.append(S('path',{d:`M${pos[a][0]} ${pos[a][1]}L${pos[b][0]} ${pos[b][1]}`,style:'stroke:var(--a);stroke-width:2;fill:none'}))}});
    N.forEach((n,i)=>g.append(S('circle',{cx:pos[i][0],cy:pos[i][1],r:14,style:'fill:var(--bg);stroke:var(--a);stroke-width:2'}),S('text',{x:pos[i][0],y:pos[i][1]+4,'text-anchor':'middle',style:'font:13px sans-serif;fill:var(--ink)'},n)));
    pic.replaceChildren(g);const e=on.filter(x=>x).length;m.textContent=`degree: ${N.map((n,i)=>n+'='+d[i]).join(', ')}. edges = ${e}, sum of degrees = ${2*e}.`}
  body('d-graph').append(el('div',{class:'ctl'},...P.map(([a,b],i)=>btn(N[a]+'-'+N[b],()=>{on[i]=!on[i];draw()},'btn quiet'))),pic,m);onLang(draw);
})();
sorter('d-model',[['Node','Node'],['Edge','Edge']],[
['A city in a railway network','Railway network mein shehar',0,'Cities are the things being connected.','Shehar jodi jaane wali cheezein hain.'],
['A direct train between two cities','Do shehron ke beech seedhi train',1,'It is the connection.','Ye jod hai.'],
['A user of a social network','Social network ka user',0,'Users are the things.','Users cheezein hain.'],
['One user following another','Ek user ka doosre ko follow karna',1,'A directed connection.','Disha wala jod.'],
['Two students scoring above 90 in the same subject','Do students ka ek subject mein 90 se upar',1,'It relates a pair of students.','Ye do students ko jodta hai.'],
['A word in a text','Text ka ek shabd',0,'Words are the items to connect.','Shabd jodne wali cheezein hain.']]);
