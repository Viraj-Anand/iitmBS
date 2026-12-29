sorter("d-kind",[["Hermitian"],["Unitary"],["Both","Dono"],["Neither","Koi nahi"]],[
 ["[2, 1−i ; 1+i, 3]","[2, 1−i ; 1+i, 3]",0,"Real diagonal and conjugate pairs, but columns are not length 1.","Diagonal real aur conjugate jode, par columns ki length 1 nahi."],
 ["[0, 1 ; 1, 0]","[0, 1 ; 1, 0]",2,"Symmetric real and its square is the identity.","Real symmetric aur square identity hai."],
 ["[i, 0 ; 0, 1]","[i, 0 ; 0, 1]",1,"Lengths are kept, but the diagonal i is not real.","Length bachti hai, par diagonal ka i real nahi."],
 ["[0, −i ; i, 0]","[0, −i ; i, 0]",2,"Conjugate transpose gives it back, and its square is the identity.","Conjugate transpose wahi deta hai, aur square identity."],
 ["[1, 2 ; 3, 4]","[1, 2 ; 3, 4]",3,"Not symmetric and lengths change.","Symmetric nahi aur length badalti hai."],
 ["[0, i ; i, 0]","[0, i ; i, 0]",1,"The conjugate transpose has −i, so not Hermitian, but it is unitary.","Conjugate transpose mein −i hai, to Hermitian nahi, par unitary hai."]]);
panel("d-rot",[["t","angle θ (degrees)",0,360,15,90],["m","size of the multiplier",0,2,.1,1]],({t,m})=>{const a=t*Math.PI/180,z=[2,1],w=[m*(Math.cos(a)*z[0]-Math.sin(a)*z[1]),m*(Math.sin(a)*z[0]+Math.cos(a)*z[1])];
 return[[plot({x:[-6,6],y:[-4.5,4.5],lines:[[0,0,z[0],z[1],"--b"],[0,0,w[0],w[1],"--a"]],dots:[[z[0],z[1],"--b"],[w[0],w[1],"--a"]]}),kitTable(["|z|","|uz|"],[[fx(Math.hypot(...z),3),fx(Math.hypot(...w),3)]])],
 m===1?"Size 1: the arrow only turns, its length is unchanged. This is unitary.":"Size is not 1, so the length changes. This is not unitary.",
 m===1?"Size 1: teer sirf ghoomta hai, length wahi. Ye unitary hai.":"Size 1 nahi, to length badalti hai. Ye unitary nahi."]});
