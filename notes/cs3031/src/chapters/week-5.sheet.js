module.exports={mem:{kmap:'[[Big blocks, few blocks, edges wrap. ~~ Bade block, kam block, kinare ghoomte hain.]]',adder:'[[Carry is made or passed on. ~~ Carry banta hai ya aage badhta hai.]]',pla:'[[PLA both arrays, PAL the AND, ROM the OR. ~~ PLA dono, PAL AND, ROM OR.]]'},
sheet:[['[[Minimisation and adders ~~ Minimisation aur adders]]',[
['K-map block','[[2^k cells ~~ 2^k cells]]','=removes k variables','kmap','kmap'],
['Gray order','[[map labels ~~ map labels]]','00,01,11,10','kmap','kmap'],
['Half adder','[[two bits ~~ do bits]]','S=A\\oplus B,\\ C=AB','adder','adders'],
['Full adder','[[three bits ~~ teen bits]]','S=A\\oplus B\\oplus C_{in},\\ C_{out}=AB+C_{in}(A\\oplus B)','adder','adders'],
['PLA, PAL, ROM','[[programmable part ~~ programmable hissa]]','=AND and OR, AND only, OR only','pla','pla']]]],
mistakes:['[[Labelling the K-map in binary order instead of Gray order. ~~ K-map ko Gray ke bajaye binary kram mein label karna.]]','[[Making groups of 3 or 6 cells. ~~ 3 ya 6 cells ke group banana.]]','[[Forcing every don’t care into a group. ~~ Har don’t care ko group mein ghusana.]]']};
