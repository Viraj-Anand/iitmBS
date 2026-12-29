module.exports={mem:{polyred:'[[Reduce from the known hard problem to the new one. ~~ Jaani mushkil problem se nayi mein reduce karo.]]',three:'[[Independent set, its cover, its clique in the complement. ~~ Independent set, uska cover, complement mein clique.]]',hard:'[[Two is often easy, three often hard. ~~ Do aksar aasaan, teen aksar mushkil.]]'},
sheet:[['[[NP-completeness ~~ NP-completeness]]',[
['Poly reduction','[[direction ~~ disha]]','A\\le_p B,\\ B\\in P\\Rightarrow A\\in P','polyred','polyred'],
['NP-complete','[[two parts ~~ do hisse]]','=in NP and NP-hard','polyred','polyred'],
['Cook-Levin','[[first one ~~ pehli]]','=SAT is NP-complete','polyred','polyred'],
['Cover and independent','[[n vertices ~~ n vertices]]','S\\ \\text{independent}\\iff V\\setminus S\\ \\text{cover}','three','three'],
['Easy cousins','[[in P ~~ P mein]]','=2-SAT, 2-colouring, Euler circuit','hard','hard']]]],
mistakes:['[[Proving NP-completeness by only reducing the new problem to SAT. That shows it is in NP, not that it is hard. ~~ Sirf SAT mein reduce karna: isse NP mein hona dikhta hai, mushkil hona nahi.]]','[[Forgetting to show membership in NP. ~~ NP membership dikhana bhoolna.]]','[[Using a reduction that takes exponential time. ~~ Exponential time wala reduction lena.]]']};
