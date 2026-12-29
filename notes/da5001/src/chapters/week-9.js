(()=>{
  calc('d-speed',[['serial share in percent',0,50,5,10],['workers',1,64,1,8]],([s,n])=>{const f=s/100,v=1/(f+(1-f)/n);return{head:['quantity','value'],rows:[['speed up',fx(v)],['ideal',n],['limit with endless workers',f?fx(1/f):'no limit']],note:L(`${n} workers give ${fx(v)} times the speed, not ${n}.`,`${n} workers se ${fx(v)} guna speed, ${n} guna nahi.`)}});
  calc('d-grad',[['gradient on worker 1',-10,10,1,4],['gradient on worker 2',-10,10,1,-2],['gradient on worker 3',-10,10,1,7]],([a,b,c])=>({head:['worker','gradient'],rows:[[1,a],[2,b],[3,c],['average',fx((a+b+c)/3)]],note:L('With equal slices, the average equals the gradient of all the data taken together.','Barabar hisson par average poore data ke gradient ke barabar hota hai.')}));
})();
