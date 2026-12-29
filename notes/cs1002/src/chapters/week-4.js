(()=>{
  let hi=10,mod=2;const pic=el('div'),m=say();
  function draw(){const L=[];for(let x=0;x<hi;x++)if(mod===0||x%mod===0)L.push(x);
    pic.replaceChildren(el('pre',{text:`[x for x in range(${hi})${mod?` if x % ${mod} == 0`:''}]`}),el('p',{text:'['+L.join(', ')+']'}));
    m.textContent=L(`The comprehension builds a list of ${L.length} items.`,`Comprehension se ${L.length} items ki list banti hai.`)}
  body('d-comp').append(row(slider('range',4,16,1,hi,v=>String(v),v=>{hi=v;draw()}),choice(L('filter','filter'),[[L('none','koi nahi'),0],['even',2],['multiple of 3',3]],mod,v=>{mod=v;draw()})),pic,m);onLang(draw)
})();
