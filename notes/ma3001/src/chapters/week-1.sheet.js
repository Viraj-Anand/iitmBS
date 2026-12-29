const mem={
 sets:'[[A set can be an element; multisets count repeats. ~~ Set element ho sakta; multiset dohraav ginta.]]',
 ops:'[[Complement flips union and intersection. ~~ Complement union-intersection palat-ta.]]',
 functions:'[[Injective: no clash. Surjective: all hit. ~~ Injective: takraav nahi. Surjective: sab mile.]]',
 sequences:'[[Check the start index. ~~ Shuru index jaancho.]]'};
module.exports={mem,sheet:[['Foundations',[
 ['Power set','[[size ~~ size]]','2^n','sets','sets'],
 ['Symmetric difference','[[exactly one ~~ theek ek]]','(A-B)\\cup(B-A)','ops','ops'],
 ['Absorption','[[identity ~~ identity]]','A\\cup(A\\cap B)=A','ops','ops'],
 ['Composition','[[order ~~ kram]]','(g\\circ f)(x)=g(f(x))','functions','functions'],
 ['Squares','[[summation ~~ jod]]','n(n+1)(2n+1)/6','sequences','sequences']]]],
mistakes:['[[Confusing element with subset. ~~ Element aur subset milana.]]','[[Rounding negative floors toward zero. ~~ Negative floor ko zero ki taraf.]]','[[Composing in the wrong order. ~~ Composition ulte kram mein.]]']};
