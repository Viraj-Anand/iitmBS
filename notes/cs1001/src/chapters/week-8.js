trace('d-group',['D = {}','foreach x in students {','  if (isKey(D, x.city))','    D[x.city] = D[x.city] ++ [x.name]','  else D[x.city] = [x.name]','}'],snap=>{
  const D={};snap(0,{D});for(const [n,c] of [['Asha','Pune'],['Ravi','Agra'],['Meena','Pune'],['John','Pune']]){const x=n+', '+c;snap(1,{x,D});snap(2,{x,D});if(c in D){D[c]=[...D[c],n];snap(3,{x,D})}else{D[c]=[n];snap(4,{x,D})}}snap(5,{D})});
(()=>{
  let mine=[5,6,7];const pic=el('p',{style:'font-family:monospace'}),m=say();
  const show=t=>{pic.textContent='A = ['+mine.join(', ')+']';m.textContent=t||L('Call a procedure.','Koi procedure bulao.')};
  body('d-side').append(pic,row(btn(L('Call: append 9 to the parameter','Bulao: parameter mein 9 jodo'),()=>{mine.push(9);show(L('The procedure changed the list you passed in: a side effect.','Procedure ne tumhari di hui list badal di: side effect.'))}),btn(L('Call: build and return a new list','Bulao: nayi list banao aur lautao'),()=>{const B=[...mine,9];show(L(`It returned [${B.join(', ')}] and A is unchanged.`,`Lautayi [${B.join(', ')}], A waisi hi hai.`))}),btn(L('Reset','Reset'),()=>{mine=[5,6,7];show()},'btn quiet')),m);onLang(()=>show());
})();
