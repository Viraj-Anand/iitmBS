module.exports={mem:{mux:'[[Selects choose, data inputs hold the truth table. ~~ Selects chunte hain, data inputs truth table rakhte hain.]]',decoder:'[[One output per minterm. ~~ Har minterm ka ek output.]]',compare:'[[Top differing bit decides. ~~ Upar ka pehla alag bit faisla karta hai.]]'},
sheet:[['[[Combinational blocks ~~ Combinational blocks]]',[
['2:1 mux','[[output ~~ output]]','Y=\\overline{S}I_0+SI_1','mux','mux'],
['Mux tree','[[from 2:1 ~~ 2:1 se]]','2^n-1\\ \\text{muxes}','mux','mux'],
['Function on a mux','[[n variables ~~ n variables]]','2^{n-1}:1\\ \\text{is enough}','mux','mux'],
['Decoder','[[n inputs ~~ n inputs]]','2^n\\ \\text{outputs, one is 1}','decoder','decoder'],
['1 bit compare','[[greater, equal ~~ bada, barabar]]','A\\overline{B},\\ \\overline{A\\oplus B}','compare','compare']]]],
mistakes:['[[Reading data inputs in drawing order when they are not drawn in number order. ~~ Data inputs ko number ke bajaye drawing ke kram mein padhna.]]','[[Mixing up which select line is the high bit. ~~ Kaunsi select line high bit hai, ye gadbad karna.]]','[[Confusing a decoder with a multiplexer: a decoder has no data inputs to choose from. ~~ Decoder ko multiplexer samajhna: decoder mein chunne ko data inputs nahi hote.]]']};
