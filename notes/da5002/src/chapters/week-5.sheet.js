const mem={
 elbo:'[[ln p(x) = ELBO + KL to the true posterior. ~~ ln p(x) = ELBO + asli posterior tak KL.]]',
 gmm:'[[Weight times density, then normalise. ~~ Weight guna density, phir normalise.]]',
 em:'[[E: responsibilities. M: weighted averages. ~~ E: responsibilities. M: weighted averages.]]'};
module.exports={mem,sheet:[['Latent variables',[
 ['ELBO','[[intractable likelihood ~~ mushkil likelihood]]','\\mathbb E_q\\ln\\dfrac{p(x,z)}{q(z)}','elbo','elbo'],
 ['Responsibility','[[E step ~~ E step]]','\\gamma_k\\propto\\pi_k\\mathcal N_k','gmm','gmm'],
 ['Weights','[[M step ~~ M step]]','\\pi_k=N_k/n','em','em'],
 ['Means','[[M step ~~ M step]]','\\mu_k=\\sum_i\\gamma_{ik}x_i/N_k','em','em']]]],
mistakes:['[[Leaving out the mixing weight in the E step. ~~ E step mein mixing weight chhodna.]]','[[Dividing the mean update by n. ~~ Mean update mein n se bhaag.]]','[[Calling the ELBO an upper bound. ~~ ELBO ko upper bound kehna.]]']};
