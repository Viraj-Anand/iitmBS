const mem={
 vc:'[[Largest shattered set; one good set is enough. ~~ Sabse bada shatter set; ek accha set kaafi.]]',
 examples:'[[Lines d plus 1, boxes 2d, intervals 2. ~~ Lines d plus 1, boxes 2d, intervals 2.]]',
 bound:'[[Finite VC means polynomial growth and learnability. ~~ Finite VC: polynomial growth, seekhne layak.]]'};
module.exports={mem,sheet:[['VC',[
 ['VC dimension','[[capacity ~~ capacity]]','\\max|S|\\ \\text{shattered}','vc','vc'],
 ['Standard','[[classes ~~ classes]]','d+1,\\ 2d,\\ 2','examples','examples'],
 ['Sauer','[[growth ~~ growth]]','\\sum_{i\\le d}\\binom{m}{i}','bound','bound']]]],
mistakes:['[[Requiring every set of size d to be shattered. ~~ d ke har set ka shatter maangna.]]','[[Forgetting the bias in linear classifiers. ~~ Linear classifiers mein bias bhoolna.]]','[[Taking the class size as the VC dimension. ~~ Class size ko VC maanna.]]']};
