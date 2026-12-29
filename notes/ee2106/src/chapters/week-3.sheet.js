const mem={inline:"[[Outputs, inputs, clobbers. ~~ Outputs, inputs, clobbers.]]",
arith:"[[div: quotient eax, remainder edx. ~~ quotient eax, remainder edx.]]",
strings:"[[Always room for the zero. ~~ Zero ki jagah rakho.]]",
build:"[[Preprocess, compile, assemble, link. ~~ Preprocess, compile, assemble, link.]]"};
module.exports={mem,sheet:[["Build",[["Asm operands", "[[constraints]]", "=[[r register, m memory, = output ~~ r register, m memory, = output]]", "inline", "inline"], ["div", "[[32 bit]]", "edx{:}eax / src", "arith", "arith"], ["C string", "[[size]]", "n+1\\text{ bytes}", "strings", "strings"], ["Build", "[[four steps ~~ chaar steps]]", "=[[.c, .i, .s, .o, program ~~ .c se program]]", "build", "build"]]]],mistakes:["[[Not listing a changed register as a clobber. ~~ Badle register ko clobber mein na likhna.]]", "[[Running div with leftover data in edx. ~~ edx mein purana data rakh kar div.]]"]};
