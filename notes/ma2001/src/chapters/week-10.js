(()=>{
  calc('d-slope',[['point a',-2,2,.5,1,1],['step h',.001,1,.001,.5,3]],([a,h])=>({head:['quantity','value'],rows:[['secant slope',fx(((a+h)**3-a**3)/h,4)],['derivative 3a^2',fx(3*a*a,4)]],note:L('Shrink h and the secant slope approaches the derivative.','h chhota karo, secant slope derivative ke paas.')}));
  calc('d-taylor',[['h',-1,1,.1,.5,1]],([h])=>({head:['approximation','value'],rows:[['1',1],['1 + h',fx(1+h,4)],['1 + h + h^2/2',fx(1+h+h*h/2,4)],['exact e^h',fx(Math.exp(h),4)]],note:L('Each extra derivative improves the fit near 0.','Har naya derivative 0 ke paas andaaza behtar karta.')}));
})();
