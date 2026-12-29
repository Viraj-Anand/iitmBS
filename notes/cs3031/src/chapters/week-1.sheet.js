module.exports={mem:{system:'[[Size is locations times bits each. ~~ Size = locations × har location ke bits.]]',base:'[[Every digit is below its base. ~~ Har digit base se chhota.]]',comp:'[[Flip and add one. ~~ Palto aur ek jodo.]]',gates:'[[XOR means different. ~~ XOR yaani alag.]]'},
sheet:[['[[Numbers ~~ Numbers]]',[
['Unsigned range','[[n bits ~~ n bits]]','0\\ \\text{to}\\ 2^n-1','base','numbers'],
['Bits for N values','[[smallest n ~~ sabse chhota n]]','\\lceil\\log_2 N\\rceil','base','numbers'],
['Signed range','[[2s complement ~~ 2s complement]]','-2^{n-1}\\ \\text{to}\\ 2^{n-1}-1','comp','signed'],
['Subtract','[[drop carry ~~ carry chhodo]]','A-B=A+\\overline{B}+1','comp','signed'],
['Memory size','[[total bits ~~ total bits]]','\\text{locations}\\times\\text{addressability}','system','system'],
['XOR','[[difference ~~ antar]]','A\\oplus B=A\\overline{B}+\\overline{A}B','gates','gates']]]],
mistakes:['[[Using 4 bits for the number 16 because 16 values need 4 bits. ~~ 16 values ko 4 bits, isliye number 16 ko bhi 4 bits maanna.]]','[[Forgetting the plus 1 in the 2s complement. ~~ 2s complement mein plus 1 bhoolna.]]','[[Saying Moore’s law is about transistor size doubling. ~~ Moore ke niyam ko size doguna hona kehna.]]']};
