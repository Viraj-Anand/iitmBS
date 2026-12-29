const mem={
 cv:'[[Low training error, high test error signals overfitting. ~~ Kam training error, bada test error overfitting batata.]]',
 bootstrap:'[[Resample with replacement to estimate variability. ~~ Replacement ke saath resample karke variability andaazo.]]'};
module.exports={mem,sheet:[['Model selection and resampling',[
 ['k-fold CV','[[average held-out error ~~ bacha hua fold ka average error]]','\\widehat{CV}=\\tfrac1k\\sum_iErr_i','cv','cv'],
 ['Overfitting sign','[[train low, test high ~~ train kam, test bada]]','\\text{training} \\ll \\text{test error}','cv','cv'],
 ['Bootstrap','[[resample with replacement ~~ replacement ke saath resample]]','\\text{spread of resampled estimates}','bootstrap','bootstrap']]]],
mistakes:['[[Judging a model only by its training error. ~~ Model ko sirf training error se jaanchna.]]','[[Choosing a hyperparameter without any cross-validation. ~~ Bina cross-validation ke hyperparameter chunna.]]']};
