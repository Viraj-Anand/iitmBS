(()=>{
  pickshow('d-ratio',[['f = standard normal shape',0],['f = exponential shape',1]],i=>({head:['step'],rows:[['1. Region',i===0?'0 < u <= exp(-(v/u)^2/4), roughly diamond shaped':'0 < u <= sqrt(exp(-v/u)) for v/u > 0'],['2. Bounding box','enclose the region in a rectangle'],['3. Sample','draw (u,v) uniformly in the box, reject if outside the region'],['4. Return x = v/u','this x is distributed as f']],note:L('The shape of the region depends on f, but the procedure (bound, sample, reject, divide) is always the same.','Region ka aakaar f par nirbhar, par tareeka (bound, sample, reject, divide) hamesha wahi.')}));
  walk('d-mixture',[
    ['Factor','Todo','Write f(x1,...,xd) = f(x1) f(x2|x1) ... f(xd|x1,...,x(d-1)).','f(x1,...,xd) = f(x1) f(x2|x1) ... f(xd|x1,...,x(d-1)) likho.'],
    ['Sample x1','x1 sample karo','Draw x1 from its marginal f(x1).','x1 ko uske marginal f(x1) se nikaalo.'],
    ['Sample x2','x2 sample karo','Draw x2 from f(x2 | x1), using the x1 just drawn.','x2 ko f(x2 | x1) se nikaalo, abhi nikale x1 ka istemaal karke.'],
    ['Continue','Jaari rakho','Keep sampling each coordinate given all the earlier ones, until xd.','Har coordinate ko pichle saare ko dekh kar sample karte jaao, xd tak.']
  ]);
})();
