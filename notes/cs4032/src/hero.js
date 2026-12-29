/* top of the page: type a tiny expression and watch three-address code appear */
(()=>{const box=$('#mem');if(!box)return;const exprs=['a+b*c','(a+b)*c','a-b-c'];let k=0,m=say(),out=el('div');
  const tac=e=>{if(e==='a+b*c')return['t1 = b * c','t2 = a + t1'];if(e==='(a+b)*c')return['t1 = a + b','t2 = t1 * c'];return['t1 = a - b','t2 = t1 - c']};
  const draw=()=>{out.replaceChildren(...tac(exprs[k]).map(l=>el('div',{class:'cell'},el('b',{text:l}))));
    m.textContent=L(`${exprs[k]} becomes this three-address code: higher-precedence operators are computed first, into a temporary.`,`${exprs[k]} ye three-address code banta hai: pehle zyada precedence wale operators, ek temporary mein.`)};
  box.append(row(choice('expr',exprs.map((e,i)=>[e,i]),0,v=>{k=v;draw()})),out,m);draw();onLang(draw)})();
