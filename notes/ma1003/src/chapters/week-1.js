(()=>{
  const M=[[2,0,1],[-1,3,4],[5,2,0]];let row=0;const pic=el('div'),m=say();
  function minor(M,r,c){return M.filter((_,i)=>i!==r).map(row=>row.filter((_,j)=>j!==c))}
  function det2(m){return m[0][0]*m[1][1]-m[0][1]*m[1][0]}
  function draw(){const terms=M[row].map((a,j)=>{const sign=(row+j)%2===0?1:-1,mi=minor(M,row,j),d=det2(mi);return{a,sign,mi,d,val:sign*a*d}});
    const total=terms.reduce((t,x)=>t+x.val,0);
    pic.replaceChildren(matTable(M),el('p',{text:L(`Expanding along row ${row+1}:`,`Row ${row+1} ke sahare expand kar rahe hain:`)}),
      ...terms.map((x,j)=>el('p',{text:`${x.sign>0?'+':'-'} ${x.a} \u00d7 det(${JSON.stringify(x.mi)}) = ${x.sign>0?'':'-'}${x.a} \u00d7 ${x.d} = ${x.val}`})),
      el('p',{style:'font-weight:700',text:`det(M) = ${total}`}));
    m.textContent=L(`The determinant is ${total}, the same whichever row or column you expand along.`,`Determinant ${total} hai, chahe kisi bhi row ya column se expand karo.`)}
  body('d-det').append(choice(L('Expand along row','Row ke sahare expand karo'),[['1',0],['2',1],['3',2]],row,v=>{row=v;draw()}),pic,m);onLang(draw)
})();
