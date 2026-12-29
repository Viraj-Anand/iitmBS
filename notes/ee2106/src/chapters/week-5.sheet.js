const mem={align:"[[Each member on a multiple of its size. ~~ Har member apne size ke multiple par.]]",
recur:"[[One frame per call. ~~ Har call ka frame.]]",
pointers:"[[Pointer steps are in elements. ~~ Pointer element ke hisaab se badhta.]]",
cpp:"[[Objects are structs plus a hidden this. ~~ Object struct aur chhupa this.]]"};
module.exports={mem,sheet:[["Memory",[["Alignment", "[[rule ~~ niyam]]", "\\text{addr}\\bmod s=0", "align", "align"], ["Recursion", "[[stack]]", "=[[depth frames live ~~ depth jitne frame]]", "recur", "recur"], ["Pointer step", "[[arithmetic]]", "p+k\\Rightarrow p+k\\cdot sizeof(*p)", "pointers", "pointers"], ["Virtual call", "[[lookup]]", "=[[vptr to vtable to function ~~ vptr, vtable, function]]", "cpp", "cpp"]]]],mistakes:["[[Adding member sizes and calling it sizeof. ~~ Member sizes jod kar sizeof maanna.]]", "[[Recursion without a reachable base case. ~~ Pahunch wala base case na hona.]]"]};
