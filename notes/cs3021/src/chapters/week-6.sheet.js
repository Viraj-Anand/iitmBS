module.exports={mem:{hier:'[[One stack matches one pair. ~~ Ek stack ek jodi milata hai.]]',cfl:'[[CFLs: union yes, intersection and complement no. ~~ CFL: union haan, intersection aur complement nahi.]]',tm:'[[A decider always halts. ~~ Decider hamesha rukta hai.]]'},
sheet:[['[[Classes and machines ~~ Classes aur machines]]',[
['Hierarchy','[[inclusion ~~ andar-bahar]]','\\text{REG}\\subset\\text{CFL}\\subset\\text{CSL}\\subset\\text{RE}','hier','hierarchy'],
['Machines','[[matching ~~ jodi]]','=DFA, PDA, LBA, TM','hier','hierarchy'],
['CSG rule','[[no shrinking ~~ chhota nahi]]','|\\alpha|\\le|\\beta|','hier','hierarchy'],
['CFL closure','[[operations ~~ operations]]','=union, concatenation, star, intersection with regular','cfl','cfl'],
['CFL pumping','[[not context-free ~~ context-free nahi]]','uv^ixy^iz\\in L','cfl','cfl'],
['TM move','[[one step ~~ ek step]]','\\delta(q,a)=(p,b,L\\text{ or }R)','tm','tm']]]],
mistakes:['[[Calling a language context-free because each of two conditions alone can be checked by a PDA. ~~ Do shartein alag-alag PDA se check hoti hain, isliye context-free kehna.]]','[[Assuming the complement of a CFL is a CFL. ~~ CFL ke complement ko CFL maan lena.]]','[[Treating a recogniser as if it always halts. ~~ Recogniser ko hamesha rukne wala maanna.]]']};
