module.exports={mem:{control:'[[Bits of a field give two to that power choices. ~~ Field ke bits se 2 ki power vikalp.]]',bus:'[[One driver, any listeners. ~~ Ek likhne wala, sunne wale kitne bhi.]]',isa:'[[Fetch, decode, execute. ~~ Fetch, decode, execute.]]'},
sheet:[['[[Processor basics ~~ Processor basics]]',[
['Register field','[[R registers ~~ R registers]]','\\lceil\\log_2 R\\rceil','control','control'],
['Three address word','[[op and three registers ~~ op aur teen registers]]','b_{op}+3\\,b_{reg}','control','control'],
['Register transfer','[[one source ~~ ek source]]','R_d\\leftarrow R_s','bus','bus'],
['Instruction cycle','[[steps ~~ steps]]','=fetch, decode, execute, write back','isa','isa'],
['Memory size','[[bits ~~ bits]]','\\text{locations}\\times\\text{addressability}','isa','isa']]]],
mistakes:['[[Using the number of registers as the number of bits of the field. ~~ Registers ki ginti ko field ke bits maan lena.]]','[[Letting two registers drive the bus at once. ~~ Do registers ko ek saath bus par daalna.]]','[[Counting only one source register for a two source ALU instruction. ~~ Do source wale ALU instruction mein ek hi source ginna.]]']};
