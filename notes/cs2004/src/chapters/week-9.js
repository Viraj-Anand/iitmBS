sorter("d-set",[["Convex"],["Not convex","Convex nahi"]],[
 ["All points with x² + y² at most 4","x² + y² zyada se zyada 4 wale points",0,"A filled disc keeps every segment inside.","Bhara disc har tukda andar rakhta hai."],
 ["All points with x² + y² equal to 4","x² + y² barabar 4 wale points",1,"Only the rim: the segment across leaves it.","Sirf kinara: beech ka tukda bahar."],
 ["All points with 2x + 3y at most 6","2x + 3y zyada se zyada 6 wale points",0,"A half plane.","Half plane hai."],
 ["All points with xy at least 0","xy kam se kam 0 wale points",1,"Two opposite quadrants: join (2, 0.1) to (−0.1, −2) and you leave.","Do ulte quadrants: (2, 0.1) se (−0.1, −2) jodo to bahar."],
 ["The set of all points with y at least x²","y kam se kam x² wale points",0,"The region above a convex function.","Convex function ke upar ka ilaaka."],
 ["The union of the intervals [0,1] and [2,3]","Intervals [0,1] aur [2,3] ka union",1,"1.5 lies between but is missing.","1.5 beech mein hai par set mein nahi."]]);
panel("d-chord",[["k","function",[["x²",0],["|x|",1],["x³",2],["x⁴ − 2x²",3]],0],["a","left end",-2,2,.25,-1.5],["b","right end",-2,2,.25,1.5]],({k,a,b})=>{const f=[x=>x*x,x=>Math.abs(x),x=>x**3,x=>x**4-2*x*x][k];let bad=false;
 for(let i=1;i<40;i++){const t=i/40,x=t*a+(1-t)*b;if(f(x)>t*f(a)+(1-t)*f(b)+1e-9)bad=true}
 return[[plot({x:[-2.2,2.2],y:[-4,9],curves:[[f,"--b"]],lines:[[a,f(a),b,f(b),"--o"]],dots:[[a,f(a),"--a"],[b,f(b),"--a"]]})],
 bad?"The graph rises above this chord, so the function is not convex.":k>1?"This chord passes, but one good chord proves nothing. Try other ends.":"The graph stays below the chord, as it must for every chord of a convex function.",
 bad?"Graph is chord ke upar chala gaya, to function convex nahi.":k>1?"Ye chord paas hai, par ek achhi chord kuch saabit nahi karti. Aur sire try karo.":"Graph chord ke neeche hai, convex function ki har chord ke liye aisa hi hota hai."]});
