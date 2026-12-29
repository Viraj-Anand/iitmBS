const mem={
 weighted:'[[Divide by sum of weights, cancels unknown normaliser. ~~ Weights ke jod se baanto, anjaana normaliser cancel.]]',
 mle:'[[MLE maximises L(theta), or equivalently the log-likelihood. ~~ MLE L(theta), ya log-likelihood maximise karta.]]'};
module.exports={mem,sheet:[['Weighted importance sampling and MLE',[
 ['Self-normalised IS','[[divide by sum of weights ~~ weights ke jod se baanto]]','\\hat\\theta=\\tfrac{\\sum w_ih(X_i)}{\\sum w_i}','weighted','weighted'],
 ['Likelihood','[[joint density, as a function of theta ~~ joint density, theta ka function]]','L(\\theta)=\\prod_if(x_i;\\theta)','mle','mle'],
 ['MLE and least squares','[[same for normal errors ~~ normal errors ke liye same]]','\\hat\\beta_{MLE}=\\hat\\beta_{LS}','mle','mle']]]],
mistakes:['[[Dividing by n in self-normalised importance sampling. ~~ Self-normalised importance sampling mein n se baantna.]]','[[Maximising the likelihood instead of the easier log-likelihood and getting the algebra tangled. ~~ Aasaan log-likelihood ki jagah likelihood maximise karna aur algebra uljhaana.]]']};
