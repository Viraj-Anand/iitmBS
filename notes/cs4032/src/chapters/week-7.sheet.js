module.exports={mem:{expr:'[[One TAC instruction per operator node; walk the expression tree bottom-up. ~~ Har operator node ke liye ek TAC instruction; expression tree bottom-up chalo.]]'},
sheet:[['[[Three-address code ~~ Three-address code]]',[
['TAC instruction','[[at most 1 operator ~~ zyada se zyada 1 operator]]','=\\text{result}=\\text{op}_1\\ op\\ \\text{op}_2','expr','expr'],
['Temporaries','[[one per operator node ~~ har operator node ke liye ek]]','=\\text{count of internal tree nodes}','expr','expr'],
['Generation order','[[bottom-up ~~ bottom-up]]','=\\text{children before parent}','expr','expr']]]],
mistakes:['[[Forgetting that precedence is already fixed by the parse tree\'s shape - you never need to re-derive it while generating TAC. ~~ Ye bhool jaana ki precedence parse tree ke shape se pehle hi tay hai - TAC banate waqt use dobara derive karne ki zaroorat nahi.]]']};
