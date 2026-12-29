module.exports={mem:{
spaces:'[[A subspace must contain 0 and stay closed under addition and scaling. ~~ Subspace mein 0 hona chahiye aur addition-scaling ke neeche closed rehna chahiye.]]',
span:'[[The span is every linear combination you can make from a set of vectors. ~~ Span un vectors ke set se banaya ja sakne wala har linear combination hai.]]',
indep:'[[Independent: only the all-zero combination gives 0. Row reduce to check; a zero row means dependence. ~~ Independent: sirf saara-zero combination 0 deta hai. Row reduce karke check karo; zero row dependence batati hai.]]'
},
sheet:[
['Spaces and span',[
 ['Subspace test','[[contains 0, closed ~~ 0 shaamil, closed]]','=closed under +, scalar','spaces','spaces'],
 ['Span','[[every combination ~~ har combination]]','=c_1v_1+\\dots+c_kv_k','span','span']
]],
['Independence',[
 ['Dependent','[[a combination equals 0 nontrivially ~~ ek combination 0 ke barabar, nontrivially]]','=some c_i\\ne0','indep','indep'],
 ['Checking','[[row reduce ~~ row reduce]]','=zero row means dependent','indep','indep']
]]
],
mistakes:[
'[[Forgetting to check that the zero vector is included before calling a set a subspace. ~~ Subspace kehne se pehle ye check karna bhool jaana ki zero vector shaamil hai.]]',
'[[Confusing span (everything you can build) with linear independence (whether any vector is redundant). ~~ Span (jo bhi bana sakte ho) ko linear independence (koi vector zaroorat se zyada hai ya nahi) se mila dena.]]'
]};
