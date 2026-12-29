module.exports={mem:{red:'[[Hardness goes from A to B. ~~ Mushkil A se B ki taraf.]]',rice:'[[Language property, not trivial: undecidable. ~~ Language ki non-trivial property: undecidable.]]',pcp:'[[Match top and bottom; no algorithm can always tell. ~~ Upar-neeche milao; koi algorithm har baar nahi bata sakta.]]'},
sheet:[['[[Reductions ~~ Reductions]]',[
['Definition','[[computable f ~~ computable f]]','w\\in A\\iff f(w)\\in B','red','mapping'],
['B decidable','[[then ~~ to]]','A\\ \\text{decidable}','red','mapping'],
['A not recognisable','[[then ~~ to]]','B\\ \\text{not recognisable}','red','mapping'],
['Complements','[[same f ~~ wahi f]]','\\overline{A}\\le_m\\overline{B}','red','mapping'],
['Rice','[[properties of L(M) ~~ L(M) ki property]]','=non-trivial means undecidable','rice','rice'],
['PCP','[[tiles ~~ tiles]]','=undecidable','pcp','pcp']]]],
mistakes:['[[Reducing the new problem to a known hard one to prove it hard. ~~ Nayi problem ko mushkil dikhane ke liye use jaani problem mein reduce karna.]]','[[Applying Rice’s theorem to a property of the machine, such as its number of states. ~~ Machine ki property par Rice lagana.]]','[[Using a reduction function that may not halt. ~~ Aisa function lena jo ruke hi nahi.]]']};
