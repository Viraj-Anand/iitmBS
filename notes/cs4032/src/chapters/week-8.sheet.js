module.exports={mem:{backpatch:'[[Emit goto _ with a blank target, remember its position; fill it in once the real target is known. ~~ goto _ khaali target ke saath banao, uski position yaad rakho; asli target pata chalte hi bhar do.]]',shortcircuit:'[[B1 && B2: B1.falselist -> result.falselist; B1.truelist -> start of B2. ~~ B1 && B2: B1.falselist -> result.falselist; B1.truelist -> B2 ka shuru.]]'},
sheet:[['[[Backpatching ~~ Backpatching]]',[
['Blank jump','[[goto _ ~~ goto _]]','=\\text{target filled in later}','backpatch','backpatch'],
['truelist','[[jumps if true ~~ true ho to jumps]]','=\\text{instructions to patch on true}','backpatch','backpatch'],
['falselist','[[jumps if false ~~ false ho to jumps]]','=\\text{instructions to patch on false}','backpatch','backpatch'],
['B1 \\&\\& B2','[[short-circuit ~~ short-circuit]]','=B_1.false\\to result.false,\\ B_1.true\\to B_2','shortcircuit','backpatch']]]],
mistakes:['[[Forgetting that B1\'s truelist in B1&&B2 must jump into B2\'s code (not straight to true) - B2 still needs to run. ~~ Ye bhool jaana ki B1&&B2 mein B1 ki truelist ko B2 ke code mein jump karna hai (seedha true nahi) - B2 ko chalna hi hai.]]']};
