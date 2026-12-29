(()=>{
  const T=[[30,10],[20,40]],R=['Hostel','Day scholar'],C=['Tea','Coffee'];let mode=0;const pic=el('div'),m=say();
  function draw(){const rt=T.map(sum),ct=[0,1].map(j=>T[0][j]+T[1][j]),n=sum(rt);
    pic.replaceChildren(tab(['',...C],T.map((r,i)=>[R[i],...r.map((v,j)=>`${v} / ${[n,rt[i],ct[j]][mode]} = ${nf(v/[n,rt[i],ct[j]][mode],2)}`)])));
    m.textContent=[L('Share of all 100 students. The four numbers add to 1.','Saare 100 students mein hissa. Chaaron ka jod 1.'),L('Within each row. Hostel prefers tea (0.75), day scholars coffee (0.67): the variables are associated.','Har row ke andar. Hostel wale chai (0.75), day scholar coffee (0.67): variables associated hain.'),L('Within each column: of the tea drinkers, how many live in the hostel?','Har column ke andar: chai peene walon mein kitne hostel wale?')][mode]}
  body('d-table').append(row(choice(L('Divide by','Bhaag kisse'),[[L('grand total','grand total'),0],[L('row total','row total'),1],[L('column total','column total'),2]],mode,v=>{mode=v;draw()})),pic,m);onLang(draw);
})();
(()=>{
  let sl=1,noise=1;const E=[.9,-1.2,.4,1.5,-.7,-.3,1.1,-1.6,.2,-.4,1.3,-1.1];const pic=el('div'),m=say();
  function draw(){const X=E.map((e,i)=>i+1),Y=X.map((x,i)=>6+sl*(x-6.5)+noise*E[i]*2),mx=mean(X),my=mean(Y),sxy=sum(X.map((x,i)=>(x-mx)*(Y[i]-my))),sx=Math.sqrt(sum(X.map(x=>(x-mx)**2))),sy=Math.sqrt(sum(Y.map(y=>(y-my)**2))),r=sy?sxy/sx/sy:0;
    const g=axes('scatter',0,13,-6,18,420,300);X.forEach((x,i)=>g.p.append(g.dot(x,Y[i])));pic.replaceChildren(g.p);
    m.textContent=L(`r = ${nf(r,3)}. ${Math.abs(r)>.8?'A strong straight-line pattern.':Math.abs(r)>.4?'A moderate pattern.':'Hardly any straight-line pattern.'}`,`r = ${nf(r,3)}. ${Math.abs(r)>.8?'Mazboot seedha pattern.':Math.abs(r)>.4?'Theek-thaak pattern.':'Seedha pattern lagbhag nahi.'}`)}
  body('d-corr').append(slider(L('slope','slope'),-1.5,1.5,.1,sl,v=>nf(v,1),v=>{sl=v;draw()}),slider(L('noise','shor'),0,4,.2,noise,v=>nf(v,1),v=>{noise=v;draw()}),pic,m);onLang(draw);
})();
