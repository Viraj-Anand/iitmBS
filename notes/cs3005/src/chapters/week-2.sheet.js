module.exports={mem:{base:'[[One hex digit is four bits. ~~ Ek hex digit chaar bits.]]',signed:'[[Flip and add one. ~~ Palto aur ek jodo.]]',count:'[[Count the values first, then find the power of two. ~~ Pehle values gino, phir 2 ki power.]]'},
sheet:[['[[Numbers ~~ Numbers]]',[
['Base b to decimal','[[any base ~~ koi bhi base]]','\\sum d_i\\,b^i','base','bases'],
['Unsigned, N bits','[[range ~~ range]]','0\\ \\text{to}\\ 2^N-1','signed','signed'],
['Signed magnitude','[[range, two zeros ~~ range, do zero]]','\\pm(2^{N-1}-1)','signed','signed'],
['Two’s complement','[[range ~~ range]]','-2^{N-1}\\ \\text{to}\\ 2^{N-1}-1','signed','signed'],
['Minimum bits','[[K things ~~ K cheezein]]','n=\\lceil\\log_2 K\\rceil','count','minbits'],
['ASCII','[[common codes ~~ aam codes]]','=A is 65, a is 97, 0 is 48','[[7 bits. ~~ 7 bits.]]','chars']]]],
mistakes:['[[Reading the remainders from top to bottom after repeated division. ~~ Bhaag ke remainders upar se neeche padhna.]]','[[Using the signed magnitude range for two’s complement. ~~ Two’s complement ke liye signed magnitude ki range lagana.]]','[[Forgetting to count zero when counting the values in a range. ~~ Range ki values ginte waqt zero bhool jaana.]]']};
