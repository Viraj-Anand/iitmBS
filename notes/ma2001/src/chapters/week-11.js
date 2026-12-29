(()=>{
  calc('d-riemann',[['pieces n',1,200,1,10]],([n])=>{let l=0,u=0;for(let i=0;i<n;i++){l+=(i/n)**2/n;u+=((i+1)/n)**2/n}return{head:['sum','value'],rows:[['lower',fx(l,5)],['upper',fx(u,5)],['gap',fx(u-l,5)]],note:L('The gap is 1/n, and both close on 1/3.','Gap 1/n, aur dono 1/3 par aate.')}});
  calc('d-mvt',[['a',-3,2,.5,0,1],['b',-2,3,.5,2,1]],([a,b])=>b<=a?{note:L('b must be larger than a.','b, a se bada ho.')}:{head:['quantity','value'],rows:[['chord slope',fx((b*b-a*a)/(b-a),3)],['point c with f\'(c) = slope',fx((a+b)/2,3)],['average of x^2',fx((a*a+a*b+b*b)/3,3)]],note:L('For a parabola the point is the midpoint.','Parabola par ye point beech mein hota hai.')});
})();
