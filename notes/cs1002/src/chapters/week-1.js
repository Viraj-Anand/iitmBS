(()=>{
  const items=[['"7"','str'],['7','int'],['7.0','float'],['True','bool'],['7 + 0.0','float'],['"7" + "0"','str'],['int("7")','int'],['7 == 7.0','bool']];
  let i=0;const pic=el('div'),m=say();
  function draw(){const[expr,t]=items[i];
    const opts=choice(L('Type','Type'),[['int','int'],['float','float'],['str','str'],['bool','bool']],'',v=>{
      m.textContent=v===t?L(`Right. type(${expr}) is ${t}.`,`Sahi. type(${expr}) ${t} hai.`):L(`Not quite. type(${expr}) is ${t}.`,`Thoda galat. type(${expr}) ${t} hai.`)});
    pic.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('pre',{text:`type(${expr})`}),opts,m,row(btn(L('Next','Aage'),()=>{i=(i+1)%items.length;m.textContent='';draw()})))}
  body('d-type').append(pic);onLang(draw)
})();
(()=>{
  let a=17,b=5,op='//';const pic=el('div'),m=say();
  function val(a,b,op){if(op==='//')return Math.floor(a/b);if(op==='%')return a%b;if(op==='/')return a/b;if(op==='**')return a**b;return a+b}
  function draw(){const r=val(a,b,op);
    pic.replaceChildren(el('pre',{text:`${a} ${op} ${b}`}),row(
      choice(L('Operator','Operator'),[['//','//'],['%','%'],['/','/'],['**','**'],['+','+']],op,v=>{op=v;draw()})));
    m.textContent=L(`${a} ${op} ${b} = ${nf(r,4)}. ${op==='//'?'Floor division drops the remainder.':op==='%'?'The modulo keeps only the remainder.':op==='/'?'Plain division always gives a float.':op==='**'?'This is a power, not a multiplication.':'Ordinary addition.'}`,
      `${a} ${op} ${b} = ${nf(r,4)}. ${op==='//'?'Floor division remainder hata deta hai.':op==='%'?'Modulo sirf remainder rakhta hai.':op==='/'?'Plain division hamesha float deta hai.':op==='**'?'Ye power hai, multiplication nahi.':'Seedha jod.'}`)}
  body('d-op').append(row(slider('a',2,30,1,a,v=>String(v),v=>{a=v;draw()}),slider('b',1,9,1,b,v=>String(v),v=>{b=v;draw()})),pic,m);onLang(draw)
})();
