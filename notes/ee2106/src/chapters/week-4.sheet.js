const mem={flow:"[[Startup code calls main. ~~ Startup code main bulata.]]",
frame:"[[ebp+8 first argument, ebp+4 return. ~~ ebp+8 pehla argument, ebp+4 return.]]",
conv:"[[cdecl: right to left, caller cleans. ~~ Right se left, caller saaf.]]",
manage:"[[Locals die at return. ~~ Local return par khatam.]]"};
module.exports={mem,sheet:[["Functions",[["Prologue", "[[entry ~~ entry]]", "=[[push ebp; mov ebp, esp; sub esp, N ~~ push ebp; mov; sub]]", "frame", "frame"], ["Arguments", "[[offset]]", "8+4(k-1)", "frame", "frame"], ["cdecl", "[[cleanup]]", "=[[caller adds to esp ~~ caller esp mein jodta]]", "conv", "conv"], ["Preserved", "[[callee]]", "=[[ebx, esi, edi, ebp ~~ ebx, esi, edi, ebp]]", "conv", "conv"]]]],mistakes:["[[Reading the first argument at ebp+4. ~~ Pehla argument ebp+4 par padhna.]]", "[[Changing ebx inside a function without saving it. ~~ ebx bina bachaye badalna.]]"]};
