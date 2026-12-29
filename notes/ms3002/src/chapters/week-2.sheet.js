const mem={summary:'[[Outliers move the mean, not the median. ~~ Outlier mean ko hilata hai, median ko nahi.]]',tests:'[[Means: paired t, independent t, or ANOVA. Percentages: z. Sample against population: chi square. ~~ Means: paired t, independent t, ya ANOVA. Percentages: z. Sample banaam population: chi square.]]'};
module.exports={mem,sheet:[['Choosing a test',[
['Paired t','[[same people twice ~~ wahi log do baar]]','=[[mean before and after ~~ pehle aur baad mean]]','tests','tests'],
['Independent t','[[two separate groups ~~ do alag groups]]','=[[two means ~~ do means]]','tests','tests'],
['ANOVA','[[three or more groups ~~ teen ya zyada]]','=[[several means ~~ kai means]]','tests','tests'],
['z test','[[percentages ~~ percentages]]','=[[two proportions ~~ do proportions]]','tests','tests'],
['Chi square','[[category counts ~~ category counts]]','\\chi^2=\\sum\\dfrac{(O-E)^2}{E}','tests','tests']]],
['Summaries',[['Centre','[[typical value ~~ typical value]]','=[[mean, median, mode ~~ mean, median, mode]]','summary','summary']]]],
mistakes:['[[Using the independent t test when the same people were measured twice. ~~ Wahi log do baar naape gaye aur independent t test laga diya.]]','[[Treating a top box percentage as a mean. ~~ Top box percentage ko mean maan lena.]]','[[Reading significant as important. ~~ Significant ko important samajhna.]]']};
