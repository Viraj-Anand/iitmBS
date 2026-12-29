module.exports={mem:{codegen:'[[Two temporaries share a register only if their live ranges never overlap (interference graph + coloring). ~~ Do temporaries register share karte hain sirf agar unki live ranges kabhi overlap na hon (interference graph + coloring).]]'},
sheet:[['[[Target code generation ~~ Target code generation]]',[
['Instruction selection','[[same effect, cheapest ~~ same effect, sabse sasta]]','=\\text{pick a matching instruction}','codegen','codegen'],
['Interference graph','[[edge = overlap ~~ edge = overlap]]','=\\text{simultaneously-live temporaries}','codegen','codegen'],
['Register allocation','[[graph coloring ~~ graph coloring]]','=\\text{color so neighbours differ}','codegen','codegen'],
['Spill','[[not enough registers ~~ registers kam pade]]','=\\text{keep value in memory instead}','codegen','codegen']]]],
mistakes:['[[Assuming two temporaries can share a register just because they are not used at the exact same instruction - what matters is whether their live RANGES overlap at all, not a single instruction. ~~ Ye maan lena ki do temporaries register share kar sakte hain sirf kyunki wo exact ek hi instruction par use nahi hote - matter ye karta hai ki unki live RANGES kahin overlap karti hain ya nahi, sirf ek instruction nahi.]]']};
