module.exports={mem:{alu:'[[Flip B and add one: subtraction. ~~ B palto aur ek jodo: ghatana.]]',flags:'[[Same signs in, other sign out: overflow. ~~ Andar ek sign, bahar ulta: overflow.]]',timing:'[[Address, fetch, then the opcode decides. ~~ Address, fetch, phir opcode batata hai.]]'},
sheet:[['[[ALU and control ~~ ALU aur control]]',[
['Add or subtract','[[s = 1 subtracts ~~ s = 1 ghatata]]','S=A+(B\\oplus s)+s','alu','alu'],
['Select bits','[[N operations ~~ N operations]]','\\lceil\\log_2N\\rceil','alu','alu'],
['Overflow','[[signed ~~ signed]]','V=c_n\\oplus c_{n-1}','flags','arithmetic'],
['Lookahead','[[carry ~~ carry]]','c_{i+1}=g_i+p_ic_i','flags','arithmetic'],
['Fetch','T1, T2','MAR\\leftarrow PC;\\ IR\\leftarrow M[MAR]','timing','timing'],
['Time','[[k states ~~ k states]]','k\\cdot t_{clock}','timing','timing']]]],
mistakes:['[[Forgetting the carry in of 1 when subtracting. ~~ Ghatate samay carry in 1 bhoolna.]]','[[Taking the carry flag for signed overflow. ~~ Carry flag ko signed overflow samajhna.]]','[[Executing before the fetch is finished. ~~ Fetch poora hone se pehle execute karna.]]']};
