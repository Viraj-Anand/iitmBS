panel("d-rep",[["t","angle of w (degrees)",0,175,5,0]],({t})=>{const P=[[-3,-1.5],[-2,-1.5],[-1,0],[0,.5],[1,0],[2,1],[3,1.5]],a=t*Math.PI/180,w=[Math.cos(a),Math.sin(a)];let v=0,e=0;const lines=[],dots=[];
 for(const[x,y]of P){const k=x*w[0]+y*w[1],p=[k*w[0],k*w[1]];v+=k*k;e+=(x-p[0])**2+(y-p[1])**2;lines.push([x,y,p[0],p[1],"--o"]);dots.push([x,y,"--b"])}
 v/=P.length;e/=P.length;
 return[[plot({x:[-4.8,4.8],y:[-3.6,3.6],lines:[[-5*w[0],-5*w[1],5*w[0],5*w[1],"--a"],...lines],dots}),kitTable([L("projected variance","projected variance"),L("mean squared residue","mean squared residue"),L("total","total")],[[fx(v,3),fx(e,3),fx(v+e,3)]])],
 v>4.9?"This is very close to the first principal component.":"The total never changes. More variance always means less error.",
 v>4.9?"Ye pehle principal component ke bahut paas hai.":"Total kabhi nahi badalta. Zyada variance matlab kam error."]});
panel("d-evr",[["a","λ1",0,10,1,6],["b","λ2",0,10,1,3],["c","λ3",0,10,1,2],["d","λ4",0,10,1,1],["goal","target percent",50,100,5,95]],({a,b,c,d,goal})=>{const l=[a,b,c,d].sort((x,y)=>y-x),s=a+b+c+d;let run=0,k=0;
 const rows=l.map((x,i)=>{run+=x;const f=s?100*run/s:0;if(!k&&f>=goal-1e-9)k=i+1;return[i+1,x,fx(f,1)+" %"]});
 return[[kitTable(["k",L("eigenvalue","eigenvalue"),L("explained","samjhaya")],rows)],s?`Keep ${k} component${k>1?"s":""} to reach ${goal} percent.`:"All eigenvalues are 0: there is no spread.",s?`${goal} percent ke liye ${k} component rakho.`:"Saare eigenvalues 0: koi phailav nahi."]});
