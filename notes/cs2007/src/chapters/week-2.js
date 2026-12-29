panel("d-lift",[["v","view",[["x₁, x₂",0],["x₁², x₂²",1]],0],["r","outer radius",1.5,3,.25,2]],({v,r})=>{const dots=[];
 for(let i=0;i<14;i++){const a=i/14*2*Math.PI;for(const[rad,c]of[[1,"--a"],[r,"--o"]]){const x=rad*Math.cos(a),y=rad*Math.sin(a);dots.push(v?[x*x,y*y,c]:[x,y,c])}}
 return[[plot(v?{x:[-.5,10],y:[-.5,10],dots,lines:[[0,(1+r*r)/2,(1+r*r)/2,0,"--b"]]}:{x:[-4,4],y:[-3.3,3.3],dots})],
 v?"In squared features the two circles become two straight bands, and one line separates them.":"One circle sits inside the other: no straight line can separate them.",
 v?"Squared features mein dono circle do seedhi patti ban jaate hain, aur ek line unhe alag karti hai.":"Ek circle doosre ke andar hai: koi seedhi line alag nahi kar sakti."]});
sorter("d-valid",[["Valid kernel","Valid kernel"],["Not valid","Valid nahi"]],[
 ["(xᵀy)²","(xᵀy)²",0,"A product of two linear kernels.","Do linear kernels ka guna."],
 ["−xᵀy","−xᵀy",1,"k(x,x) is negative for nonzero x.","Nonzero x ke liye k(x,x) negative."],
 ["xᵀy + 5","xᵀy + 5",0,"Sum of a linear kernel and a positive constant.","Linear kernel aur positive constant ka jod."],
 ["‖x − y‖²","‖x − y‖²",1,"k(x,x) is 0 while k(x,y) is positive, which breaks the square inequality.","k(x,x) 0 aur k(x,y) positive, inequality toot ti hai."],
 ["exp(xᵀy)","exp(xᵀy)",0,"A sum of powers of the linear kernel with positive coefficients.","Linear kernel ki powers ka positive coefficients wala jod."],
 ["xᵀy − 1","xᵀy − 1",1,"At x = 0 it gives −1.","x = 0 par −1 deta hai."]]);
