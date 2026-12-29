const mem={
 loss:'[[Reconstruction minus KL. Generate from the prior. ~~ Reconstruction minus KL. Prior se generate.]]',
 reparam:'[[z = mean + std times noise. ~~ z = mean + std guna noise.]]',
 beta:'[[Bigger beta: closer to prior, blurrier, maybe collapse. ~~ Bada beta: prior ke paas, dhundhla, collapse bhi.]]',
 vq:'[[Nearest code, discrete, no KL to a Gaussian. ~~ Paas wala code, discrete, Gaussian KL nahi.]]'};
module.exports={mem,sheet:[['VAE',[
 ['ELBO','[[objective ~~ objective]]','\\mathbb E_q\\ln p(x|z)-KL(q\\|p(z))','loss','loss'],
 ['Gaussian KL','[[closed form ~~ closed form]]','\\tfrac12(\\mu^2+\\sigma^2-\\ln\\sigma^2-1)','[[Per latent unit. ~~ Har latent unit.]]','loss'],
 ['Reparameterise','[[gradients through sampling ~~ sampling se gradient]]','z=\\mu+\\sigma\\epsilon','reparam','reparam'],
 ['Beta','[[disentangle ~~ disentangle]]','\\text{rec}-\\beta\\,KL','beta','beta'],
 ['VQ-VAE','[[discrete latents ~~ discrete latents]]','\\log_2K\\ \\text{bits per index}','vq','vq']]]],
mistakes:['[[Using variance where standard deviation is needed. ~~ Std ki jagah variance.]]','[[Adding the KL in the ELBO. ~~ ELBO mein KL jodna.]]','[[Using the encoder to generate new samples. ~~ Naye samples ke liye encoder.]]']};
