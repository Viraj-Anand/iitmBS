(()=>{const P=[1,2,3,8,9,10,15,16],box=el("div"),m=say();let mu,a=1,b=2,n=0,done=false;
 const reset=()=>{mu=[a,b];n=0;done=false;draw()};
 const step=()=>{const G=[[],[]];P.forEach(x=>G[Math.abs(x-mu[0])<=Math.abs(x-mu[1])?0:1].push(x));const nu=G.map((g,k)=>g.length?g.reduce((s,x)=>s+x,0)/g.length:mu[k]);done=nu.every((v,k)=>v===mu[k]);if(!done){mu=nu;n++}draw()};
 function draw(){const near=x=>Math.abs(x-mu[0])<=Math.abs(x-mu[1])?0:1,J=P.reduce((t,x)=>t+(x-mu[near(x)])**2,0);
  box.replaceChildren(plot({x:[0,17],y:[-1,1],dots:P.map(x=>[x,0,near(x)?"--o":"--a"]),lines:[[mu[0],-.5,mu[0],.5,"--a"],[mu[1],-.5,mu[1],.5,"--o"]]}),kitTable([L("step","step"),"μ1","μ2","J"],[[n,fx(mu[0]),fx(mu[1]),fx(J)]]));
  m.textContent=done?L("The means no longer move: converged.","Means ab nahi hilte: converge ho gaya."):L("Press Step to assign and update.","Assign aur update ke liye Step dabao.")}
 body("d-km").append(slider("start μ1",0,17,1,a,String,v=>{a=v;reset()}),slider("start μ2",0,17,1,b,String,v=>{b=v;reset()}),row(btn("Step",step),btn("Reset",reset,"btn quiet")),box,m);mu=[a,b];onLang(draw)})();
panel("d-pp",[["c","first centre (position)",0,4,1,0]],({c})=>{const P=[1,2,4,9,11],d=P.map(x=>(x-P[c])**2),s=d.reduce((p,q)=>p+q),far=P[d.indexOf(Math.max(...d))];
 return[[kitTable(["x","D²",L("probability","probability")],P.map((x,i)=>[x,d[i],fx(d[i]/s,3)]))],`First centre at ${P[c]}. The point ${far} is the most likely next centre, but not certain.`,`Pehla centre ${P[c]} par. Point ${far} ke agla centre banne ke chance sabse zyada, par pakka nahi.`]});
