(()=>{
  calc('d-opt',[['p data at x',0,1,.05,.6,2],['p generator at x',0,1,.05,.2,2]],([p,q])=>({head:['quantity','value'],rows:[['D*(x)',p+q?fx(p/(p+q),3):'undefined here']],note:p===q&&p?L('Equal densities: the discriminator can only guess, 0.5.','Barabar densities: discriminator sirf andaaza, 0.5.'):p>q?L('More likely real here, so D is above 0.5.','Yahan asli zyada sambhav, D 0.5 se upar.'):L('More likely generated here, so D is at most 0.5.','Yahan banaya zyada sambhav, D 0.5 ya neeche.')}));
  let w=0,b=0,g=-2,n=0;const box=el('div'),m=say(),s=x=>1/(1+Math.exp(-x));
  const step=k=>{for(let i=0;i<k;i++){for(let j=0;j<3;j++){const r=s(w*2+b),f=s(w*g+b);w+=.1*((1-r)*2-f*g);b+=.1*((1-r)-f)}g+=.1*(1-s(w*g+b))*w;n++}draw()};
  const draw=()=>{box.replaceChildren(table(['quantity','value'],[['rounds',n],['generator output g',fx(g)],['D(real 2)',fx(s(w*2+b),3)],['D(fake g)',fx(s(w*g+b),3)]]));m.textContent=L('The fake moves towards 2. It can overshoot and swing around it, which is how GAN training behaves.','Nakli 2 ki taraf jaata hai. Aage nikal kar aas-paas jhool bhi sakta hai, GAN training aise hi hoti hai.')};
  body('d-gan').append(box,row(btn('1 round',()=>step(1)),btn('10 rounds',()=>step(10)),btn('Reset',()=>{w=b=n=0;g=-2;draw()},'btn quiet')),m);onLang(draw);
})();
