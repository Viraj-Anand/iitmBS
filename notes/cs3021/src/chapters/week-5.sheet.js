module.exports={mem:{pda:'[[Leftmost pushed symbol is the new top. ~~ Daali hui string ka baayan symbol naya top.]]',cyk:'[[Short substrings first, then every split. ~~ Pehle chhoti substrings, phir har tod.]]',accept:'[[PDAs equal grammars; deterministic ones are weaker. ~~ PDA grammar ke barabar; deterministic kamzor.]]'},
sheet:[['[[PDA and CYK ~~ PDA aur CYK]]',[
['Transition','[[read a, top X ~~ a padho, top X]]','\\delta(q,a,X)\\ni(p,\\gamma)','pda','pda'],
['Push, pop','[[stack change ~~ stack badlaav]]','\\gamma=YX\\ \\text{push},\\ \\gamma=\\varepsilon\\ \\text{pop}','pda','pda'],
['CYK time','[[fixed grammar ~~ tay grammar]]','O(n^3)','cyk','cyk'],
['CYK cells','[[length n ~~ length n]]','n(n+1)/2','cyk','cyk'],
['Acceptance','[[two ways ~~ do tareeke]]','=final state or empty stack, equal power','accept','accept']]]],
mistakes:['[[Pushing the string in the wrong order, so the top is wrong. ~~ Ulte kram mein push karke top galat karna.]]','[[Running CYK on a grammar that is not in CNF. ~~ CNF ke bina CYK chalana.]]','[[Assuming deterministic and nondeterministic PDAs are equal, as for finite automata. ~~ Finite automata ki tarah PDA mein bhi D aur N ko barabar maanna.]]']};
