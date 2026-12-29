const mem={
 oneway:'[[SST = SSB + SSW; F compares them scaled by df. ~~ SST = SSB + SSW; F inhe df se scale karke compare karta.]]',
 twoway:'[[Crossing lines in an interaction plot mean a real interaction. ~~ Interaction plot mein lines kaatna asli interaction batata.]]'};
module.exports={mem,sheet:[['ANOVA',[
 ['Variance split','[[total = between + within ~~ total = between + within]]','SST=SSB+SSW','oneway','oneway'],
 ['ANOVA F','[[between vs within ~~ between vs within]]','F=\\frac{SSB/(k-1)}{SSW/(n-k)}','oneway','oneway'],
 ['Interaction','[[effect depends on other factor ~~ asar doosre factor par nirbhar]]','(\\alpha\\beta)_{ij}','twoway','twoway']]]],
mistakes:['[[Concluding which specific groups differ from an overall significant F. ~~ Poora F significant hone se kaunse groups alag ye seedha nikaal lena.]]','[[Reading main effects alone when there is a strong interaction. ~~ Zabardast interaction hote hue bhi sirf main effects padhna.]]']};
