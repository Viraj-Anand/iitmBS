panel("d-rank",[["a","third row, entry 1",-3,3,1,1],["b","third row, entry 2",-3,3,1,3],["c","third row, entry 3",-3,3,1,4]],({a,b,c})=>{
 const M=[[1,0,1],[0,1,1],[a,b,c]],W=M.map(x=>x.slice());let rk=0;
 for(let col=0;col<3&&rk<3;col++){const p=W.findIndex((row,i)=>i>=rk&&Math.abs(row[col])>1e-9);if(p<0)continue;[W[rk],W[p]]=[W[p],W[rk]];for(let i=rk+1;i<3;i++){const f=W[i][col]/W[rk][col];W[i]=W[i].map((x,j)=>x-f*W[rk][j])}rk++}
 return[[kitTable(["x1","x2","x3"],M),kitTable(["rank","nullity"],[[rk,3-rk]])],
 rk<3?`The third row is ${a} × row 1 + ${b} × row 2, so it adds nothing. A whole line of x solves Ax = 0.`:"The third row brings something new. Only x = 0 solves Ax = 0.",
 rk<3?`Teesri row ${a} × row 1 + ${b} × row 2 hai, kuch naya nahi. Ax = 0 ke hal ek poori line par hain.`:"Teesri row kuch naya laati hai. Ax = 0 ka sirf x = 0 hal hai."]});
panel("d-proj",[["x","b, first entry",-4,4,.5,1],["y","b, second entry",-4,4,.5,3],["t","line angle (degrees)",0,175,5,20]],({x,y,t})=>{const r=t*Math.PI/180,a=[Math.cos(r),Math.sin(r)],k=a[0]*x+a[1]*y,p=[k*a[0],k*a[1]],e=Math.hypot(x-p[0],y-p[1]);
 return[[plot({x:[-6,6],y:[-4.5,4.5],lines:[[-6*a[0],-6*a[1],6*a[0],6*a[1],"--mut"],[0,0,x,y,"--b"],[p[0],p[1],x,y,"--o"]],dots:[[x,y,"--b"],[p[0],p[1],"--a"]]}),kitTable(["p","|e|","e · a"],[[`(${fx(p[0])}, ${fx(p[1])})`,fx(e),fx((x-p[0])*a[0]+(y-p[1])*a[1])]])],
 `The dot product of the error and the line stays 0: the error is always at a right angle.`,`Error aur line ka dot product 0 hi rehta hai: error hamesha samkon par hota hai.`]});
