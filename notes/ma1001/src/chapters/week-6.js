(()=>{
  let b=2;const pic=el('div'),m=say();
  function draw(){const g=axes('logarithm',-1,9,-5,5,440,320);if(Math.abs(b-1)>.01){g.p.append(curve(g,x=>x>0?Math.log(x)/Math.log(b):NaN,0.001,9,-5,5,INK),g.dot(1,0));if(b>0&&b<=9)g.p.append(g.dot(b,1,'fill:var(--a)'))}pic.replaceChildren(g.p);
    m.textContent=Math.abs(b-1)<=.01?L('Base 1 is not allowed: 1 to any power is 1.','Base 1 allowed nahi: 1 ki har power 1 hai.'):L(`Base ${nf(b)}: the curve ${b>1?'rises':'falls'}, passes through (1, 0) and (${nf(b)}, 1).`,`Base ${nf(b)}: curve ${b>1?'chadhta':'girta'} hai, (1, 0) aur (${nf(b)}, 1) se guzarta hai.`)}
  body('d-log').append(slider('base',.1,6,.1,b,v=>nf(v),v=>{b=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  const E=[['log₂ x + log₂ (x − 2) = 3',[4,-2],[true,false],['x and x − 2 must be positive.','x aur x − 2 positive hone chahiye.']],
    ['log (x²) = log (3x + 10)',[5,-2],[true,true],['x squared and 3x + 10 are positive at both.','Dono par x square aur 3x + 10 positive hain.']],
    ['ln (x − 3) + ln (x + 1) = ln 5',[4,-2],[true,false],['At −2 both arguments are negative, even though their product is 5.','−2 par dono argument negative hain, chaahe guna 5 ho.']],
    ['logₓ 16 = 2',[4,-4],[true,false],['A base must be positive.','Base positive hona chahiye.']]];
  let k=0,pick=[false,false];const box=el('div'),m=say();
  function draw(){const[q,r,ok,why]=E[k];
    box.replaceChildren(row(choice(L('Equation','Equation'),E.map((e,i)=>[String(i+1),i]),k,i=>{k=i;pick=[false,false];m.textContent='';draw()})),el('p',{text:q}),
      row(...r.map((x,i)=>{const b=btn(`x = ${neg(x,0)}`,()=>{pick[i]=!pick[i];m.textContent='';draw()},'btn quiet');b.setAttribute('aria-pressed',pick[i]);if(pick[i])b.style.cssText='background:var(--a);color:var(--bg)';return b})),
      row(btn(L('Check my choice','Check karo'),()=>{const good=ok.every((v,i)=>v===pick[i]);m.textContent=(good?L('Right. ','Sahi. '):L('Not yet. ','Abhi nahi. '))+L(why[0],why[1])})))}
  body('d-check').append(box,m);onLang(draw);
})();
