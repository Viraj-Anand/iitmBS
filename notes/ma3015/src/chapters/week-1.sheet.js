const mem={
 review:'[[Point estimate: one number. Interval: a likely range. ~~ Point estimate: ek number. Interval: ek shayad wala range.]]',
 rwork:'[[summary(lm()): Estimate, Std. Error, t value, Pr(>|t|). ~~ summary(lm()): Estimate, Std. Error, t value, Pr(>|t|).]]'};
module.exports={mem,sheet:[['Review and working in R',[
 ['Point vs interval','[[one number vs a range ~~ ek number vs range]]','\\hat\\theta\\text{ vs }[\\hat\\theta-e,\\hat\\theta+e]','review','review'],
 ['p-value','[[small rejects H0 ~~ chhota H0 reject karta]]','p<\\alpha\\Rightarrow\\text{reject }H_0','review','review'],
 ['lm() summary','[[key columns ~~ khaas columns]]','\\text{Estimate, SE, }t\\text{, Pr(>|t|)}','rwork','rwork']]]],
mistakes:['[[Treating a point estimate as if it were exact. ~~ Point estimate ko ekdum sahi maan lena.]]','[[Mixing up which summary(lm()) column is which. ~~ summary(lm()) ke columns mein ghalat-fehmi.]]']};
