(()=>{
  let a=40;const pic=el('div'),m=say();
  function draw(){const s=a/100,t=[[s/2,(1-s)/2],[(1-s)/2,s/2]],cov=t[1][1]-.25,rho=cov/.25;
    pic.replaceChildren(tab(['','Y=0','Y=1'],[['X=0',nf(t[0][0]),nf(t[0][1])],['X=1',nf(t[1][0]),nf(t[1][1])]]),tab(['Cov','ρ','Var(X+Y)'],[[nf(cov,3),nf(rho,2),nf(.5+2*cov,3)]]));
    m.textContent=a===50?L('Agreement is exactly half: covariance 0, here also independent.','Theek aadhi baar saath: covariance 0, yahan independent bhi.'):a>50?L('They agree more than by chance: positive covariance, and the sum spreads more.','Chance se zyada saath: covariance positive, aur sum zyada failta hai.'):L('They disagree more often: negative covariance, and the sum spreads less.','Zyada baar ulte: covariance negative, aur sum kam failta hai.')}
  body('d-cov').append(slider(L('P(X = Y) in percent','P(X = Y) percent mein'),0,100,5,a,v=>v+'%',v=>{a=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let c=4;const n=20,pic=el('div'),m=say(),p=Array.from({length:21},(_,k)=>choose(n,k)/2**n);
  function draw(){const tail=sum(p.filter((_,k)=>Math.abs(k-10)>=c)),b=Math.min(1,5/(c*c));
    pic.replaceChildren(bars(Array.from({length:21},(_,k)=>k),p.map((v,k)=>v),L('Binomial(20, 0.5)','Binomial(20, 0.5)'),()=>''),tab([L('true P','asli P'),L('bound 5/c²','bound 5/c²')],[[nf(tail,4),nf(b,4)]]));
    m.textContent=L(`P(|X − 10| ≥ ${c}) is ${nf(tail,4)}. Chebyshev only promises at most ${nf(b,4)}.`,`P(|X − 10| ≥ ${c}) = ${nf(tail,4)}. Chebyshev sirf zyada se zyada ${nf(b,4)} kehta hai.`)}
  body('d-cheb').append(slider('c',1,9,1,c,String,v=>{c=v;draw()}),pic,m);onLang(draw);
})();
