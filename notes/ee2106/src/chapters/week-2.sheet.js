const mem={jump:"[[cmp sets flags; l and g are signed, b and a unsigned. ~~ l,g signed; b,a unsigned.]]",
stack:"[[Down on push, up on pop. ~~ push neeche, pop upar.]]",
call:"[[call pushes, ret pops. ~~ call push, ret pop.]]",
string:"[[rep repeats ecx times. ~~ rep ecx baar.]]"};
module.exports={mem,sheet:[["Control flow",[["Signed jumps", "[[compare]]", "=[[jl, jg; unsigned jb, ja ~~ jl, jg signed; jb, ja unsigned]]", "jump", "jump"], ["push", "[[dword]]", "esp\\leftarrow esp-4", "stack", "stack"], ["ret", "[[return]]", "=[[pops into eip ~~ eip mein pop]]", "call", "call"], ["rep movsb", "[[copy]]", "=[[ecx bytes from esi to edi ~~ esi se edi ecx byte]]", "string", "string"]]]],mistakes:["[[Using signed jumps on unsigned data. ~~ Unsigned data par signed jump.]]", "[[Returning with extra items left on the stack. ~~ Stack mein extra cheez chhod kar ret.]]"]};
