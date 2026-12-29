module.exports={mem:{
ortho:'[[Orthonormal: pairwise dot product 0 and each length 1; orthogonal matrix Q satisfies Q transpose Q = I. ~~ Orthonormal: aapas mein dot product 0 aur har ek ki length 1; orthogonal matrix Q, Q transpose Q = I maanta hai.]]',
proj:'[[proj_u(v) = ((u.v)/(u.u)) u, the closest point to v along u. ~~ proj_u(v) = ((u.v)/(u.u)) u, v ke sabse kareeb wala point u ki direction mein.]]',
gs:'[[Gram-Schmidt: keep u1 = v1, then subtract the projections onto all earlier u vectors from each new one. ~~ Gram-Schmidt: u1 = v1 rakho, phir har naye vector mein se pehle wale sabhi u vectors par projection ghata do.]]'
},
sheet:[
['Orthogonality',[
 ['Orthonormal set','[[pairwise dot 0, unit length ~~ aapas mein dot 0, unit length]]','=u_i\\cdot u_j=0,\\ \\|u_i\\|=1','ortho','ortho']
]],
['Projection',[
 ['Projection onto u','[[closest point along u ~~ u ki direction mein sabse kareeb]]','=\\frac{u\\cdot v}{u\\cdot u}u','proj','proj']
]],
['Gram-Schmidt',[
 ['Gram-Schmidt step','[[subtract earlier projections ~~ pehle wale projections ghatao]]','=u_k=v_k-\\sum\\operatorname{proj}_{u_i}(v_k)','gs','gs']
]]
],
mistakes:[
'[[Forgetting to divide by u.u (not just multiply by u.v) in the projection formula. ~~ Projection formula mein u.u se divide karna bhool jaana (sirf u.v se multiply nahi).]]',
'[[Normalizing vectors before running Gram-Schmidt instead of after. ~~ Gram-Schmidt chalaane se pehle hi vectors ko normalize kar dena, baad mein karne ki jagah.]]'
]};
