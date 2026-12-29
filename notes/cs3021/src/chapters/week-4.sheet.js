module.exports={mem:{gen:'[[Solve the small variables first. ~~ Pehle chhote variables hal karo.]]',ambig:'[[Two trees, one string: ambiguous. ~~ Ek string, do ped: ambiguous.]]',normal:'[[CNF: two variables or one terminal. ~~ CNF: do variables ya ek terminal.]]'},
sheet:[['[[Grammars ~~ Grammars]]',[
['CFG rule','[[shape ~~ roop]]','A\\to\\alpha','gen','generate'],
['Equal blocks','[[matching counts ~~ barabar ginti]]','S\\to aSb\\mid\\varepsilon','gen','generate'],
['Ambiguity','[[test ~~ test]]','=two parse trees for one string','ambig','ambig'],
['CNF','[[for CYK ~~ CYK ke liye]]','A\\to BC\\mid a','normal','normal'],
['CNF steps','[[length n ~~ length n]]','2n-1','normal','normal'],
['GNF','[[one terminal per step ~~ har step ek terminal]]','A\\to a\\alpha','[[Derivation length equals n. ~~ Derivation length n.]]','normal']]]],
mistakes:['[[Saying a grammar is ambiguous because one tree can be derived in two orders. ~~ Ek hi ped ke do kram ko ambiguity kehna.]]','[[Removing unreachable variables before the non-producing ones. ~~ Na banane wale se pehle na pahunchne wale hatana.]]','[[Treating a unit production as valid CNF. ~~ Unit production ko CNF maanna.]]']};
