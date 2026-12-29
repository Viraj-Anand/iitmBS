module.exports={mem:{trace:'[[One line, one change, newest value. ~~ Ek line, ek badlaav, sabse nayi value.]]',parts:'[[ALU computes, control unit directs, PC points to the next instruction. ~~ ALU hisaab, control unit nirdesh, PC agla instruction.]]'},
sheet:[['[[The machine ~~ Machine]]',[
['Load, compute, store','[[every computation ~~ har computation]]','=M to R, work on R, R to M','trace','trace'],
['JNZ label','[[loops ~~ loops]]','=jump back while the result is not zero','[[When it becomes zero, fall through. ~~ Zero hote hi aage.]]','branch'],
['Speed order','[[memory ~~ memory]]','=registers, cache, RAM, disk','[[Fast means small and costly. ~~ Tez matlab chhota aur mehnga.]]','hierarchy'],
['Cache','[[often used data ~~ baar-baar wala data]]','=between CPU and RAM','[[A nearby copy. ~~ Paas rakhi copy.]]','hierarchy'],
['ALU, control, PC','[[inside the CPU ~~ CPU ke andar]]','=compute, direct, point','parts','cpu']]]],
mistakes:['[[Using the old value of a register that an earlier line already changed. ~~ Upar ki line se badal chuke register ki purani value lena.]]','[[Skipping every line after a condition instead of only the one named. ~~ Condition ke baad saari lines skip kar dena, jabki sirf ek karni thi.]]','[[Mixing up the order by size with the order by speed. ~~ Size wale kram aur speed wale kram ko ulat dena.]]']};
