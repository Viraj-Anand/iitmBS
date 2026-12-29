module.exports={mem:{
similar:'[[Similar matrices (B = P inverse A P) share rank, determinant, trace and eigenvalues; equivalent matrices only share rank. ~~ Similar matrices (B = P inverse A P) rank, determinant, trace aur eigenvalues share karte hain; equivalent matrices sirf rank share karte hain.]]',
affine:'[[An affine subspace is a shifted subspace, v0 + W; it need not contain the origin. ~~ Affine subspace ek shift kiya hua subspace hai, v0 + W; isme origin hona zaroori nahi.]]',
inner:'[[Dot product u.v, norm = sqrt(v.v), cos(angle) = (u.v)/(|u||v|); orthogonal means u.v = 0. ~~ Dot product u.v, norm = sqrt(v.v), cos(angle) = (u.v)/(|u||v|); orthogonal ka matlab u.v = 0.]]'
},
sheet:[
['Similarity and equivalence',[
 ['Similar matrices','[[same transformation, different basis ~~ same transformation, alag basis]]','=B=P^{-1}AP','similar','similar']
]],
['Affine subspaces',[
 ['Affine subspace','[[shifted subspace ~~ shift kiya hua subspace]]','=v_0+W','affine','affine']
]],
['Inner products',[
 ['Norm','[[length of a vector ~~ vector ki length]]','=\\sqrt{v\\cdot v}','inner','inner'],
 ['Angle','[[from the dot product ~~ dot product se]]','=\\cos\\theta=\\frac{u\\cdot v}{\\|u\\|\\|v\\|}','inner','inner']
]]
],
mistakes:[
'[[Treating similar and equivalent matrices as the same relation. ~~ Similar aur equivalent matrices ko ek hi relation maan lena.]]',
'[[Forgetting that an affine subspace need not pass through the origin. ~~ Bhool jaana ki affine subspace ka origin se guzarna zaroori nahi.]]'
]};
