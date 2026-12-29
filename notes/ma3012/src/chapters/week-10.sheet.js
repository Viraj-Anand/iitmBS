const mem={
 ttests:'[[t value = Estimate / Std. Error in summary(lm()). ~~ t value = Estimate / Std. Error summary(lm()) mein.]]',
 anovar:'[[Overall ANOVA p-value vs pairwise TukeyHSD comparisons. ~~ Poora ANOVA p-value vs pairwise TukeyHSD comparisons.]]'};
module.exports={mem,sheet:[['Testing in R',[
 ['Coefficient t-test','[[summary(lm()) ~~ summary(lm())]]','t=\\text{Estimate}/\\text{Std. Error}','ttests','ttests'],
 ['ANOVA in R','[[aov() or anova(lm()) ~~ aov() ya anova(lm())]]','\\text{Df, Sum Sq, F, Pr(>F)}','anovar','anovar'],
 ['Pairwise follow-up','[[TukeyHSD() ~~ TukeyHSD()]]','\\text{which pairs differ}','anovar','anovar']]]],
mistakes:['[[Reading a small p-value as a large effect size. ~~ Chhota p-value ko bada asar maan lena.]]','[[Skipping the pairwise test after a significant overall ANOVA. ~~ Poora ANOVA significant hone ke baad pairwise test chhod dena.]]']};
