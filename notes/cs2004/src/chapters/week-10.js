panel("d-kkt",[["c","centre c of (x − c)²",-3,3,.5,0],["b","wall: x ≥ b",-3,3,.5,1]],({c,b})=>{const x=Math.max(c,b),u=2*(x-c),f=t=>(t-c)**2;
 return[[plot({x:[-4,4],y:[-1,12],curves:[[f,"--b"]],lines:[[b,-1,b,12,"--o"]],dots:[[x,f(x),"--a"]]}),kitTable(["x*","u","g = b − x","u · g"],[[fx(x,1),fx(u,1),fx(b-x,1),fx(u*(b-x),1)]])],
 b>c?"The wall blocks the free minimum: the constraint is active and its price u is positive.":b===c?"The wall touches the free minimum: active, but the price is 0.":"The free minimum is already allowed: the constraint is slack and u is 0.",
 b>c?"Deewar free minimum rokti hai: constraint active aur keemat u positive.":b===c?"Deewar free minimum ko chhooti hai: active, par keemat 0.":"Free minimum pehle se allowed hai: constraint dheela aur u 0."]});
panel("d-lp",[["p","objective: weight of x",0,5,1,3],["q","objective: weight of y",0,5,1,2]],({p,q})=>{const C=[[0,0],[4,0],[2,2],[0,3]],val=C.map(([x,y])=>p*x+q*y),best=Math.max(...val);
 const lines=C.map((c,i)=>[...c,...C[(i+1)%4],"--b"]);if(q)lines.push([-1,(best+p)/q,6,(best-6*p)/q,"--o"]);
 return[[plot({x:[-1,6],y:[-1,4],lines,dots:C.map((c,i)=>[...c,val[i]===best?"--a":"--mut"])}),kitTable(["corner",`${p}x + ${q}y`],C.map((c,i)=>[`(${c[0]}, ${c[1]})`,val[i]+(val[i]===best?" ★":"")]))],
 `Region: x + y ≤ 4, x + 2y ≤ 6, x and y not negative. The best value is ${best}.`,`Region: x + y ≤ 4, x + 2y ≤ 6, x aur y negative nahi. Sabse achhi value ${best}.`]});
