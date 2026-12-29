(()=>{
  const D={Asha:82,Ravi:91,Meena:67};let k='Asha';const pic=el('div'),m=say();
  function draw(){const has=k in D;pic.replaceChildren(tab(['expression',L('result','natija')],[[`isKey(D, "${k}")`,has?'True':'False'],[`D["${k}"]`,has?String(D[k]):'error'],['keys(D)',JSON.stringify(Object.keys(D))],['length(keys(D))','3']]));
    m.textContent=has?L('The key exists, so reading it is safe.','Key hai, padhna safe hai.'):L('No such key. Always test with isKey first.','Ye key nahi. Pehle isKey se jaancho.')}
  body('d-look').append(el('p',{text:'D = {"Asha": 82, "Ravi": 91, "Meena": 67}'}),choice('k',[['Asha','Asha'],['Ravi','Ravi'],['John','John']],k,v=>{k=v;draw()}),pic,m);onLang(draw);
})();
trace('d-dict',['D = {}','foreach x in items {','  if (isKey(D, x.city))','    D[x.city] = D[x.city] + x.amount','  else','    D[x.city] = x.amount','}'],snap=>{
  const D={};snap(0,{D});for(const [c,a] of [['Pune',100],['Agra',50],['Pune',70],['Delhi',20],['Agra',30]]){const x=c+', '+a;snap(1,{x,D});snap(2,{x,D});if(c in D){D[c]+=a;snap(3,{x,D})}else{D[c]=a;snap(5,{x,D})}}snap(6,{D})});
