const mem={
 cost:'[[Dense is n squared memory; keep neighbours. ~~ Dense n square memory; neighbours rakho.]]',
 sparsifier:'[[Quadratic form kept within 1 plus or minus epsilon. ~~ Quadratic form 1 plus minus epsilon ke andar.]]',
 sampling:'[[Keep with p, weigh by 1 over p. ~~ p se rakho, 1/p se weight.]]'};
module.exports={mem,sheet:[['Sparsification',[
 ['Cost','[[dense graph ~~ ghana graph]]','O(n^2)\\ \\text{memory}','cost','cost'],
 ['Sparsifier','[[same spectrum ~~ same spectrum]]','(1\\pm\\epsilon)x^TL_Gx','sparsifier','sparsifier'],
 ['Reweight','[[unbiased ~~ unbiased]]','w_e/p_e','sampling','sampling']]]],
mistakes:['[[Keeping the old weight after sampling. ~~ Sampling ke baad purana weight.]]','[[Dropping vertices in a sparsifier. ~~ Sparsifier mein vertices hataana.]]','[[Sampling all edges equally when there are bridges. ~~ Bridge hone par sab edges barabar sample.]]']};
