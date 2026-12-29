module.exports={mem:{universal:'[[NAND: 1, 2, 3, 4 for NOT, AND, OR, XOR. ~~ NAND: NOT 1, AND 2, OR 3, XOR 4.]]',pos:'[[Group the zeros for POS. ~~ POS ke liye zeros group karo.]]',timing:'[[One slot, one row. ~~ Ek slot, ek row.]]'},
sheet:[['[[Gate design ~~ Gate design]]',[
['NAND counts','[[2 input ~~ 2 input]]','=NOT 1, AND 2, OR 3, XOR 4','universal','universal'],
['NOR counts','[[2 input ~~ 2 input]]','=NOT 1, OR 2, AND 3, XNOR 4, XOR 5','universal','universal'],
['SOP to NAND','[[two levels ~~ do level]]','AB+CD=\\overline{\\overline{AB}\\cdot\\overline{CD}}','universal','universal'],
['Incomplete set','[[no inversion ~~ palat nahi]]','=AND and OR alone','universal','universal'],
['POS from zeros','[[group zeros ~~ zeros jodo]]','F=\\overline{\\text{SOP of }\\overline{F}}','pos','pos'],
['Delay','[[longest path ~~ lamba raasta]]','t=\\sum t_{gate}','timing','timing']]]],
mistakes:['[[Counting gates before minimising the function. ~~ Minimise kiye bina gates ginna.]]','[[Forgetting that an inverted input costs a gate when complements are not given. ~~ Complement diye na hon to inverter gate bhoolna.]]','[[Using NAND-NAND for a POS expression. ~~ POS ke liye NAND-NAND lagana.]]']};
