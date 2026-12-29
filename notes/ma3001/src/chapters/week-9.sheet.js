const mem={
 equivalence:'[[The same in some way: cut into classes. ~~ Kisi tarah same: classes mein baanto.]]',
 poset:'[[Maximal: nothing above. Greatest: above all. ~~ Maximal: upar kuch nahi. Greatest: sab ke upar.]]',
 lattice:'[[Every two need one lowest roof and one highest floor. ~~ Har do ko ek sabse neechi chhat, ek sabse oonchi zameen.]]',
 boolean:'[[One product per row with a 1. ~~ 1 wali har row ka ek product.]]'};
module.exports={mem,sheet:[['[[Orders and Boolean algebra ~~ Orders aur Boolean algebra]]',[
 ['Equivalence','[[three properties ~~ teen gun]]','=reflexive, symmetric, transitive','equivalence','equivalence'],
 ['Pairs','[[class sizes ~~ class sizes]]','s_1^2+s_2^2+\\cdots','equivalence','equivalence'],
 ['Partial order','[[three properties ~~ teen gun]]','=reflexive, antisymmetric, transitive','poset','poset'],
 ['Join and meet','[[divides ~~ divides]]','\\operatorname{lcm}(a,b),\\ \\gcd(a,b)','lattice','lattice'],
 ['Absorption','','x+xy=x,\\ x+\\bar xy=x+y','boolean','boolean'],
 ['Functions','n variables','2^{2^n}','boolean','boolean']]]],
mistakes:['[[Mixing up maximal and greatest. ~~ Maximal aur greatest mila dena.]]','[[Drawing edges that follow from others in a Hasse diagram. ~~ Hasse diagram mein faaltu edges.]]','[[Taking any upper bound for the least one. ~~ Kisi bhi upper bound ko least samajhna.]]']};
