const mem={
 mledist:'[[MLE variance is approximately 1/Fisher information. ~~ MLE ka variance lagbhag 1/Fisher information.]]',
 predict:'[[Prediction interval adds residual variance, always wider. ~~ Prediction interval residual variance jodta, hamesha chaudaa.]]'};
module.exports={mem,sheet:[['Distribution of the MLE and prediction',[
 ['MLE distribution','[[large-sample normal ~~ large-sample normal]]','\\hat\\theta\\approx N(\\theta,I(\\theta)^{-1})','mledist','mledist'],
 ['Confidence interval','[[uncertainty in beta-hat ~~ beta-hat ki uncertainty]]','x_0^T\\hat\\beta\\pm t\\cdot\\mathrm{se}','predict','predict'],
 ['Prediction interval','[[plus residual variance ~~ plus residual variance]]','\\pm t\\sqrt{\\mathrm{se}^2+\\sigma^2}','predict','predict']]]],
mistakes:['[[Using the confidence interval formula when a prediction interval is asked for. ~~ Prediction interval maangne par confidence interval ka formula istemaal karna.]]','[[Thinking more Fisher information makes the MLE less precise. ~~ Zyaada Fisher information se MLE kam precise hota, aisa sochna.]]']};
