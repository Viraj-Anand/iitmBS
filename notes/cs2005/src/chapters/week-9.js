(()=>{
  const D=[5,2,8,2,9,4];const O={filter:['filter(x -> x > 3)',a=>a.filter(x=>x>3)],distinct:['distinct()',a=>[...new Set(a)]],sorted:['sorted()',a=>[...a].sort((x,y)=>x-y)],map:['map(x -> x * 2)',a=>a.map(x=>x*2)],limit:['limit(3)',a=>a.slice(0,3)]};
  let p=[];const out=el('div'),m=say();
  function draw(){let v=D;const rows=[['Stream.of('+D.join(', ')+')',D.join(', ')]];p.forEach(k=>{v=O[k][1](v);rows.push(['.'+O[k][0],v.join(', ')])});
    out.replaceChildren(row(...Object.keys(O).map(k=>btn(O[k][0],()=>{p.push(k);draw()})),btn(L('clear','saaf'),()=>{p=[];draw()},'btn quiet')),tbl([L('step','kadam'),L('values after it','uske baad')],rows));
    m.textContent=L(`A count() at the end would give ${v.length}. Order of steps matters.`,`Aakhir mein count() ${v.length} dega. Kadmon ka kram mayne rakhta hai.`)}
  body('d-pipe').append(out,m);onLang(draw);
})();
(()=>{
  let tr={id:false,name:false,pwd:true};const out=el('div'),m=say(),val={id:['101','0'],name:['Asha','null'],pwd:['abc','null']},type={id:'int',name:'String',pwd:'String'};
  function draw(){out.replaceChildren(...Object.keys(tr).map(k=>row(el('span',{class:'lab',text:k}),choice(k,[['saved',false],['transient',true]],tr[k],v=>{tr[k]=v;draw()}))),pre('class User implements Serializable {\n'+Object.keys(tr).map(k=>`  private ${tr[k]?'transient ':''}${type[k]} ${k};`).join('\n')+'\n}'),tbl(['field',L('before','pehle'),L('after reading back','wapas padhne par')],Object.keys(tr).map(k=>[k,val[k][0],val[k][tr[k]?1:0]])));
    m.textContent=L('A transient field gets the default value of its type.','Transient field ko type ki default value milti hai.')}
  body('d-ser').append(out,m);onLang(draw);
})();
