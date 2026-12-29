panel("d-form",[["a","a",-4,4,1,2],["b","b",-4,4,1,1],["c","c",-4,4,1,2]],({a,b,c})=>{const tr=a+c,s=Math.hypot(a-c,2*b)/2,l1=tr/2+s,l2=tr/2-s,e=1e-9;
 const k=l2>e?0:l1<-e?1:l1>e&&l2<-e?2:l1>e?3:l2<-e?4:5;
 const names=[["Positive definite: a bowl.","Positive definite: katora."],["Negative definite: a dome.","Negative definite: gumbad."],["Indefinite: a saddle.","Indefinite: kaathi."],["Positive semidefinite: a trough, flat along one line.","Positive semidefinite: naali, ek line par flat."],["Negative semidefinite: an upside down trough.","Negative semidefinite: ulti naali."],["The zero matrix: completely flat.","Zero matrix: bilkul flat."]][k];
 const rows=[0,45,90,135].map(t=>{const x=Math.cos(t*Math.PI/180),y=Math.sin(t*Math.PI/180);return[t+"°",fx(a*x*x+2*b*x*y+c*y*y)]});
 return[[kitTable(["λ1","λ2","ac − b²"],[[fx(l1),fx(l2),a*c-b*b]]),kitTable([L("direction","disha"),"xᵀAx"],rows)],names[0],names[1]]});
panel("d-svd",[["a","a (top left)",-3,3,.5,2],["b","b (top right)",-3,3,.5,1],["c","c (bottom left)",-3,3,.5,0],["d","d (bottom right)",-3,3,.5,1]],({a,b,c,d})=>{const p=a*a+c*c,q=a*b+c*d,r2=b*b+d*d,tr=p+r2,s=Math.hypot(p-r2,2*q)/2,s1=Math.sqrt(tr/2+s),s2=Math.sqrt(Math.max(0,tr/2-s));
 const pts=Array.from({length:73},(_,i)=>{const t=i*5*Math.PI/180,x=Math.cos(t),y=Math.sin(t);return[a*x+b*y,c*x+d*y]});
 return[[plot({x:[-6,6],y:[-4.5,4.5],lines:pts.slice(1).map((p,i)=>[...pts[i],...p,"--a"])}),kitTable(["σ1","σ2","rank"],[[fx(s1,3),fx(s2,3),(s1>1e-6)+(s2>1e-6)]])],
 s2<1e-6?"One singular value is 0: the circle is crushed to a line, so the rank drops.":`The longest half axis is ${fx(s1)} and the shortest is ${fx(s2)}.`,
 s2<1e-6?"Ek singular value 0: circle line ban gaya, rank ghat gayi.":`Sabse lamba aadha axis ${fx(s1)} aur sabse chhota ${fx(s2)}.`]});
