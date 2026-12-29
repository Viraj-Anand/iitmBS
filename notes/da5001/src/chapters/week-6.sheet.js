const mem={
 optimizer:'[[No statistics, no good plan: ANALYZE and CBO. ~~ Statistics nahi to accha plan nahi: ANALYZE aur CBO.]]',
 joins:'[[Small side: hash or broadcast it. ~~ Chhoti side: hash ya broadcast.]]',
 backlog:'[[Processing time must not exceed the interval. ~~ Processing time interval se zyada nahi.]]'};
module.exports={mem,sheet:[['Queries',[
 ['Push down','[[shrink early ~~ jaldi chhota karo]]','=filter and project first','[[Smaller joins. ~~ Chhote joins.]]','algebra'],
 ['Statistics','[[better plans ~~ behtar plan]]','=ANALYZE TABLE, CBO on','optimizer','optimizer'],
 ['Join cost','[[compare methods ~~ tareeke compare]]','mn,\\; m\\log m+n\\log n,\\; m+n','joins','joins'],
 ['Stream stability','[[no backlog ~~ backlog nahi]]','t_{\\text{process}}\\le t_{\\text{interval}}','backlog','backlog']]]],
mistakes:['[[Tuning code before reading EXPLAIN. ~~ EXPLAIN padhe bina code tune karna.]]','[[Shuffling a huge table to join a tiny one. ~~ Chhoti table ke liye badi table shuffle karna.]]','[[Expecting a shorter trigger to clear a backlog. ~~ Chhote trigger se backlog saaf hone ki umeed.]]']};
