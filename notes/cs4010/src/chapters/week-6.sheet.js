module.exports={mem:{sql:'[[IS NULL, never = NULL. ~~ IS NULL, = NULL kabhi nahi.]]',group:'[[WHERE rows, HAVING groups. ~~ WHERE rows, HAVING groups.]]',join:'[[LEFT keeps all left rows. ~~ LEFT saari left rows.]]'},
sheet:[['SQL',[
['Order','[[logical ~~ logical]]','=FROM WHERE GROUP HAVING SELECT ORDER LIMIT','group','group'],
['Paging','[[page p ~~ page p]]','\\text{OFFSET}=(p-1)s','group','group'],
['COUNT','[[NULLs ~~ NULL]]','=COUNT(col) skips NULL','group','group'],
['LEFT JOIN','[[keep left ~~ left rakho]]','=NULLs where no match','join','join'],
['NULL','[[test ~~ test]]','=IS NULL','sql','sql']]]],
mistakes:['[[Putting an aggregate condition in WHERE ~~ Aggregate shart WHERE mein daalna]]']};
