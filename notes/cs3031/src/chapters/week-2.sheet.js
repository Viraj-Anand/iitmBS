module.exports={mem:{laws:'[[De Morgan: break the bar, change the sign. ~~ De Morgan: line todo, sign badlo.]]',canon:'[[SOP lists ones, POS lists zeros. ~~ SOP 1 wali rows, POS 0 wali.]]',chance:'[[Count the rows that give 1. ~~ 1 dene wali rows gino.]]'},
sheet:[['[[Boolean algebra ~~ Boolean algebra]]',[
['Absorption','[[drop the extra ~~ extra hatao]]','A+AB=A,\\ A+\\overline{A}B=A+B','laws','algebra'],
['De Morgan','[[bar over a group ~~ group par line]]','\\overline{AB}=\\overline{A}+\\overline{B}','laws','algebra'],
['XOR with 1','[[inverter ~~ inverter]]','X\\oplus1=\\overline{X}','laws','algebra'],
['SOP','[[rows with 1 ~~ 1 wali rows]]','F=\\Sigma m(\\ldots)','canon','canon'],
['POS','[[rows with 0 ~~ 0 wali rows]]','F=\\Pi M(\\ldots)','canon','canon'],
['Probability','[[equal inputs ~~ barabar inputs]]','P(F=1)=\\dfrac{\\text{minterms}}{2^n}','chance','chance']]]],
mistakes:['[[Breaking a De Morgan bar without changing AND to OR. ~~ De Morgan mein AND ko OR kiye bina line todna.]]','[[Reading a maxterm list as the rows where F is 1. ~~ Maxterm list ko 1 wali rows padhna.]]','[[Ignoring a bubble on a gate output. ~~ Gate output ke bubble ko nazarandaaz karna.]]']};
