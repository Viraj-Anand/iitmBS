(()=>{
  calc('d-ridge',[['lambda',0,10,0.5,2],['ordinary least squares coefficient',1,10,0.5,6]],([lam,ols])=>{const shrunk=ols/(1+lam/4);
    return{head:['quantity','value'],rows:[['OLS coefficient',ols],['ridge coefficient (illustrative)',neg(shrunk,2)]],note:L('As lambda grows, the ridge coefficient shrinks toward zero but never reaches it exactly.','Lambda badhne se ridge coefficient zero ki taraf sikudta par kabhi theek zero nahi hota.')}});
})();
(()=>{
  calc('d-taylor',[['x0',0,5,0.5,2],['distance from x0',-2,2,0.1,0.5]],([x0,dx])=>{const f=x=>Math.exp(x)/4;const fp=x=>Math.exp(x)/4;const fpp=x=>Math.exp(x)/4;
    const x=x0+dx,exact=f(x),approx=f(x0)+fp(x0)*dx+0.5*fpp(x0)*dx*dx;
    return{head:['quantity','value'],rows:[['exact f(x)',neg(exact,3)],['2nd order Taylor approx',neg(approx,3)]],note:L('The approximation is closest when dx is small, and worsens as x moves far from x0.','Approximation sabse accha jab dx chhota, x0 se door jaane par bigadta.')}});
})();
