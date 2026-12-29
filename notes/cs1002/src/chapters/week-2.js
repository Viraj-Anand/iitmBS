(()=>{
  let v=72;const pic=el('div'),m=say();
  function draw(){const lines=['if marks >= 90:','    grade = "A"','elif marks >= 75:','    grade = "B"','elif marks >= 60:','    grade = "C"','else:','    grade = "D"'];
    let grade,line;
    if(v>=90){grade='A';line=1}else if(v>=75){grade='B';line=3}else if(v>=60){grade='C';line=5}else{grade='D';line=7}
    pic.replaceChildren(el('pre',{style:'line-height:1.7',text:`marks = ${v}`}),el('pre',{style:'line-height:1.7'},...lines.map((c,i)=>el('div',{text:(i===line?'> ':'  ')+c,style:i===line?'font-weight:700;color:var(--a)':''}))));
    m.textContent=L(`grade becomes "${grade}". Python checked each condition in order and stopped at the first true one.`,`grade "${grade}" ban gaya. Python har condition kram mein check karta hai aur pehli sach par ruk jaata hai.`)}
  body('d-cond').append(slider(L('marks','marks'),0,100,1,v,x=>String(x),x=>{v=x;draw()}),pic,m);onLang(draw)
})();
