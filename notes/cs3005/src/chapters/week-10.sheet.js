module.exports={mem:{files:'[[w wipes, a appends, r reads. ~~ w mitata hai, a jodta hai, r padhta hai.]]',bits:'[[AND keeps, OR sets, XOR flips. ~~ AND rakhta hai, OR set karta hai, XOR palatta hai.]]'},
sheet:[['[[Files ~~ Files]]',[
['Open, close','[[every file ~~ har file]]','=fopen(name, mode), fclose(f)','files','files'],
['Keep and update','[[read and write ~~ padho aur likho]]','=r+','files','files'],
['Erase and write','[[new content ~~ naya content]]','=w or w+','files','files'],
['Move, report','[[position ~~ position]]','=fseek, ftell','files','files']]],
['[[Bits ~~ Bits]]',[
['Shift left','[[multiply ~~ guna]]','x\\ll n = x\\cdot 2^n','bits','bits'],
['Shift right','[[unsigned divide ~~ unsigned bhaag]]','x\\gg n=\\lfloor x/2^n\\rfloor','bits','bits'],
['Masks','[[keep, set, clear, flip ~~ rakho, set, saaf, palto]]','=x&m, x OR m, x&~m, x^m','bits','bits']]]],
mistakes:['[[Opening an existing file with w when the old content was needed. ~~ Purana content chahiye tha aur w se khol diya.]]','[[Writing a single & where && was meant, or the reverse. ~~ && ki jagah & likhna, ya ulta.]]','[[Storing the result of fgetc in a char and missing EOF. ~~ fgetc ka result char mein rakhna aur EOF chhoot jaana.]]']};
