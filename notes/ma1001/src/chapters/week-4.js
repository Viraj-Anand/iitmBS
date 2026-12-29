(()=>{
  const Z=[-3,0,2];const M=[1,2,3];let a=1;const pic=el('div'),m=say();
  function draw(){const f=x=>a*Z.reduce((t,z,i)=>t*(x-z)**M[i],1)/20,g=axes('polynomial',-5,4,-10,10,440,320);g.p.append(curve(g,f,-5,4,-10,10,INK),...Z.map(z=>g.dot(z,0)));pic.replaceChildren(g.p);
    const n=M[0]+M[1]+M[2],ends=n%2===0?(a>0?L('up, up','upar, upar'):L('down, down','neeche, neeche')):(a>0?L('down, up','neeche, upar'):L('up, down','upar, neeche'));
    const beh=Z.map((z,i)=>`x = ${z}: ${M[i]%2?L('crosses','paar karta hai'):L('touches','chhoota hai')}`).join('. ');
    m.textContent=L(`Degree ${n}. Ends: ${ends}. ${beh}. At most ${n-1} turning points.`,`Degree ${n}. Sire: ${ends}. ${beh}. Zyada se zyada ${n-1} turning points.`)}
  body('d-roots').append(...Z.map((z,i)=>row(el('span',{text:`m (x = ${z})`}),choice('multiplicity '+z,[['1',1],['2',2],['3',3]],M[i],v=>{M[i]=v;draw()}))),row(el('span',{text:'a'}),choice('a',[['+1',1],['−1',-1]],a,v=>{a=v;draw()})),pic,m);onLang(draw);
})();
(()=>{
  /* coefficients from the highest power; divisor x - c */
  const P=[[[1,-4,5,-2],2],[[2,3,-1,4],-1],[[1,0,-7,6],3]];let k=0,i=0;const box=el('div'),m=say();
  const term=(c,p)=>nf(c)+(p>1?'x^'+p:p===1?'x':'');
  const poly=a=>a.map((c,j)=>[c,a.length-1-j]).filter(t=>t[0]).map(t=>term(...t)).join(' + ').replace(/\+ −/g,'− ')||'0';
  function draw(){const[co,c]=P[k],n=co.length-1,rows=[];let rest=[...co],q=[];
    for(let s=0;s<i;s++){const lead=rest[0],p=rest.length-2;q.push(lead);const sub=[lead,-c*lead,...rest.slice(2).map(()=>0)];const after=rest.map((v,j)=>v-sub[j]).slice(1);rows.push([term(lead,p),poly(sub),poly(after)]);rest=after}
    box.replaceChildren(row(choice(L('Problem','Sawaal'),[['1',0],['2',1],['3',2]],k,v=>{k=v;i=0;draw()})),el('p',{text:`(${poly(co)}) ÷ (x ${c<0?'+ '+(-c):'− '+c})`}),...(rows.length?[tab([L('quotient term','quotient term'),L('subtract','ghatao'),L('what is left','bacha')],rows)]:[]));
    m.textContent=i<n?L('Divide the leading term of what is left by x.','Bache hue ke leading term ko x se bhaag do.'):L(`Quotient ${poly(q)}, remainder ${nf(rest[0])}. The remainder equals p(${c}).`,`Quotient ${poly(q)}, remainder ${nf(rest[0])}. Remainder p(${c}) ke barabar hai.`)}
  body('d-div').append(box,row(btn('Step / agla',()=>{if(i<P[k][0].length-1)i++;draw()})),m);onLang(draw);
})();
