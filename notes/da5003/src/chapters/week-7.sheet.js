const mem={
 bayes:'[[Predict the more likely label. ~~ Zyada sambhav label predict.]]',
 error:'[[Average of the smaller of eta and 1 minus eta. ~~ eta aur 1 minus eta mein chhote ka average.]]',
 decomposition:'[[Approximation: class too small. Estimation: data too little. ~~ Approximation: class chhoti. Estimation: data kam.]]'};
module.exports={mem,sheet:[['Learning theory',[
 ['Bayes rule','[[optimal ~~ sabse accha]]','1[\\eta(x)\\gt 1/2]','bayes','bayes'],
 ['Bayes error','[[floor ~~ floor]]','E\\min(\\eta,1-\\eta)','error','error'],
 ['Excess risk','[[two parts ~~ do hisse]]','est + approx','decomposition','decomposition']]]],
mistakes:['[[Averaging over x without its probabilities. ~~ x ki probability ke bina average.]]','[[Swapping estimation and approximation. ~~ Estimation aur approximation ulta.]]','[[Reading training error as true risk. ~~ Training error ko true risk samajhna.]]']};
