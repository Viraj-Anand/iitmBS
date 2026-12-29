const mem={
 gradient:'[[Gradient ascent: no 2nd derivative, but choose alpha carefully. ~~ Gradient ascent: doosra derivative nahi, par alpha dhyaan se chuno.]]',
 mm:'[[MM: optimise an easier surrogate, true objective still improves. ~~ MM: aasaan surrogate optimise karo, asli objective phir bhi behtar hota.]]'};
module.exports={mem,sheet:[['Gradient ascent and MM',[
 ['Gradient ascent','[[step by learning rate ~~ learning rate se step]]','\\theta_{n+1}=\\theta_n+\\alpha\\nabla\\ell(\\theta_n)','gradient','gradient'],
 ['Step size','[[too big or small both bad ~~ bahut bada ya chhota dono bure]]','\\alpha\\text{ chosen carefully}','gradient','gradient'],
 ['MM','[[majorize/minorize surrogate ~~ majorize/minorize surrogate]]','\\text{optimise surrogate instead}','mm','mm']]]],
mistakes:['[[Picking a learning rate so large that gradient ascent diverges. ~~ Itna bada learning rate chunna ki gradient ascent diverge ho jaaye.]]','[[Thinking the surrogate in MM must equal the true objective. ~~ MM ke surrogate ko asli objective ke barabar maan lena.]]']};
