(()=>{
  calc('d-lsq',[['slope a',0,4,0.5,1],['intercept b',0,10,1,3]],([a,b])=>{const xs=[1,2,3,4],ys=[4,6,7,10];const sse=xs.reduce((s,x,i)=>s+(ys[i]-(a*x+b))**2,0);
    const n=xs.length,sx=xs.reduce((s,x)=>s+x,0),sy=ys.reduce((s,y)=>s+y,0),sxy=xs.reduce((s,x,i)=>s+x*ys[i],0),sxx=xs.reduce((s,x)=>s+x*x,0);
    const bestA=(n*sxy-sx*sy)/(n*sxx-sx*sx),bestB=(sy-bestA*sx)/n;
    return{head:['quantity','value'],rows:[['sum of squared errors here',neg(sse,2)],['best slope (least squares)',neg(bestA,2)],['best intercept (least squares)',neg(bestB,2)]],note:L('Move the sliders toward the best values and watch the error shrink.','Sliders best values ki taraf le jao aur error chhota hota dekho.')}});
  walk('d-matrix',[
    ['Differentiate','Differentiate karo','Set the derivative of the sum of squared errors with respect to beta to zero.','Squared errors ke jod ka beta ke respect mein derivative zero rakho.'],
    ['Normal equations','Normal equations','This gives X^T X beta = X^T y.','Isse X^T X beta = X^T y milta.'],
    ['Solve','Hal karo','If X^T X is invertible, beta-hat = (X^T X)^{-1} X^T y.','X^T X invertible ho to beta-hat = (X^T X)^{-1} X^T y.'],
    ['Fitted values','Fitted values','y-hat = X beta-hat = Hy, the projection of y onto the column space of X.','y-hat = X beta-hat = Hy, y ka X ke column space par projection.']
  ]);
})();
