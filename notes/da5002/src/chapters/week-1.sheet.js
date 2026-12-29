const mem={
 kl:'[[Never negative, zero only when equal, not symmetric. ~~ Negative nahi, barabar par hi zero, symmetric nahi.]]',
 fdiv:'[[f convex with f(1) = 0. ~~ f convex aur f(1) = 0.]]',
 conjugate:'[[Set t = f prime of u, then substitute. ~~ t = f ka derivative rakho, phir substitute.]]'};
module.exports={mem,sheet:[['Divergences',[
 ['KL','[[likelihood ~~ likelihood]]','\\sum p\\ln\\tfrac{p}{q}','kl','kl'],
 ['f-divergence','[[general family ~~ aam family]]','\\sum q\\,f(p/q)','fdiv','fdiv'],
 ['Conjugate','[[dual form ~~ dual roop]]','f^*(t)=\\sup_u(ut-f(u))','conjugate','conjugate'],
 ['Lower bound','[[from samples ~~ samples se]]','\\mathbb E_P T-\\mathbb E_Q f^*(T)','[[T maximises, generator minimises. ~~ T badhata, generator ghatata.]]','bound']]]],
mistakes:['[[Swapping P and Q in KL. ~~ KL mein P aur Q ulta.]]','[[Accepting a function that is not 0 at 1. ~~ Aisa function lena jo 1 par 0 nahi.]]','[[Using log base 10. ~~ Base 10 log lena.]]']};
