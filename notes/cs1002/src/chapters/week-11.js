(()=>{
  const a=[10,20,30,40,50,60];let lo=1,hi=4;const pic=el('div'),m=say();
  function draw(){lo=Math.min(lo,hi);const sl=a.slice(lo,hi);
    pic.replaceChildren(el('pre',{text:`a = np.array(${JSON.stringify(a)})\na[${lo}:${hi}]`}),el('p',{text:'array('+JSON.stringify(sl)+')'}));
    m.textContent=L(`a[${lo}:${hi}] keeps ${sl.length} element(s), starting at index ${lo}.`,`a[${lo}:${hi}] se ${sl.length} element(s) bachte hain, index ${lo} se shuru.`)}
  body('d-arr').append(row(slider('low',0,5,1,lo,v=>String(v),v=>{lo=v;draw()}),slider('high',0,6,1,hi,v=>String(v),v=>{hi=v;draw()})),pic,m);onLang(draw)
})();
(()=>{
  const rows=[['Asha',72],['Ravi',45],['Meena',88],['John',60],['Sara',93]];let t=60;const pic=el('div'),m=say();
  function draw(){const sel=rows.filter(r=>r[1]>t);
    pic.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('tbody',{},...rows.map(r=>el('tr',{style:r[1]>t?'font-weight:700':'opacity:.35'},...r.map(c=>el('td',{text:String(c)}))))))));
    m.textContent=L(`df[df["marks"] > ${t}] keeps ${sel.length} row(s).`,`df[df["marks"] > ${t}] se ${sel.length} row(s) bachti hain.`)}
  body('d-df').append(slider('marks > ',0,100,5,t,v=>String(v),v=>{t=v;draw()}),pic,m);onLang(draw)
})();
