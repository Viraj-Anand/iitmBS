const mem={
 fixran:'[[Specific levels of interest: fixed. Sample from a population: random. ~~ Khaas interest wale levels: fixed. Population ka sample: random.]]',
 compare:'[[Fixed: one mean per group. Random: overall mean plus one variance. ~~ Fixed: har group ka mean. Random: overall mean plus ek variance.]]'};
module.exports={mem,sheet:[['Fixed vs random effects',[
 ['Choosing','[[specific vs sampled levels ~~ khaas vs sampled levels]]','\\text{fixed or random?}','fixran','fixran'],
 ['Parameters','[[fixed: k means ~~ fixed: k means]]','k\\text{ means vs }1\\text{ variance}','compare','compare'],
 ['Comparing in R','[[nested models, LRT ~~ nested models, LRT]]','\\text{anova()}','compare','compare']]]],
mistakes:['[[Treating a sampled group as fixed just because there are few levels. ~~ Kam levels hone se sampled group ko fixed maan lena.]]','[[Assuming the fixed model always fits better. ~~ Fixed model ko hamesha behtar fit maan lena.]]']};
