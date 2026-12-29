module.exports={mem:{grammar:'[[Leftmost derivation: always expand the leftmost non-terminal. ~~ Leftmost derivation: hamesha sabse left wala non-terminal expand karo.]]',topdown:'[[FIRST(X): tokens that can start X. FOLLOW(X): tokens that can come right after X. ~~ FIRST(X): tokens jo X se shuru hote hain. FOLLOW(X): tokens jo X ke turant baad aa sakte hain.]]'},
sheet:[['[[Grammars and top-down parsing ~~ Grammars aur top-down parsing]]',[
['Leftmost derivation','[[always expand ~~ hamesha expand]]','=\\text{leftmost remaining nonterminal}','grammar','grammar'],
['Left recursion','[[breaks recursive descent ~~ recursive descent todta hai]]','E\\to E\\alpha\\Rightarrow\\text{infinite recursion}','topdown','topdown'],
['FIRST(X)','[[can start X ~~ X se shuru ho sakte]]','=\\{\\text{tokens X can begin with}\\}','topdown','topdown'],
['FOLLOW(X)','[[can come after X ~~ X ke baad aa sakte]]','=\\{\\text{tokens right after X}\\}','topdown','topdown']]]],
mistakes:['[[Confusing FIRST (what a non-terminal can start with) with FOLLOW (what can come right after it). ~~ FIRST (non-terminal kis se shuru hota hai) ko FOLLOW (uske turant baad kya aata hai) se ulatna.]]']};
